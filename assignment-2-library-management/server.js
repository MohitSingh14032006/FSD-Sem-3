const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// In-memory data (resets when the server restarts)
let books = [
  { id: 1, title: "The Alchemist", author: "Paulo Coelho", category: "Fiction", year: 1988, available: true },
  { id: 2, title: "Wings of Fire", author: "A.P.J. Abdul Kalam", category: "Biography", year: 1999, available: true },
  { id: 3, title: "Clean Code", author: "Robert C. Martin", category: "Technology", year: 2008, available: false }
];
let nextId = 4;

// Checks the request body and returns a clean book object or an error message
function validateBook(body = {}) {
  const title = String(body.title || "").trim();
  const author = String(body.author || "").trim();
  const category = String(body.category || "").trim();
  const year = Number(body.year);

  if (!title || !author || !category) {
    return { error: "Title, author and category are required." };
  }
  if (!Number.isInteger(year) || year < 1 || year > new Date().getFullYear()) {
    return { error: "Please enter a valid publication year." };
  }
  return { book: { title, author, category, year, available: body.available !== false } };
}

// GET: display all books
app.get("/api/books", (req, res) => {
  res.json(books);
});

// POST: add a new book
app.post("/api/books", (req, res) => {
  const { book, error } = validateBook(req.body);
  if (error) return res.status(400).json({ message: error });

  const newBook = { id: nextId++, ...book };
  books.push(newBook);
  res.status(201).json(newBook);
});

// PUT: update book details
app.put("/api/books/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = books.findIndex((b) => b.id === id);
  if (index === -1) return res.status(404).json({ message: "Book not found." });

  const { book, error } = validateBook(req.body);
  if (error) return res.status(400).json({ message: error });

  books[index] = { id, ...book };
  res.json(books[index]);
});

// DELETE: delete a book
app.delete("/api/books/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = books.findIndex((b) => b.id === id);
  if (index === -1) return res.status(404).json({ message: "Book not found." });

  const [deleted] = books.splice(index, 1);
  res.json({ message: "Book deleted.", book: deleted });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});