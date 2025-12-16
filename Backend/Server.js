// server.js
const express = require('express');
const cors = require('cors');
const Books = require('./BooksSchema'); // Mongoose model
const connectDB = require('./MongoDBConnect'); // CommonJS import

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Default route
app.get('/', (req, res) => {
  res.send('Welcome to the Online Library API');
});

// About route
app.get('/about', async (req, res) => {
  try {
    const count = await Books.countDocuments();
    res.send(`Online Library API. Total books: ${count}`);
  } catch (err) {
    console.error(err);
    res.status(500).send('Error fetching book count');
  }
});

// ===== CRUD Routes =====

// Get all books
app.get('/allbooks', async (req, res) => {
  try {
    const books = await Books.find();
    res.json(books);
  } catch (err) {
    console.error(err);
    res.status(500).send('Error fetching books');
  }
});

// Get a single book by ID
app.get('/getbook/:id', async (req, res) => {
  try {
    const id = req.params.id;
    const book = await Books.findById(id);
    if (!book) return res.status(404).json({ error: 'Book not found' });
    res.json(book);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error fetching book', details: err.message });
  }
});

// Add a new book
app.post('/addbooks', async (req, res) => {
  try {
    const newBook = new Books(req.body);
    await newBook.save();
    res.status(200).json({ message: 'Book added successfully', book: newBook });
  } catch (err) {
    console.error(err);
    res.status(400).json({ error: 'Adding new book failed', details: err.message });
  }
});

// Update a book by ID
app.post('/updatebook/:id', async (req, res) => {
  try {
    const id = req.params.id;
    const update = {
      booktitle: req.body.booktitle,
      PubYear: req.body.PubYear,
      author: req.body.author,
      Topic: req.body.Topic,
      formate: req.body.formate,
    };

    const updatedBook = await Books.findByIdAndUpdate(id, { $set: update }, {
      new: true,
      runValidators: true,
    });

    if (!updatedBook) return res.status(404).json({ error: 'Book not found' });
    res.status(200).json({ message: 'Book updated successfully', book: updatedBook });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to update book', details: err.message });
  }
});

// Delete a book by ID
app.post('/deleteBook/:id', async (req, res) => {
  try {
    const id = req.params.id;
    const deletedBook = await Books.findByIdAndDelete(id);

    if (!deletedBook) return res.status(404).json({ error: 'Book not found' });
    res.status(200).json({ message: 'Book deleted successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to delete book', details: err.message });
  }
});

// Start server after connecting to MongoDB
(async () => {
  try {
    await connectDB();
    app.listen(PORT, () => console.log(`✅ Server running on http://localhost:${PORT}`));
  } catch (err) {
    console.error('Failed to start server:', err.message);
  }
})();




























































































