import { afterEach, beforeEach, describe, expect, jest, test } from '@jest/globals'
import { type ExecuteFunctionParams, type TaskInfo } from '/lib/xp/task'
import { type StatisticsPublishResult } from '/lib/ssb/repo/job'
import { publishDataset } from '/lib/ssb/dataset/publishOld'

const mockExecuteFunction = jest.fn<(params: ExecuteFunctionParams) => string>(() => 'worker-1')
const mockList = jest.fn<() => TaskInfo[]>(() => [])
const mockProgress = jest.fn<(params: { info: string }) => void>()
const mockSleep = jest.fn()
const mockPublish = jest.fn()
const mockDelete = jest.fn()
const mockSend = jest.fn()
const mockCompleteJobLog = jest.fn()
const mockLog = { info: jest.fn(), error: jest.fn() }
const mockJob: { _id: string; data: { refreshDataResult: StatisticsPublishResult[] } } = {
  _id: 'job-1',
  data: { refreshDataResult: [] },
}
const mockStatistic = { _id: 'stat-1', _name: 'aku', data: { shortname: 'aku' } }
const mockDataSource = { _id: 'source-1', data: { dataSource: { _selected: 'statbankApi' } } }
const mockDataset = { _id: 'dataset-1', _path: '/statbankApi/key-1', data: { value: 42 } }
let mockStatistics: Array<typeof mockStatistic> = [mockStatistic]
const mockGetReleaseDates = jest.fn<(shortname: string) => { nextReleaseDate: string }>(() => ({
  nextReleaseDate: '2026-12-02T08:00:00.000Z',
}))

jest.mock('/lib/ssb/polyfills/nashorn', () => ({}))
jest.mock('/lib/xp/content', () => ({ get: () => mockDataSource }), { virtual: true })
jest.mock('/lib/xp/context', () => ({ run: () => null }), { virtual: true })
jest.mock('/lib/xp/event', () => ({ send: (...args: unknown[]) => mockSend(...args) }), { virtual: true })
jest.mock(
  '/lib/xp/task',
  () => ({
    executeFunction: (params: ExecuteFunctionParams) => mockExecuteFunction(params),
    list: () => mockList(),
    progress: (params: { info: string }) => mockProgress(params),
    sleep: (...args: unknown[]) => mockSleep(...args),
  }),
  { virtual: true }
)
jest.mock('/lib/featureToggle', () => ({ isEnabled: () => true }), { virtual: true })
jest.mock('/lib/ssb/utils/dateUtils', () => ({}))
jest.mock('/lib/vendor/dateFns', () => ({}))
jest.mock('/lib/ssb/utils/serverOffset', () => ({ getServerOffsetInMs: () => 0 }))
jest.mock('/lib/ssb/repo/query', () => ({ Events: {}, logUserDataQuery: jest.fn() }))
jest.mock('/lib/ssb/dashboard/statistic', () => ({
  getStatisticsContent: () => mockStatistics,
  getDataSourceIdsFromStatistics: () => [mockDataSource._id],
}))
jest.mock('/lib/ssb/statreg/statistics', () => ({}))
jest.mock('/lib/ssb/utils/statisticsUtils', () => ({
  getReleaseDatesFromStatregAPI: (shortname: string) => mockGetReleaseDates(shortname),
}))
jest.mock('/lib/util', () => ({ data: { forceArray: (value: unknown) => (Array.isArray(value) ? value : [value]) } }), {
  virtual: true,
})
jest.mock('/lib/ssb/repo/job', () => ({
  JobNames: { PUBLISH_JOB: 'Publish statistics' },
  JobStatus: { STARTED: 'STARTED', COMPLETE: 'COMPLETE', SKIPPED: 'SKIPPED', ERROR: 'ERROR' },
  startJobLog: () => mockJob,
  updateJobLog: (_id: string, editor: (node: typeof mockJob) => typeof mockJob) => editor(mockJob),
  completeJobLog: (...args: unknown[]) => mockCompleteJobLog(...args),
}))
jest.mock('/lib/ssb/repo/dataset', () => ({
  createOrUpdateDataset: (...args: unknown[]) => mockPublish(...args),
  DATASET_BRANCH: 'master',
  UNPUBLISHED_DATASET_BRANCH: 'unpublished',
}))
jest.mock('/lib/ssb/dataset/dataset', () => ({
  getDataset: () => mockDataset,
  extractKey: () => 'key-1',
  deleteDataset: (...args: unknown[]) => mockDelete(...args),
}))
jest.mock('/lib/ssb/utils/serverLog', () => ({ cronJobLog: jest.fn() }))

beforeEach(() => {
  jest.clearAllMocks()
  mockList.mockReset().mockReturnValue([])
  mockPublish.mockReset()
  mockStatistics = [mockStatistic]
  mockGetReleaseDates.mockReset().mockReturnValue({ nextReleaseDate: '2026-12-02T08:00:00.000Z' })
  mockJob.data = { refreshDataResult: [] }
  Object.assign(globalThis, { app: { name: 'no.ssb.mimir' }, log: mockLog })
  jest.useFakeTimers().setSystemTime(new Date('2026-12-02T07:59:00.000Z'))
})

afterEach(() => {
  jest.useRealTimers()
})

function runWorker(): void {
  const submitted = mockExecuteFunction.mock.calls[0]
  if (!submitted) {
    throw new Error('Expected a submitted publish worker')
  }
  submitted[0].func()
}

describe('publish task diagnostics', () => {
  test("snapshots only this application's publish workers, including failures and cluster details", () => {
    const worker: TaskInfo = {
      id: 'previous-worker',
      name: 'task-previous-worker',
      description: 'Publish statistic (aku) job=previous-job datasource=source-1',
      state: 'FAILED',
      application: 'no.ssb.mimir',
      user: 'user:system:su',
      node: 'node-2',
      startTime: '2026-12-01T07:59:00.000Z',
      progress: { info: 'Publishing dataset', current: 0, total: 0 },
    }
    mockList.mockReturnValue([
      worker,
      { ...worker, application: 'another.app' },
      { ...worker, description: 'Unrelated task' },
    ])

    publishDataset()

    expect(mockLog.info).toHaveBeenCalledWith(
      `PUBLISH TASK SNAPSHOT :: ${JSON.stringify(
        [
          {
            id: worker.id,
            description: worker.description,
            state: worker.state,
            node: worker.node,
            startTime: worker.startTime,
            progress: worker.progress,
          },
        ],
        null,
        2
      )}`
    )
  })

  test('logs a failed snapshot without preventing worker submission', () => {
    mockList.mockImplementation(() => {
      throw new Error('Task service unavailable')
    })

    publishDataset()

    expect(mockLog.error).toHaveBeenCalledWith('Failed to list publish tasks: Error: Task service unavailable')
    expect(mockExecuteFunction).toHaveBeenCalledTimes(1)
  })

  test('correlates submissions and reports progress without changing publication results', () => {
    publishDataset()
    runWorker()

    expect(mockLog.info).toHaveBeenCalledWith(
      'Submitted publish task worker-1: Publish statistic (aku) job=job-1 datasource=source-1'
    )
    expect(mockExecuteFunction.mock.calls[0][0].description).toBe(
      'Publish statistic (aku) job=job-1 datasource=source-1'
    )
    expect(mockProgress.mock.calls.map(([params]) => params.info)).toEqual([
      'Preparing publication',
      'Waiting until 2026-12-02T08:00:00.000Z (60000ms)',
      'Reading job state',
      'Publishing dataset',
      'Writing query log',
      'Sending dataset-cache event',
      'Deleting unpublished dataset',
      'Updating datasource result',
      'Updating statistic completion',
      'Sending statistic-cache event',
      'Completing publish job',
      'Sending final cache event',
      'Finished',
    ])
    expect(mockSleep).toHaveBeenNthCalledWith(1, 60000)
    expect(mockPublish).toHaveBeenCalledWith('statbankApi', 'master', 'key-1', mockDataset.data)
    expect(mockDelete).toHaveBeenCalledWith(mockDataSource, 'unpublished')
    expect(mockCompleteJobLog).toHaveBeenCalledWith('job-1', 'Successfully updated 1 statistics', [
      {
        statistic: 'stat-1',
        shortNameId: 'aku',
        status: 'COMPLETE',
        dataSources: [{ id: 'source-1', status: 'COMPLETE', message: '' }],
      },
    ])
    expect(mockSend).toHaveBeenCalledTimes(3)
  })

  test('leaves the failing operation visible and preserves the worker exception', () => {
    const error = new Error('Repository write failed')
    mockPublish.mockImplementation(() => {
      expect(mockProgress).toHaveBeenLastCalledWith({ info: 'Publishing dataset' })
      throw error
    })

    publishDataset()

    expect(runWorker).toThrow(error)
    expect(mockProgress).toHaveBeenLastCalledWith({ info: 'Publishing dataset' })
    expect(mockDelete).not.toHaveBeenCalled()
    expect(mockCompleteJobLog).not.toHaveBeenCalled()
  })
})

describe('publish job error isolation', () => {
  test('continues with remaining statistics when one statistic fails', () => {
    const failingStatistic = { _id: 'stat-0', _name: 'broken', data: { shortname: 'broken' } }
    mockStatistics = [failingStatistic, mockStatistic]
    mockGetReleaseDates.mockImplementation((shortname: string) => {
      if (shortname === 'broken') {
        throw new Error('StatReg unavailable')
      }
      return { nextReleaseDate: '2026-12-02T08:00:00.000Z' }
    })

    expect(() => publishDataset()).not.toThrow()

    expect(mockLog.error).toHaveBeenCalledWith(
      'Failed to process statistic broken (broken) for publishing: Error: StatReg unavailable'
    )
    expect(mockExecuteFunction).toHaveBeenCalledTimes(1)
    expect(mockExecuteFunction.mock.calls[0][0].description).toBe(
      'Publish statistic (aku) job=job-1 datasource=source-1'
    )
    expect(mockJob.data.refreshDataResult.map(({ statistic, status }) => ({ statistic, status }))).toEqual([
      { statistic: 'stat-0', status: 'ERROR' },
      { statistic: 'stat-1', status: 'STARTED' },
    ])

    runWorker()

    expect(mockCompleteJobLog).toHaveBeenCalledWith('job-1', 'Successfully updated 2 statistics', expect.any(Array))
  })

  test('completes the job log when every statistic fails', () => {
    mockGetReleaseDates.mockImplementation(() => {
      throw new Error('StatReg unavailable')
    })

    publishDataset()

    expect(mockExecuteFunction).not.toHaveBeenCalled()
    expect(mockCompleteJobLog).toHaveBeenCalledTimes(1)
  })
})
