import http from 'k6/http'
import { check, sleep } from 'k6'

const BASE_URL = 'http://localhost:8080'

export const options = {
  scenarios: {
    with_statreg: {
      executor: 'per-vu-iterations',
      vus: 1,
      iterations: 10,
    },
  },
  thresholds: {
    checks: ['rate>=0.9'],
  },
}

export default function () {
  const url = `${BASE_URL}/_/service/mimir/publicationArchive/?language=nb`
  const response = http.get(url, { timeout: '10s' })

  const body = response.status === 200 ? JSON.parse(response.body) : {}
  const hasStatregData = body.publications?.some((p) => p.articleType === 'statistics') || false

  check(response, {
    'HTTP 200': (r) => r.status === 200,
    'Has publications': () => Array.isArray(body.publications),
    'Got StatReg data': () => hasStatregData,
  })

  console.log(`Total: ${body.total}, Items: ${body.publications?.length || 0}, StatReg: ${hasStatregData}`)
  sleep(0.5)
}
