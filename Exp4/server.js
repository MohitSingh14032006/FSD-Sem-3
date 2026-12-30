const express = require('express');
const { graphqlHTTP } = require('express-graphql');
const { buildSchema } = require('graphql');

const app = express();

// Define GraphQL schema
const schema = buildSchema(`
    type Query {
        hello: String
        getUser: User
    }

    type User {
        id: Int
        name: String
        email: String
    }
`);

// Define data
const user = {
    id: 1,
    name: "Mohit",
    email: "mohit@gmail.com"
};

// Define resolver functions
const root = {
    hello: () => {
        return "Hello World from GraphQL!";
    },

    getUser: () => {
        return user;
    }
};

// Set up GraphQL endpoint
app.use('/graphql', graphqlHTTP({
    schema: schema,
    rootValue: root,
    graphiql: true
}));

// Start server
app.listen(4000, () => {
    console.log('Server running at http://localhost:4000/graphql');
});