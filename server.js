const express = require("express");
const app = express();

app.use(express.json());

// Sample data
let books = [
  { id: 1, title: "Atomic Habits", authorId: 1 },
  { id: 2, title: "Ikigai", authorId: 2 }
];

let authors = [
  { id: 1, name: "James Clear" },
  { id: 2, name: "Hector Garcia" }
];

// 📚 BOOK ROUTES

// Get all books
app.get("/books", (req, res) => {
  res.json(books);
});

// Get book by ID
app.get("/books/:id", (req, res) => {
  const book = books.find(b => b.id == req.params.id);
  if (!book) return res.status(404).json({ msg: "Book not found" });
  res.json(book);
});

app.get("/", (req, res) => {
  res.send("📚 Welcome to Route Master API");
});

// Add book
app.post("/books", (req, res) => {
  const newBook = {
    id: books.length + 1,
    title: req.body.title,
    authorId: req.body.authorId
  };
  books.push(newBook);
  res.status(201).json(newBook);
});

// ✍️ AUTHOR ROUTES

// Get all authors
app.get("/authors", (req, res) => {
  res.json(authors);
});

// Get author by ID
app.get("/authors/:id", (req, res) => {
  const author = authors.find(a => a.id == req.params.id);
  if (!author) return res.status(404).json({ msg: "Author not found" });
  res.json(author);
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on ${PORT}`));