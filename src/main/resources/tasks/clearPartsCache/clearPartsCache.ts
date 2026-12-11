import { clearPartsFromPartCacheInCluster } from '/lib/ssb/cache/cache'

export function run(): void {
  clearPartsFromPartCacheInCluster([
    'kpiCalculator',
    'pifCalculator',
    'bkibolCalculator',
    'husleieCalculator',
    'omStatistikken',
    'upcomingReleases',
    'articleList',
    'relatedFactPage',
    'archiveAllPublications-nb',
    'archiveAllPublications-en',
    'statisticHeader',
    'statisticContact',
  ])
}
