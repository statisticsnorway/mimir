import { clearPartsFromPartCacheInCluster } from '/lib/ssb/cache/cache'
import { CALCULATOR_PARTS } from '/lib/ssb/cache/partCache'

export function run(): void {
  log.info(`Run Task: clearCalculatorPartsCache ${new Date()}`)
  clearPartsFromPartCacheInCluster(CALCULATOR_PARTS)
}
