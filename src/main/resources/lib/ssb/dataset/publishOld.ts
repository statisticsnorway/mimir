import '/lib/ssb/polyfills/nashorn'
import { get as getContent, Content } from '/lib/xp/content'
import { NodeQueryResultHit } from '/lib/xp/node'
import { send } from '/lib/xp/event'
import { executeFunction, list, progress, sleep } from '/lib/xp/task'
import { run, type ContextParams } from '/lib/xp/context'
import { isEnabled } from '/lib/featureToggle'
import { isSameOrBefore } from '/lib/ssb/utils/dateUtils'
import { isSameDay } from '/lib/vendor/dateFns'
import { getServerOffsetInMs } from '/lib/ssb/utils/serverOffset'
import { Events, logUserDataQuery } from '/lib/ssb/repo/query'
import { getDataSourceIdsFromStatistics, getStatisticsContent } from '/lib/ssb/dashboard/statistic'
import { getStatisticByIdFromRepo, getReleaseDatesByVariants } from '/lib/ssb/statreg/statistics'
import { getReleaseDatesFromStatregAPI } from '/lib/ssb/utils/statisticsUtils'
import * as util from '/lib/util'
import {
  JobEventNode,
  JobInfoNode,
  StatisticsPublishResult,
  DataSourceStatisticsPublishResult,
  completeJobLog,
  startJobLog,
  updateJobLog,
  JobNames,
  JobStatus,
  queryJobLogs,
  getJobLog,
} from '/lib/ssb/repo/job'
import { StatisticInListing, ReleaseDatesVariant } from '/lib/ssb/dashboard/statreg/types'
import {
  DatasetRepoNode,
  createOrUpdateDataset,
  DATASET_BRANCH,
  UNPUBLISHED_DATASET_BRANCH,
} from '/lib/ssb/repo/dataset'
import { deleteDataset, extractKey, getDataset } from '/lib/ssb/dataset/dataset'
import { cronJobLog } from '/lib/ssb/utils/serverLog'
import { type Statistic } from '/site/mixins/statistic'
import { type DataSource } from '/site/mixins/dataSource'
import { type Statistics } from '/site/content-types'

const jobs: { [key: string]: JobEventNode | JobInfoNode } = {}
const useStatregApi = isEnabled('new-statreg-as-source', false, 'ssb')

export function currentlyWaitingForPublish(statistic: Content<Statistics>): boolean {
  const from: string = new Date(Date.now() - 1800000).toISOString()
  const to: string = new Date().toISOString()
  const jobRes: NodeQueryResultHit | null = queryJobLogs({
    start: 0,
    count: 1,
    query: `
      _path LIKE "/jobs/*" AND
      data.task = "${JobNames.PUBLISH_JOB}" AND
      data.status = "${JobStatus.STARTED}" AND
      range("_ts", instant("${from}"), instant("${to}"))`,
    sort: '_ts DESC',
  }).hits[0]
  if (jobRes) {
    const job: JobInfoNode | null = getJobLog(jobRes.id) as JobInfoNode | null
    if (job) {
      const jobRefreshResult: Array<StatisticsPublishResult> = util.data.forceArray(
        job.data.refreshDataResult
      ) as Array<StatisticsPublishResult>
      const statRefreshResult: StatisticsPublishResult | undefined = jobRefreshResult.find((s) => {
        return s && s.statistic === statistic._id
      })
      if (
        statRefreshResult &&
        statRefreshResult.status !== JobStatus.COMPLETE &&
        statRefreshResult.status !== JobStatus.SKIPPED
      ) {
        const { nextRelease, previousRelease } = getReleaseDates(statistic)
        const serverOffsetInMs: number = getServerOffsetInMs()
        const now: Date = useStatregApi ? new Date(Date.now() + 1000) : new Date(Date.now() + serverOffsetInMs + 1000)

        const nextReleaseSameOrBeforeNow: boolean = nextRelease ? isSameOrBefore(new Date(nextRelease), now) : false
        const previousReleaseSameDayNow: boolean = previousRelease ? isSameDay(new Date(previousRelease), now) : false
        const previousReleaseSameOrBeforeNow: boolean = previousRelease
          ? isSameOrBefore(new Date(previousRelease), now)
          : false
        const nextReleaseReleaseSameDayNow: boolean = nextRelease ? isSameDay(new Date(nextRelease), now) : false
        if (
          nextReleaseSameOrBeforeNow ||
          (previousReleaseSameDayNow && !nextReleaseReleaseSameDayNow && previousReleaseSameOrBeforeNow)
        ) {
          return true
        }
      }
    }
  }
  return false
}

export function publishDataset(): void {
  cronJobLog('Start publish job')
  try {
    const publishTasks = list()
      .filter((task) => task.application === app.name && task.description.indexOf('Publish statistic (') === 0)
      .map((task) => ({
        id: task.id,
        description: task.description,
        state: task.state,
        node: task.node,
        startTime: task.startTime,
        progress: task.progress,
      }))
    log.info(`PUBLISH TASK SNAPSHOT :: ${JSON.stringify(publishTasks, null, 2)}`)
  } catch (error) {
    log.error(`Failed to list publish tasks: ${error}`)
  }
  const jobLogNode: JobEventNode = startJobLog(JobNames.PUBLISH_JOB)
  jobs[jobLogNode._id] = jobLogNode
  const statistics: Array<Content<Statistics & Statistic>> = getStatisticsContent()
  const publishedDatasetIds: Array<string> = []
  const jobResult: Array<StatisticsPublishResult> = []
  log.info(`Found ${statistics.length} statistics to process for publishing datasets`)
  statistics.forEach((statisticContent) => {
    const statistic: string = useStatregApi
      ? statisticContent.data.shortname || ''
      : statisticContent.data.statistic || ''
    try {
      processStatistic(statisticContent, statistic, jobLogNode._id, publishedDatasetIds, jobResult)
    } catch (error) {
      log.error(`Failed to process statistic ${statisticContent._name} (${statistic}) for publishing: ${error}`)
      if (!jobResult.some((result) => result.statistic === statisticContent._id)) {
        jobResult.push({
          statistic: statisticContent._id,
          shortNameId: statistic,
          status: JobStatus.ERROR,
          dataSources: [],
        })
      }
    }
  })
  jobs[jobLogNode._id] = updateJobLog(jobLogNode._id, (node: JobInfoNode) => {
    node.data = {
      ...node.data,
      queryIds: jobResult.map((q) => q.statistic),
      refreshDataResult: jobResult,
    }
    return node
  })
  if (jobResult.length === 0 || allJobsAreSkipped(jobResult)) {
    completeJobLog(jobLogNode._id, `Successfully updated 0 statistics`, [])
    delete jobs[jobLogNode._id]
  }
}

function processStatistic(
  statisticContent: Content<Statistics & Statistic>,
  statistic: string,
  jobId: string,
  publishedDatasetIds: Array<string>,
  jobResult: Array<StatisticsPublishResult>
): void {
  const { nextRelease } = getReleaseDates(statisticContent)
  if (nextRelease) {
    log.info(`Stat ${statisticContent._name} (${statistic}) has next release: ${nextRelease}`)
    const releaseDate: Date = new Date(nextRelease)
    const serverOffsetInMs: number = getServerOffsetInMs()
    const now: Date = useStatregApi ? new Date() : new Date(Date.now() + serverOffsetInMs)
    const oneHourFromNow: Date = new Date(now.getTime() + 1000 * 60 * 60)
    if (releaseDate > now && releaseDate < oneHourFromNow) {
      log.info(`Stat ${statisticContent._name} (${statistic}) releases today`)
      const statJobInfo: StatisticsPublishResult = {
        statistic: statisticContent._id,
        shortNameId: statistic,
        status: JobStatus.STARTED,
        dataSources: [],
      }
      const draftContext: ContextParams = {
        branch: 'draft',
      }
      const statisticDraft: Content<Statistics> | null = run(draftContext, () => {
        return getContent({ key: statisticContent._id })
      })
      const dataSourceIdsMaster: Array<string> = getDataSourceIdsFromStatistics(statisticContent)
      const dataSourceIdsDraft: Array<string> = statisticDraft ? getDataSourceIdsFromStatistics(statisticDraft) : []
      const uniqueDatasourceDraft: Array<string> = dataSourceIdsDraft.filter(
        (item) => !dataSourceIdsMaster.includes(item)
      )
      const dataSourceIds: Array<string> = dataSourceIdsMaster.concat(uniqueDatasourceDraft)
      const dataSources: Array<Content<DataSource> | null> = dataSourceIds.map((key) => {
        return getContent({
          key,
        })
      })
      const publications: Array<PublicationItem | null> = dataSources.map((dataSource): PublicationItem | null => {
        if (dataSource) {
          return {
            dataset: getDataset(dataSource, UNPUBLISHED_DATASET_BRANCH),
            dataSource,
          }
        }
        return null
      })

      // filter out missing datasets and datasets already covered by other stats
      const validPublications: Array<PublicationItem> = publications.filter((p) => {
        if (!p) {
          return false
        }
        if (!p.dataset) {
          statJobInfo.dataSources.push({
            id: p.dataSource._id,
            status: JobStatus.SKIPPED,
            message: 'No unpublished dataset to publish',
          })
          return false
        }
        if (!publishedDatasetIds.includes(p.dataset._id)) {
          publishedDatasetIds.push(p.dataset._id)
          statJobInfo.dataSources.push({
            id: p.dataSource._id,
            status: JobStatus.STARTED,
            message: '',
          })
          return true
        }
        return false
      }) as Array<PublicationItem>
      if (validPublications.length > 0) {
        validPublications.forEach((validPublication) => {
          createTask(jobId, statisticContent, releaseDate, validPublication)
        })
      } else {
        statJobInfo.status = JobStatus.SKIPPED
        log.info(`No unpublished dataset to publish for ${statistic}`)
      }
      jobResult.push(statJobInfo)
    }
  }
}

function allJobsAreSkipped(jobResult: Array<StatisticsPublishResult>): boolean {
  const sum: Array<boolean> = jobResult.reduce((acc: Array<boolean>, jr: StatisticsPublishResult): Array<boolean> => {
    const numberOfSkippedDataSources: number = jr.dataSources.filter((ds: DataSourceStatisticsPublishResult) => {
      return ds.status === JobStatus.SKIPPED
    }).length
    acc.push(jr.dataSources.length === numberOfSkippedDataSources)
    return acc
  }, [])
  return !sum.includes(false)
}

function createTask(
  jobId: string,
  statistic: Content<Statistics & Statistic>,
  releaseDate: Date,
  publication: PublicationItem
): void {
  const statisticIdentifier: string = useStatregApi ? statistic.data.shortname || '' : statistic.data.statistic || ''
  const description: string = `Publish statistic (${statisticIdentifier}) job=${jobId} datasource=${publication.dataSource._id}`

  const taskId: string = executeFunction({
    description,
    func: () => {
      progress({ info: 'Preparing publication' })
      /*
       * Iterate this statistics related datasources, and check if they have unpublished data
       * If they do, create or update the dataset on master branch
       * Then delete dataset in draft
       * */
      const { dataSource, dataset } = publication
      if (dataset && dataSource.data.dataSource) {
        let ts: number = Date.now()
        const start: number = Date.now()
        const timings: PublishTimings = {
          preSleepPrep: null,
          postSleepPrep: null,
          publish: null,
          log: null,
          sendClearCache: null,
          delete: null,
          completeJob: null,
          total: null,
        }
        const key: string | null = extractKey(dataSource)
        const serverOffsetInMs: number = getServerOffsetInMs()
        const now: Date = useStatregApi ? new Date() : new Date(Date.now() + serverOffsetInMs)
        const sleepFor: number = releaseDate.getTime() - now.getTime()

        log.info(
          `Publish dataset (${key}) for statistic ${statisticIdentifier} in ${sleepFor}ms (${releaseDate.toISOString()})`
        )
        timings.preSleepPrep = Date.now() - ts

        progress({ info: `Waiting until ${releaseDate.toISOString()} (${sleepFor}ms)` })
        sleep(sleepFor)

        ts = Date.now()

        progress({ info: 'Reading job state' })
        const job: JobInfoNode = jobs[jobId] as JobInfoNode
        const jobRefreshResult: Array<StatisticsPublishResult> = util.data.forceArray(
          job.data.refreshDataResult
        ) as Array<StatisticsPublishResult>
        const statRefreshResult: StatisticsPublishResult | undefined = jobRefreshResult.find((s) => {
          return s.statistic === statistic._id
        })

        timings.postSleepPrep = Date.now() - ts
        ts = Date.now()

        if (key) {
          log.info(`publishing dataset ${dataSource.data.dataSource?._selected} - ${key} for ${statisticIdentifier}`)
          progress({ info: 'Publishing dataset' })
          createOrUpdateDataset(dataSource.data.dataSource?._selected, DATASET_BRANCH, key, dataset.data)
          log.info(
            `finished publish of dataset ${dataSource.data.dataSource?._selected} - ${key} for ${statisticIdentifier}`
          )

          timings.publish = Date.now() - ts
          ts = Date.now()

          progress({ info: 'Writing query log' })
          logUserDataQuery(dataSource._id, {
            file: '/lib/ssb/dataset/publish.ts',
            function: 'createTask',
            message: Events.DATASET_PUBLISHED,
          })

          timings.log = Date.now() - ts
          ts = Date.now()

          progress({ info: 'Sending dataset-cache event' })
          send({
            type: 'clearDatasetCache',
            distributed: true,
            data: {
              path: dataset._path,
            },
          })

          timings.sendClearCache = Date.now() - ts
          ts = Date.now()

          progress({ info: 'Deleting unpublished dataset' })
          deleteDataset(dataSource, UNPUBLISHED_DATASET_BRANCH)

          timings.delete = Date.now() - ts
          ts = Date.now()

          progress({ info: 'Updating datasource result' })
          if (statRefreshResult) {
            const dataSourceRefreshResult: DataSourceStatisticsPublishResult | undefined = util.data
              .forceArray(statRefreshResult.dataSources)
              .find((ds) => {
                return ds.id === dataSource._id
              })
            if (dataSourceRefreshResult) {
              dataSourceRefreshResult.status = JobStatus.COMPLETE
            }
          }
        }
        // Update the statistics refresh result object
        progress({ info: 'Updating statistic completion' })
        if (job && statRefreshResult) {
          const allDataSourcesComplete: boolean =
            util.data.forceArray(statRefreshResult.dataSources).filter((ds) => {
              return (
                ds.status === JobStatus.COMPLETE || ds.status === JobStatus.ERROR || ds.status === JobStatus.SKIPPED
              )
            }).length === util.data.forceArray(statRefreshResult.dataSources).length
          if (allDataSourcesComplete) {
            log.info(`finished publishing statistic ${statisticIdentifier}`)
            statRefreshResult.status = JobStatus.COMPLETE
            progress({ info: 'Sending statistic-cache event' })
            send({
              type: 'clearStatisticPartsCache',
              distributed: true,
              data: {
                contentId: statistic._id,
                branch: 'master',
              },
            })
            const allComplete: boolean =
              jobRefreshResult.filter((s) => {
                return s.status === JobStatus.COMPLETE || s.status === JobStatus.ERROR || s.status === JobStatus.SKIPPED
              }).length === jobRefreshResult.length
            if (allComplete) {
              log.info('finished publish job')
              progress({ info: 'Completing publish job' })
              sleep(100)
              completeJobLog(jobId, `Successfully updated ${jobRefreshResult.length} statistics`, jobRefreshResult)
              log.info('complete status set for publish job')
              delete jobs[jobId]
              progress({ info: 'Sending final cache event' })
              send({
                type: 'clearCache',
                distributed: true,
                data: {
                  clearDatasetRepoCache: true,
                },
              })
            } else {
              progress({ info: 'Updating publish job' })
              updateJobLog(jobId, (node: JobInfoNode) => {
                node.data = {
                  ...node.data,
                  refreshDataResult: jobRefreshResult,
                }
                return node
              })
            }
          }
        }

        timings.completeJob = Date.now() - ts
        timings.total = Date.now() - start - sleepFor
        log.info(`PUBLISH TIMING :: ${key} :: ${JSON.stringify(timings, null, 2)}`)
      }
      progress({ info: 'Finished' })
    },
  })
  log.info(`Submitted publish task ${taskId}: ${description}`)
}

function getReleaseDates(statistic: Content<Statistics>): {
  nextRelease: string | null
  previousRelease: string | null
} {
  if (useStatregApi) {
    const releaseDates = getReleaseDatesFromStatregAPI(statistic.data.shortname || '')
    return {
      nextRelease: releaseDates.nextReleaseDate || null,
      previousRelease: releaseDates.previousReleaseDate || null,
    }
  }

  if (statistic.data.statistic) {
    const statisticStatreg: StatisticInListing | undefined = getStatisticByIdFromRepo(statistic.data.statistic)
    if (statisticStatreg && statisticStatreg.variants) {
      const releaseDates: ReleaseDatesVariant = getReleaseDatesByVariants(
        util.data.forceArray(statisticStatreg.variants)
      )
      return {
        nextRelease: releaseDates.nextRelease[0] || null,
        previousRelease: releaseDates.previousRelease[0] || null,
      }
    }
  }

  return {
    nextRelease: null,
    previousRelease: null,
  }
}

interface PublicationItem {
  dataset: DatasetRepoNode<object> | null
  dataSource: Content<DataSource>
}

interface PublishTimings {
  preSleepPrep: null | number
  postSleepPrep: null | number
  publish: null | number
  log: null | number
  sendClearCache: null | number
  delete: null | number
  completeJob: null | number
  total: null | number
}
