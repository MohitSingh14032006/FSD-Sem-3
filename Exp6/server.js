const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();

// Function to serve HTML files
function servePage(fileName, res) {
    const filePath = path.join(__dirname, 'public', fileName);

    fs.readFile(filePath, 'utf8', (err, data) => {
        if (err) {
            return res.status(500).send('Error loading page');
        }

        res.setHeader('Content-Type', 'text/html');
        res.send(data);
    });
}

// Home route
app.get('/', (req, res) => {
    servePage('index.html', res);
});

// About route
app.get('/about', (req, res) => {
    servePage('about.html', res);
});

// Contact route
app.get('/contact', (req, res) => {
    servePage('contact.html', res);
});

// Start server
app.listen(3000, () => {
    console.log('Server running at http://localhost:3000');
});