import http from 'k6/http'
import { check, sleep, fail } from 'k6'
import { Trend, Rate, Counter } from 'k6/metrics'
import { parseHTML } from 'k6/html'
import exec from 'k6/execution'

const BASE_URL = 'http://localhost:8080'
const SITE_PREFIX = '/site/default/master/ssb'
const SAMPLE_SIZE = 5
const VUS = 5
const ITERATIONS = 25
const REQUEST_TIMEOUT = '10s'
const REQUEST_DELAY = 0.2

const duration = new Trend('statistics_page_duration', true)
const waiting = new Trend('statistics_page_waiting', true)
const failed = new Rate('statistics_page_failed')

const completed = new Counter('statistics_pages_completed')
const passed = new Counter('statistics_pages_passed')
const scriptErrors = new Counter('statistics_script_errors')
const httpErrors = new Counter('statistics_http_errors')
const timeouts = new Counter('statistics_timeouts')

const missingHeader = new Counter('missing_header')
const missingUpdated = new Counter('missing_updated')
const missingNextUpdate = new Counter('missing_next_update')
const missingContacts = new Counter('missing_contacts')

const emptyContacts = new Counter('empty_contacts')
const totalContacts = new Counter('total_contacts')
const missingNames = new Counter('missing_contact_names')
const missingEmails = new Counter('missing_contact_emails')
const contactsWithPhone = new Counter('contacts_with_phone')
const contactsWithoutPhone = new Counter('contacts_without_phone')

const fallbackUpdated = new Counter('fallback_updated')
const fallbackNextUpdate = new Counter('fallback_next_update')
const modifiedDates = new Counter('modified_dates')

const fallbackPattern =
  /ikkje fastsett|ikke fastsatt|not yet determined|not yet decided|ikke tilgjengelig|ikkje tilgjengeleg|not available/i

export const options = {
  scenarios: {
    statistics_pages: {
      executor: 'shared-iterations',
      vus: VUS,
      iterations: ITERATIONS,
      maxDuration: '1m',
      gracefulStop: '0s',
    },
  },
  thresholds: {
    statistics_page_failed: ['rate==0'],
    'http_req_failed{phase:test}': ['rate==0'],
    statistics_pages_completed: [`count==${ITERATIONS}`],
    statistics_script_errors: ['count==0'],
    checks: ['rate==1'],
  },
  summaryTrendStats: [
    'avg',
    'min',
    'med',
    'max',
    'p(90)',
    'p(95)',
    'p(99)',
    'count',
  ],
}

function resolveLocalUrl(url) {
  const path = url
    .replace(/^https?:\/\/[^/]+/i, '')
    .replace(/^\/site\/[^/]+\/(?:master|draft)/, '')
    .replace(/^\/ssb(?=\/)/, '')

  return `${BASE_URL}${SITE_PREFIX}${
    path.startsWith('/') ? '' : '/'
  }${path}`
}

function extractText(selection) {
  return selection.text().replace(/\s+/g, ' ').trim()
}

function extractDate(selection) {
  if (selection.size() === 0) return ''

  const spans = selection.find('span')

  return spans.size() > 0
    ? extractText(spans.last())
    : extractText(selection)
}

function shuffle(items) {
  const result = items.slice()

  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    const temporary = result[i]

    result[i] = result[j]
    result[j] = temporary
  }

  return result
}

export function setup() {
  const response = http.get(
    `${BASE_URL}/_/service/mimir/shortNameMapping`,
    {
      timeout: REQUEST_TIMEOUT,
      tags: {
        name: 'statistics_page_discovery',
        phase: 'setup',
      },
    }
  )

  if (response.status !== 200) {
    fail(`Statistics mapping failed: HTTP ${response.status}`)
  }

  const pages = response.body
    .split('\n')
    .map((line) => line.trim())
    .map((line) => {
      const match = line.match(/^(\S+)\s+(\S+)$/)

      if (!match) return null

      return {
        shortname: match[1],
        url: resolveLocalUrl(match[2]),
      }
    })
    .filter(Boolean)

  const seen = new Set()

  const uniquePages = shuffle(pages).filter((page) => {
    if (seen.has(page.shortname)) return false

    seen.add(page.shortname)
    return true
  })

  if (uniquePages.length < SAMPLE_SIZE) {
    fail(`Only ${uniquePages.length} distinct statistics found`)
  }

  const selectedPages = uniquePages.slice(0, SAMPLE_SIZE)

  scriptErrors.add(0)
  completed.add(0)
  passed.add(0)
  httpErrors.add(0)
  timeouts.add(0)

  console.log('========== STATISTICS PERFORMANCE TEST ==========')
  console.log(`Available pages: ${pages.length}`)
  console.log(`Distinct statistics: ${uniquePages.length}`)
  console.log(`Selected statistics: ${SAMPLE_SIZE}`)
  console.log(`Concurrent users: ${VUS}`)
  console.log(`Total requests: ${ITERATIONS}`)
  console.log(`Request timeout: ${REQUEST_TIMEOUT}`)
  console.log('Required feature toggle: new-statreg-as-source ON')

  selectedPages.forEach((page, index) => {
    console.log(`${index + 1}. ${page.shortname}`)
  })

  console.log('=================================================')

  return selectedPages
}

export default function (pages) {
  const iteration = exec.scenario.iterationInTest
  const page = pages[iteration % pages.length]

  let valid = false

  try {
    const response = http.get(page.url, {
      timeout: REQUEST_TIMEOUT,
      redirects: 0,
      tags: {
        name: 'statistics_page',
        shortname: page.shortname,
        phase: 'test',
      },
    })

    duration.add(response.timings.duration)
    waiting.add(response.timings.waiting)

    if (response.status !== 200) {
      httpErrors.add(1)

      if (
        response.error_code === 1050 ||
        /timeout/i.test(response.error || '')
      ) {
        timeouts.add(1)
      }

      check(response, {
        'HTTP 200': (r) => r.status === 200,
      })

      console.error(
        `${page.shortname}: HTTP ${response.status} - ${
          response.error || 'Unexpected HTTP response'
        }`
      )

      return
    }

    const html = parseHTML(response.body || '')

    const header = html.find('.statistic-header')
    const updated = header.find('.updatedDate')
    const nextUpdate = header.find('.nextUpdateDate')
    const modified = header.find('.modifiedDate')

    const contacts = html.find('.statistic-contacts')
    const contactRows = contacts.find('.contact')

    const updatedValue = extractDate(updated)
    const nextUpdateValue = extractDate(nextUpdate)
    const modifiedValue = extractText(modified)

    const hasHeader = header.size() > 0
    const hasUpdated = updatedValue.length > 0
    const hasNextUpdate = nextUpdateValue.length > 0
    const hasContacts = contacts.size() > 0

    const contactCount = contactRows.size()

    const updatedFallback = fallbackPattern.test(updatedValue)
    const nextUpdateFallback = fallbackPattern.test(nextUpdateValue)

    let validContacts = true

    for (let i = 0; i < contactCount; i++) {
      const contact = contactRows.eq(i)

      const name = extractText(contact.find('.name'))
      const email = extractText(contact.find('.email'))
      const phone = extractText(contact.find('.phone'))

      missingNames.add(name ? 0 : 1)
      missingEmails.add(email ? 0 : 1)

      // Telephone numbers are optional in StatReg.
      contactsWithPhone.add(phone ? 1 : 0)
      contactsWithoutPhone.add(phone ? 0 : 1)

      if (!name || (email && !email.includes('@'))) {
        validContacts = false
      }
    }

    missingHeader.add(hasHeader ? 0 : 1)
    missingUpdated.add(hasUpdated ? 0 : 1)
    missingNextUpdate.add(hasNextUpdate ? 0 : 1)
    missingContacts.add(hasContacts ? 0 : 1)

    emptyContacts.add(
      hasContacts && contactCount === 0 ? 1 : 0
    )

    totalContacts.add(contactCount)
    fallbackUpdated.add(updatedFallback ? 1 : 0)
    fallbackNextUpdate.add(nextUpdateFallback ? 1 : 0)
    modifiedDates.add(modifiedValue ? 1 : 0)

    valid = check(response, {
      'HTTP 200': (r) => r.status === 200,
      'Statistics header rendered': () => hasHeader,
      'Oppdatert rendered': () => hasUpdated,
      'Neste oppdatering rendered': () => hasNextUpdate,
      'Contact component rendered': () => hasContacts,
      'Rendered contacts valid': () => validContacts,
    })

    if (!valid) {
      console.error(JSON.stringify({
        shortname: page.shortname,
        url: page.url,
        hasHeader,
        hasUpdated,
        hasNextUpdate,
        hasContacts,
        validContacts,
      }))
    }
  } catch (error) {
    scriptErrors.add(1)

    console.error(`${page.shortname}: ${String(error)}`)
  } finally {
    failed.add(!valid)
    completed.add(1)
    passed.add(valid ? 1 : 0)

    sleep(REQUEST_DELAY)
  }
}

export function handleSummary(data) {
  function values(name) {
    return data.metrics[name]?.values || {}
  }

  function count(name) {
    return values(name).count || 0
  }

  function ms(value) {
    return value === undefined
      ? 'N/A'
      : `${value.toFixed(2)} ms`
  }

  const timings = values('statistics_page_duration')
  const waitingTimes = values('statistics_page_waiting')

  const requests = count('statistics_pages_completed')
  const successful = count('statistics_pages_passed')
  const errors = count('statistics_script_errors')

  const failureRate = requests > 0
    ? `${((requests - successful) / requests * 100).toFixed(2)}%`
    : 'N/A'

  const testPassed =
    requests === ITERATIONS &&
    successful === ITERATIONS &&
    errors === 0

  const summary = `
========== STATISTICS PERFORMANCE RESULTS ==========

EXECUTION
Selected statistics:      ${SAMPLE_SIZE}
Concurrent users:         ${VUS}
Expected requests:        ${ITERATIONS}
Completed requests:       ${requests}
Successful requests:      ${successful}
Failed requests:          ${requests - successful}
Incomplete requests:      ${ITERATIONS - requests}
Failure rate:             ${failureRate}
HTTP errors:              ${count('statistics_http_errors')}
Request timeouts:         ${count('statistics_timeouts')}
Script errors:            ${errors}

PERFORMANCE
Average response time:    ${ms(timings.avg)}
Minimum response time:    ${ms(timings.min)}
Median response time:     ${ms(timings.med)}
Maximum response time:    ${ms(timings.max)}
p90 response time:        ${ms(timings['p(90)'])}
p95 response time:        ${ms(timings['p(95)'])}
p99 response time:        ${ms(timings['p(99)'])}
Average waiting time:     ${ms(waitingTimes.avg)}

PUBLICATION DATES
Missing headers:          ${count('missing_header')}
Missing Oppdatert:        ${count('missing_updated')}
Missing Neste oppd.:      ${count('missing_next_update')}
Oppdatert fallback:       ${count('fallback_updated')}
Neste oppd. fallback:     ${count('fallback_next_update')}
Responses with Endret:    ${count('modified_dates')}

CONTACT INFORMATION
Missing contact sections: ${count('missing_contacts')}
Empty contact sections:   ${count('empty_contacts')}
Total contacts rendered:  ${count('total_contacts')}
Missing contact names:    ${count('missing_contact_names')}
Missing contact emails:   ${count('missing_contact_emails')}
Contacts with phone:      ${count('contacts_with_phone')}
Contacts without phone:   ${count('contacts_without_phone')} (valid)

FINAL RESULT
Test result:              ${testPassed ? 'PASSED' : 'FAILED'}

====================================================
`

  return {
    stdout: summary,
  }
}