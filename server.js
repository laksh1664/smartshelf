const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const db = require('./db');

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(express.static('public'));

// Create covers directory if not exists
if (!fs.existsSync('public/covers')) fs.mkdirSync('public/covers', { recursive: true });

// File upload setup
const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, 'public/covers/'),
    filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
});
const upload = multer({ storage, limits: { fileSize: 5 * 1024 * 1024 } });

// ─── AUTH ─────────────────────────────────────────────────────────────────────

app.post('/register', (req, res) => {
    const { username, password } = req.body;
    if (!username || !password)
        return res.status(400).json({ error: 'Username and password required' });

    db.query("SELECT id FROM users WHERE username = ?", [username], (err, result) => {
        if (err) return res.status(500).json({ error: 'DB error' });
        if (result.length > 0) return res.status(409).json({ error: 'Username already taken' });

        db.query("INSERT INTO users (username, password, role) VALUES (?, ?, 'user')", [username, password], (err2) => {
            if (err2) return res.status(500).json({ error: 'Registration failed' });
            res.json({ message: 'Registered successfully!' });
        });
    });
});

app.post('/login', (req, res) => {
    const { username, password } = req.body;
    db.query("SELECT id, username, role FROM users WHERE username = ? AND password = ?", [username, password], (err, result) => {
        if (err) return res.status(500).json({ error: 'DB error' });
        if (result.length > 0) res.json(result[0]);
        else res.status(401).json({ error: 'Invalid username or password' });
    });
});

// ─── BOOKS ────────────────────────────────────────────────────────────────────

app.get('/books', (req, res) => {
    db.query("SELECT * FROM books ORDER BY id ASC", (err, result) => {
        if (err) return res.status(500).json({ error: 'DB error' });
        res.json(result);
    });
});

// ADD BOOK with optional cover image
app.post('/books', upload.single('cover'), (req, res) => {
    const { title, author } = req.body;
    if (!title || !author) return res.status(400).json({ error: 'Title and author required' });

    const cover = req.file ? '/covers/' + req.file.filename : null;
    db.query("INSERT INTO books (title, author, cover) VALUES (?, ?, ?)", [title, author, cover], (err, result) => {
        if (err) return res.status(500).json({ error: 'DB error' });
        res.json({ message: 'Book added!', id: result.insertId });
    });
});

app.delete('/books/:id', (req, res) => {
    db.query("DELETE FROM books WHERE id = ?", [req.params.id], (err) => {
        if (err) return res.status(500).json({ error: 'DB error' });
        res.json({ message: 'Book deleted' });
    });
});

// ISSUE BOOK - track who issued it
app.post('/issue/:id', (req, res) => {
    const { userId, username } = req.body;
    if (!userId || !username) return res.status(400).json({ error: 'User info required' });

    db.query(
        "UPDATE books SET available = FALSE, issued_to = ?, issued_by_id = ?, issued_at = NOW() WHERE id = ? AND available = TRUE",
        [username, userId, req.params.id],
        (err, result) => {
            if (err) return res.status(500).json({ error: 'DB error' });
            if (result.affectedRows === 0) return res.status(400).json({ error: 'Book not available' });
            res.json({ message: 'Book issued successfully' });
        }
    );
});

// RETURN BOOK - clear issued info
app.post('/return/:id', (req, res) => {
    db.query(
        "UPDATE books SET available = TRUE, issued_to = NULL, issued_by_id = NULL, issued_at = NULL WHERE id = ? AND available = FALSE",
        [req.params.id],
        (err, result) => {
            if (err) return res.status(500).json({ error: 'DB error' });
            if (result.affectedRows === 0) return res.status(400).json({ error: 'Book was not issued' });
            res.json({ message: 'Book returned successfully' });
        }
    );
});

// ADMIN: get all currently issued books with user info
app.get('/issued-books', (req, res) => {
    db.query(
        "SELECT id, title, author, cover, issued_to, issued_at FROM books WHERE available = FALSE ORDER BY issued_at DESC",
        (err, result) => {
            if (err) return res.status(500).json({ error: 'DB error' });
            res.json(result);
        }
    );
});

app.listen(3000, () => console.log('📚 SmartShelf running at http://localhost:3000'));
