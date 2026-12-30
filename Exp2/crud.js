const fs = require('fs');

// CREATE - Create a new file
fs.writeFileSync('demo.txt', 'Hello, Node.js!');

// READ - Read file contents
const data = fs.readFileSync('demo.txt', 'utf8');
console.log("File Content:", data);

// UPDATE - Append new content to file
fs.appendFileSync('demo.txt', '\nCRUD operations using fs module.');

console.log("File Updated Successfully!");

// READ updated file
const updatedData = fs.readFileSync('demo.txt', 'utf8');
console.log("Updated Content:\n", updatedData);

// DELETE - Delete the file
fs.unlinkSync('demo.txt');

console.log("File Deleted Successfully!");