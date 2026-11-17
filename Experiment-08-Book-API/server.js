
const express = require("express");

const app = express();
const PORT = 3000;

app.use(express.json());

// Initial book collection
let books = [
    { id: 1, title: "The Alchemist", author: "Paulo Coelho", genre: "Fiction" },
    { id: 2, title: "Wings of Fire", author: "A.P.J. Abdul Kalam", genre: "Autobiography" },
    { id: 3, title: "Atomic Habits", author: "James Clear", genre: "Self-help" }
];

let nextId = 4;

// Home route
app.get("/", (req, res) => {
    res.send("Welcome to the Improved Book Management API!");
});

// Get all books
app.get("/books", (req, res) => {
    res.status(200).json({
        success: true,
        total: books.length,
        books: books
    });
});

// Search and filter books
app.get("/books/search", (req, res) => {
    const { title, author, genre } = req.query;

    let result = books.filter(book =>
        (!title || book.title.toLowerCase().includes(title.toLowerCase())) &&
        (!author || book.author.toLowerCase().includes(author.toLowerCase())) &&
        (!genre || book.genre.toLowerCase().includes(genre.toLowerCase()))
    );

    res.status(200).json({
        success: true,
        total: result.length,
        books: result
    });
});

// Get a single book
app.get("/books/:id", (req, res) => {
    const id = Number(req.params.id);
    const book = books.find(b => b.id === id);

    if (!book) {
        return res.status(404).json({
            success: false,
            message: "Book not found"
        });
    }

    res.status(200).json({
        success: true,
        book: book
    });
});

// Add a new book
app.post("/books", (req, res) => {
    const { title, author, genre } = req.body;

    if (!title || !author || !genre) {
        return res.status(400).json({
            success: false,
            message: "Title, author and genre are required"
        });
    }

    const newBook = {
        id: nextId++,
        title: title.trim(),
        author: author.trim(),
        genre: genre.trim()
    };

    books.push(newBook);

    res.status(201).json({
        success: true,
        message: "Book added successfully",
        book: newBook
    });
});

// Update a book
app.put("/books/:id", (req, res) => {
    const id = Number(req.params.id);
    const { title, author, genre } = req.body;

    const book = books.find(b => b.id === id);

    if (!book) {
        return res.status(404).json({
            success: false,
            message: "Book not found"
        });
    }

    if (!title || !author || !genre) {
        return res.status(400).json({
            success: false,
            message: "Title, author and genre are required"
        });
    }

    book.title = title.trim();
    book.author = author.trim();
    book.genre = genre.trim();

    res.status(200).json({
        success: true,
        message: "Book updated successfully",
        book: book
    });
});

// Delete a book
app.delete("/books/:id", (req, res) => {
    const id = Number(req.params.id);
    const index = books.findIndex(b => b.id === id);

    if (index === -1) {
        return res.status(404).json({
            success: false,
            message: "Book not found"
        });
    }

    const deletedBook = books.splice(index, 1);

    res.status(200).json({
        success: true,
        message: "Book deleted successfully",
        book: deletedBook[0]
    });
});

// Handle unknown routes
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "API route not found"
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Book Management API running at http://localhost:${PORT}`);
});
