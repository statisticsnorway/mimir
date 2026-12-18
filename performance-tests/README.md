# K6 Performance Tests

Simple, focused performance tests for validating StatReg data retrieval and concurrent user handling.

## Run All Tests

```bash
k6 run performance-tests/kommende-publiseringer.js && k6 run performance-tests/publiseringsarkiv.js && k6 run performance-tests/statistikksider.js
```

## Run Individual Tests

```bash
k6 run performance-tests/kommende-publiseringer.js
k6 run performance-tests/publiseringsarkiv.js
k6 run performance-tests/statistikksider.js
```

## Tests

### 1. Kommende Publiseringer (Upcoming Releases)
Tests WebSocket connection and StatReg statistics retrieval.
- **Focus**: Correct data from StatReg (shortName, nextRelease, nextReleaseId, relatedTables, logData)

### 2. Publiseringsarkiv (Publication Archive)
Tests publication archive endpoint and StatReg data presence.
- **Focus**: Correct StatReg data in publications with proper fields

### 3. Statistikksider (Statistics Pages)
Tests statistics pages render correctly with all StatReg data.
- **Focus**: Correct updated dates, next update dates, and contact information

## Requirements

- k6 installed
- Application running on `http://localhost:8080`
- Feature toggle `new-statreg-as-source` ON (for statistics pages)
