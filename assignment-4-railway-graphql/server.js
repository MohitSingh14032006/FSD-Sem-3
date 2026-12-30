const express = require('express');
const { graphqlHTTP } = require('express-graphql');
const schema = require('./schema');
const rootValue = require('./resolvers');

const app = express();
const PORT = process.env.PORT || 4000;

app.use('/graphql', graphqlHTTP({ schema, rootValue, graphiql: true }));

app.listen(PORT, () => {
  console.log(`GraphiQL running at http://localhost:${PORT}/graphql`);
});
