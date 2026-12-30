# Assignment 4: Railway Ticket Booking GraphQL API

    npm install
    npm start        # open http://localhost:4000/graphql

Sample data: trains 1-3 and passengers 1-2 (see `data.js`). Train 3 has one seat, to demonstrate the "no seats" error. Data is in memory and resets on restart.

## Queries to paste into GraphiQL

```graphql
query { searchTrains(source: "Delhi", destination: "Mumbai") { id trainNumber name availableSeats } }
```

```graphql
mutation {
  bookTicket(input: { trainId: "3", passengerId: "1", seatClass: AC_3 }) {
    pnr status seatClass
    train { name availableSeats }
    passenger { name bookings { pnr } }
  }
}
```

Replace `PNR_HERE` with the PNR returned above.

```graphql
query { bookingByPNR(pnr: "PNR_HERE") { status train { name } passenger { name age } } }
```

```graphql
mutation { cancelTicket(pnr: "PNR_HERE") { status train { availableSeats } } }
```

Note: `express-graphql` is deprecated (`graphql-http` is its successor). It is used because the assignment requires it, with `graphql` 15, which it supports.
