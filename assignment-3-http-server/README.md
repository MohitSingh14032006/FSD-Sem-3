# Assignment 3: Static File & Custom Header Server

No dependencies.

    npm start        # http://localhost:3000

| Method | Route | Response |
|---|---|---|
| GET | `/` | Plain text greeting, 200 |
| GET | `/about` | HTML page with custom headers, 200 |
| GET | `/info` | Server and request metadata (JSON), 200 |
| any | anything else | JSON error, 404 |

See the headers with `curl -i http://localhost:3000/about`.

The sheet lists status 201 among the response fields, but no route creates anything, so only 200 and 404 are used (as in its Instructions).
