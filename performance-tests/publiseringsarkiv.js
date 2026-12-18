import http from 'k6/http'
import { check, sleep } from 'k6'

const BASE_URL = 'http://localhost:8080'

export const options = {
  scenarios: {
    uncached: {
      executor: 'per-vu-iterations',
      vus: 2,
      iterations: 5,
    },
    cached: {
      executor: 'per-vu-iterations',
      vus: 3,
      iterations: 15,
      startTime: '5s',
    },
  },
  thresholds: {
    checks: ['rate==1'],
  },
}

export default function () {
  const response = http.get(
    `${BASE_URL}/_/service/mimir/publicationArchive/?language=nb`,
    { timeout: '10s' }
  )

  const body = response.status === 200 ? JSON.parse(response.body) : {}
  const publications = body.publications || []
  
  const hasStatregData = publications.some(
    (p) => p.articleType === 'statistics'
  ) || false

  if (response.status === 200 && hasStatregData) {
    console.log(`✓ Publiseringsarkiv: ${publications.length} publications with StatReg data`)
  }

  check(response, {
    'HTTP 200': (r) => r.status === 200,
    'Has publications array': () => Array.isArray(publications),
    'Has StatReg data': () => hasStatregData,
    'Publications have required fields': () =>
      publications.every((p) =>
        p.id && p.title && p.articleType
      ),
  })

  sleep(0.5)
}
