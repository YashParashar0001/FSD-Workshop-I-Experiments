const express = require('express');
const app = express();
app.use(express.json());

let books = [
  { id: 1, title: 'Digital Electronics', author: 'Morris Mano' },
  { id: 2, title: 'Node.js Design Patterns', author: 'Mario Casciaro' }
];

// GET all books
app.get('/api/books', (req, res) => {
  res.status(200).json(books);
});

// POST a new book
app.post('/api/books', (req, res) => {
  const newBook = {
    id: books.length ? books[books.length - 1].id + 1 : 1,
    title: req.body.title,
    author: req.body.author
  };
  books.push(newBook);
  res.status(201).json(newBook);
});

// PUT update a book by ID
app.put('/api/books/:id', (req, res) => {
  const book = books.find((b) => b.id === parseInt(req.params.id));
  if (!book) return res.status(404).json({ message: 'Book not found' });

  book.title = req.body.title || book.title;
  book.author = req.body.author || book.author;
  res.json(book);
});

// DELETE a book by ID
app.delete('/api/books/:id', (req, res) => {
  const index = books.findIndex((b) => b.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ message: 'Book not found' });

  const deleted = books.splice(index, 1);
  res.json({ message: 'Book deleted', deleted });
});

app.listen(3000, () => console.log('CRUD Server running on http://localhost:3000'));
