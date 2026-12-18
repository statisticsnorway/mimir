import http from 'k6/http'
import { check, sleep, fail } from 'k6'
import { parseHTML } from 'k6/html'
import exec from 'k6/execution'

const BASE_URL = 'http://localhost:8080'
const SITE_PREFIX = '/site/default/master/ssb'
const SAMPLE_SIZE = 3
const VUS = 3
const ITERATIONS = 10

function resolveLocalUrl(url) {
  const path = url
    .replace(/^https?:\/\/[^/]+/i, '')
    .replace(/^\/site\/[^/]+\/(?:master|draft)/, '')
    .replace(/^\/ssb(?=\/)/, '')
  return `${BASE_URL}${SITE_PREFIX}${path.startsWith('/') ? '' : '/'}${path}`
}

function extractText(selection) {
  return selection.text().replace(/\s+/g, ' ').trim()
}

function extractDate(selection) {
  if (selection.size() === 0) return ''
  const spans = selection.find('span')
  return spans.size() > 0 ? extractText(spans.last()) : extractText(selection)
}

export const options = {
  scenarios: {
    statistics_pages: {
      executor: 'shared-iterations',
      vus: VUS,
      iterations: ITERATIONS,
    },
  },
  thresholds: {
    checks: ['rate==1'],
  },
}

export function setup() {
  const response = http.get(
    `${BASE_URL}/_/service/mimir/shortNameMapping`,
    { timeout: '10s', tags: { phase: 'setup' } }
  )

  if (response.status !== 200) {
    fail(`Failed to fetch statistics mapping`)
  }

  const pages = response.body
    .split('\n')
    .map((line) => line.trim())
    .map((line) => {
      const match = line.match(/^(\S+)\s+(\S+)$/)
      return match ? { shortname: match[1], url: resolveLocalUrl(match[2]) } : null
    })
    .filter(Boolean)

  if (pages.length < SAMPLE_SIZE) {
    fail(`Only ${pages.length} statistics found, need at least ${SAMPLE_SIZE}`)
  }

  const selected = pages.slice(0, SAMPLE_SIZE)
  console.log(`✓ Statistikksider: Testing ${SAMPLE_SIZE} pages with ${VUS} concurrent users`)

  return selected
}

export default function (pages) {
  const iteration = exec.scenario.iterationInTest
  const page = pages[iteration % pages.length]

  const response = http.get(page.url, {
    timeout: '10s',
    redirects: 0,
    tags: { phase: 'test', shortname: page.shortname },
  })

  if (response.status !== 200) {
    check(response, { 'HTTP 200': (r) => r.status === 200 })
    console.error(`✗ ${page.shortname}: HTTP ${response.status}`)
    return
  }

  const html = parseHTML(response.body || '')
  const header = html.find('.statistic-header')
  const updated = header.find('.updatedDate')
  const nextUpdate = header.find('.nextUpdateDate')
  const contacts = html.find('.statistic-contacts').find('.contact')

  const hasUpdated = extractDate(updated).length > 0
  const hasNextUpdate = extractDate(nextUpdate).length > 0
  const hasContacts = contacts.size() > 0

  let validContacts = true
  for (let i = 0; i < contacts.size(); i++) {
    const name = extractText(contacts.eq(i).find('.name'))
    const email = extractText(contacts.eq(i).find('.email'))
    if (!name || (email && !email.includes('@'))) {
      validContacts = false
      break
    }
  }

  check(response, {
    'HTTP 200': (r) => r.status === 200,
    'Has updated date': () => hasUpdated,
    'Has next update date': () => hasNextUpdate,
    'Has contacts': () => hasContacts,
    'Contacts are valid': () => validContacts,
  })

  sleep(0.5)
}
