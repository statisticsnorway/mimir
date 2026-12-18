import ws from 'k6/ws'
import { check, sleep } from 'k6'

const url = 'ws://localhost:8080/_/service/mimir/websocket'

export const options = {
  scenarios: {
    uncached: {
      executor: 'per-vu-iterations',
      vus: 2,
      iterations: 5,
    },
    cached: {
      executor: 'per-vu-iterations',
      vus: 2,
      iterations: 10,
      startTime: '10s',
    },
  },
  thresholds: {
    checks: ['rate==1'],
  },
}

export default function () {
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

      socket.send(JSON.stringify({
        event: 'get-statistics',
      }))
    })

    socket.on('message', (message) => {
      const data = JSON.parse(message)
      if (data.event !== 'statistics-result') return

      received = true
      const stats = data.object

      valid = Array.isArray(stats) && stats.length > 0 &&
        stats.every((s) =>
          s.shortName && s.nextRelease && s.nextReleaseId > 0 &&
          Array.isArray(s.relatedTables) && Array.isArray(s.logData)
        )

      console.log(`✓ Kommende publiseringer: ${stats.length} statistics from StatReg`)
      socket.close()
    })

    socket.on('error', (error) => {
      console.error(`✗ WebSocket error: ${error.error()}`)
    })

    socket.setTimeout(() => {
      if (!received) socket.close()
    }, 30000)
  })

  check(response, {
    'Connected': (r) => r && r.status === 101,
    'Got valid StatReg data': () => received && valid,
  })

  sleep(1)
}