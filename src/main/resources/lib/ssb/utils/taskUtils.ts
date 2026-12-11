import { Content } from '/lib/xp/content'
import { sleep } from '/lib/xp/task'
import {
  JobEventNode,
  JobInfoNode,
  completeJobLog,
  startJobLog,
  updateJobLog,
  JOB_STATUS_COMPLETE,
} from '/lib/ssb/repo/job'
import { CreateOrUpdateStatus, refreshDataset } from '/lib/ssb/dataset/dataset'
import { DATASET_BRANCH } from '/lib/ssb/repo/dataset'
import { cronJobLog } from '/lib/ssb/utils/serverLog'
import { clearDatasetRepoCacheInCluster } from '/lib/ssb/cache/cache'
import { DataSource } from '/site/mixins'

// Give the distributed cache clearing events time to reach the other cluster nodes before the
// task specific cache clearing (e.g. Varnish purge) makes clients request the pages again.
const CLUSTER_CACHE_PROPAGATION_DELAY_MS = 1000

export function refreshDatasetsForTask(
  jobName: string,
  datasets: Array<Content<DataSource>>,
  clearCache?: (totalUpdatedDataqueries: number) => void
): void {
  cronJobLog(`Start ${jobName} job`)
  const jobLogNode: JobEventNode = startJobLog(jobName)

  if (datasets?.length) {
    updateJobLog(jobLogNode._id, (node: JobInfoNode) => {
      node.data = {
        ...node.data,
        queryIds: datasets.map((q) => q._id),
      }
      return node
    })

    const jobLogResult: Array<CreateOrUpdateStatus> = datasets.map((ds) =>
      refreshDataset(ds as Content<DataSource>, DATASET_BRANCH)
    )

    if (jobLogResult.length === datasets.length) {
      completeJobLog(jobLogNode._id, JOB_STATUS_COMPLETE, {
        result: jobLogResult.map((result) => {
          const { _id, displayName, type, data } = result.dataquery
          return {
            id: _id,
            displayName,
            contentType: type,
            dataSourceType: data?.dataSource?._selected ?? '',
            status: result.status,
          }
        }),
      })
    }

    const updatedDataqueries: Array<Content<DataSource>> = jobLogResult
      .filter((job) => job.status === 'GET_DATA_COMPLETE')
      .map((job) => job.dataquery)
    if (updatedDataqueries.length > 0) {
      // Don't rely on the debounced node change listener; it may lag behind when there is a lot of activity
      clearDatasetRepoCacheInCluster(updatedDataqueries)
      if (clearCache) {
        sleep(CLUSTER_CACHE_PROPAGATION_DELAY_MS)
        clearCache(updatedDataqueries.length)
      }
    }
  } else {
    completeJobLog(jobLogNode._id, JOB_STATUS_COMPLETE, { result: [] })
  }
  cronJobLog(jobName)
}
