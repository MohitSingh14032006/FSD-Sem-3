const API_URL = "/api/books";

const $ = (id) => document.getElementById(id);
const form = $("bookForm");

let books = [];

// Sends a request to the backend and returns the JSON response
async function request(url, method = "GET", data) {
  const response = await fetch(url, {
    method,
    headers: data ? { "Content-Type": "application/json" } : {},
    body: data ? JSON.stringify(data) : undefined
  });
  const result = await response.json();
  if (!response.ok) throw new Error(result.message || "Request failed.");
  return result;
}

function showMessage(text, type = "success") {
  $("message").textContent = text;
  $("message").className = type;
}

// GET
async function loadBooks() {
  try {
    books = await request(API_URL);
    renderBooks();
  } catch (error) {
    showMessage(error.message, "error");
  }
}

// Creates a table cell; textContent keeps user input from running as HTML
function cell(text) {
  const td = document.createElement("td");
  td.textContent = text;
  return td;
}

function button(label, className, onClick) {
  const btn = document.createElement("button");
  btn.textContent = label;
  btn.className = `btn ${className}`;
  btn.addEventListener("click", onClick);
  return btn;
}

function renderBooks() {
  const term = $("search").value.toLowerCase();
  const filtered = books.filter((b) =>
    `${b.title} ${b.author} ${b.category}`.toLowerCase().includes(term)
  );

  const list = $("bookList");
  list.innerHTML = "";

  filtered.forEach((book) => {
    const row = document.createElement("tr");
    row.append(cell(book.id), cell(book.title), cell(book.author), cell(book.category), cell(book.year));

    const status = document.createElement("td");
    const badge = document.createElement("span");
    badge.textContent = book.available ? "Available" : "Issued";
    badge.className = `badge ${book.available ? "available" : "issued"}`;
    status.append(badge);

    const actions = document.createElement("td");
    actions.append(
      button("Edit", "edit", () => startEdit(book)),
      button("Delete", "delete", () => deleteBook(book))
    );

    row.append(status, actions);
    list.append(row);
  });

  if (filtered.length === 0) {
    const row = document.createElement("tr");
    const empty = cell("No books found.");
    empty.colSpan = 7;
    row.append(empty);
    list.append(row);
  }

  const available = books.filter((b) => b.available).length;
  $("totalCount").textContent = books.length;
  $("availableCount").textContent = available;
  $("issuedCount").textContent = books.length - available;
}

function startEdit(book) {
  $("bookId").value = book.id;
  $("title").value = book.title;
  $("author").value = book.author;
  $("category").value = book.category;
  $("year").value = book.year;
  $("available").value = String(book.available);

  $("formTitle").textContent = "Update Book Details";
  $("submitBtn").textContent = "Update Book";
  $("cancelBtn").hidden = false;
  showMessage("");
  form.scrollIntoView({ behavior: "smooth" });
}

function resetForm() {
  form.reset();
  $("bookId").value = "";
  $("formTitle").textContent = "Add a New Book";
  $("submitBtn").textContent = "Add Book";
  $("cancelBtn").hidden = true;
}

// POST (new book) or PUT (existing book)
form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const id = $("bookId").value;
  const data = {
    title: $("title").value,
    author: $("author").value,
    category: $("category").value,
    year: Number($("year").value),
    available: $("available").value === "true"
  };

  try {
    if (id) {
      await request(`${API_URL}/${id}`, "PUT", data);
      showMessage("Book updated successfully.");
    } else {
      await request(API_URL, "POST", data);
      showMessage("Book added successfully.");
    }
    resetForm();
    await loadBooks();
  } catch (error) {
    showMessage(error.message, "error");
  }
});

// DELETE
async function deleteBook(book) {
  if (!confirm(`Delete "${book.title}"?`)) return;

  try {
    await request(`${API_URL}/${book.id}`, "DELETE");
    if ($("bookId").value === String(book.id)) resetForm();
    showMessage("Book deleted successfully.");
    await loadBooks();
  } catch (error) {
    showMessage(error.message, "error");
  }
}

$("cancelBtn").addEventListener("click", () => {
  resetForm();
  showMessage("");
});
$("search").addEventListener("input", renderBooks);

loadBooks();