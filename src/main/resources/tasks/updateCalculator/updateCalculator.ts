import { query, type Content } from '/lib/xp/content'
import { run as runInContext } from '/lib/xp/context'
import { JobNames } from '/lib/ssb/repo/job'

import { getAllCalculatorDataset } from '/lib/ssb/dataset/calculator'
import { clearPartsFromPartCacheInCluster } from '/lib/ssb/cache/cache'
import { CALCULATOR_PARTS } from '/lib/ssb/cache/partCache'
import { refreshDatasetsForTask } from '/lib/ssb/utils/taskUtils'
import { cronContext } from '/lib/ssb/cron/cron'
import { purgePageFromVarnish } from '../banVarnishPageCache/banVarnishPageCache'

export function run(): void {
  log.info(`Run Task: updateCalculatorData ${new Date()}`)
  refreshDatasetsForTask(JobNames.REFRESH_DATASET_CALCULATOR_JOB, getAllCalculatorDataset(), clearCalculatorCaches)
}

function clearCalculatorCaches(totalUpdatedDataqueries: number): void {
  log.info(`Clearing part cache for ${totalUpdatedDataqueries} updated calculators`)
  clearPartsFromPartCacheInCluster(CALCULATOR_PARTS)
  getCalculatorPageIds().forEach((pageId) => purgePageFromVarnish(pageId))
}

function getCalculatorPageIds(): Array<string> {
  return runInContext(cronContext, () =>
    query({
      start: 0,
      count: 100,
      query: '',
      filters: {
        hasValue: {
          field: 'components.part.descriptor',
          values: CALCULATOR_PARTS.map((part) => `${app.name}:${part}`),
        },
      },
    }).hits.map((content: Content) => content._id)
  )
}
