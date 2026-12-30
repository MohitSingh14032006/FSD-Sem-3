const express = require('express');
const app = express();

// Middleware to read JSON data
app.use(express.json());

// Sample data
let users = [
    { id: 1, name: "Mohit" },
    { id: 2, name: "Rahul" }
];

// GET - Fetch all users
app.get('/users', (req, res) => {
    res.json(users);
});

// POST - Add a new user
app.post('/users', (req, res) => {
    const newUser = {
        id: users.length + 1,
        name: req.body.name
    };

    users.push(newUser);
    res.status(201).json(newUser);
});

// PUT - Update an existing user
app.put('/users/:id', (req, res) => {
    const id = parseInt(req.params.id);

    const user = users.find(u => u.id === id);

    if (!user) {
        return res.status(404).send("User not found");
    }

    user.name = req.body.name;
    res.json(user);
});

// DELETE - Delete a user
app.delete('/users/:id', (req, res) => {
    const id = parseInt(req.params.id);

    const index = users.findIndex(u => u.id === id);

    if (index === -1) {
        return res.status(404).send("User not found");
    }

    users.splice(index, 1);
    res.send("User deleted successfully");
});

// Start server
app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});