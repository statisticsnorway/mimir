import http from 'k6/http'
import { check, sleep } from 'k6'

const url = 'https://www.qa.ssb.no/kommende-publiseringer'

export const options = {
  stages: [
    { duration: '5m', target: 100 }, // Ramp-up traffic to 100 users over 5 minutes
    { duration: '60m', target: 100 }, // Keep traffic statically at 100 users for 1 hour
    { duration: '5m', target: 0 }, // Ramp-down over 5 minutes
  ],
}

export default function () {
  const res = http.get(url)
  check(res, {
    'status is 200': (r) => r.status === 200,
    'Response time is less than 3 seconds': (r) => r.timings.duration < 3000,
  })

  sleep(1)
}
