# K6 Performance Tests

Simple, focused performance tests for validating StatReg data retrieval and concurrent user handling.
We have designed these test as [Average-load testing](https://grafana.com/docs/k6/latest/testing-guides/test-types/load-testing/), in order to simulate a normal to high level of user load over a medium to short amount of time.

## Run Individual Tests

```bash
k6 run performance-tests/kommende-publiseringer.js
k6 run performance-tests/statistikksider.js
```

## Tests

### 1. Kommende Publiseringer (Upcoming Releases)
Fetches the "upcoming releases" page, using 100 concurrent users. Runs for ten minutes. This test will sometimes trigger our rate limit, especially if ran multiple times.

### 3. Statistikksider (Statistics Pages)
Tests statistics pages render correctly with all StatReg data. This test fetches all the available statistics pages, and loads them randomly. It currently runs 3 concurrent users and runs for a few minutes. 

## Requirements

- k6 installed
- Application running on `http://localhost:8080`
- Feature toggle `new-statreg-as-source` ON (for statistics pages)
