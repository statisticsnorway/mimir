import ws from 'k6/ws'
import { check, sleep } from 'k6'
import { Trend, Rate } from 'k6/metrics'

const responseTime = new Trend('upcoming_releases_duration', true)
const returnedStatistics = new Trend('upcoming_releases_count')
const failedRequests = new Rate('upcoming_releases_failed')

const url = 'ws://localhost:8080/_/service/mimir/websocket'

export const options = {
  scenarios: {
    upcoming_releases: {
      executor: 'per-vu-iterations',
      vus: 1,
      iterations: 30,
      maxDuration: '10m',
    },
  },
  thresholds: {
    upcoming_releases_failed: ['rate==0'],
    checks: ['rate==1'],
  },
  summaryTrendStats: ['avg', 'min', 'med', 'max', 'p(90)', 'p(95)', 'count'],
}

export default function () {
  let startedAt = 0
  let received = false
  let valid = false

  const response = ws.connect(url, {}, (socket) => {
    socket.on('open', () => {
      socket.send(JSON.stringify({
        event: 'dashboard-register-user',
        object: {
          login: __ENV.XP_USER || 'su',
          idProvider: __ENV.XP_ID_PROVIDER || 'system',
        },
      }))

      startedAt = Date.now()

      socket.send(JSON.stringify({
        event: 'get-statistics',
      }))
    })

    socket.on('message', (message) => {
      const data = JSON.parse(message)

      if (data.event !== 'statistics-result') return

      received = true

      const duration = Date.now() - startedAt
      const statistics = data.object

      valid =
        Array.isArray(statistics) &&
        statistics.length > 0 &&
        statistics.every((statistic) =>
          statistic.shortName &&
          statistic.nextRelease &&
          statistic.nextReleaseId &&
          statistic.statisticId > 0 &&
          Array.isArray(statistic.relatedTables) &&
          Array.isArray(statistic.logData)
        )

      responseTime.add(duration)

      if (Array.isArray(statistics)) {
        returnedStatistics.add(statistics.length)

        console.log(
          `Iteration ${__ITER + 1}/30 | ${statistics.length} statistics | ${duration} ms`
        )
      }

      socket.close()
    })

    socket.on('error', (error) => {
      console.error(`WebSocket error: ${error.error()}`)
    })

    socket.setTimeout(() => {
      if (!received) {
        console.error('Timed out waiting for statistics-result')
        socket.close()
      }
    }, 60000)
  })

  check(response, {
    'WebSocket connection established': (r) => r && r.status === 101,
    'Statistics response received': () => received,
    'Valid StatReg statistics returned': () => valid,
  })

  failedRequests.add(!received || !valid)

  sleep(3)
}