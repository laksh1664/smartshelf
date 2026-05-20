-- Run this in MySQL to set up the database

CREATE DATABASE IF NOT EXISTS library;
USE library;

CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    password VARCHAR(100) NOT NULL,
    role VARCHAR(10) DEFAULT 'user'
);

CREATE TABLE IF NOT EXISTS books (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(100) NOT NULL,
    author VARCHAR(100) NOT NULL,
    available BOOLEAN DEFAULT TRUE
);

-- Sample books
INSERT INTO books (title, author) VALUES
('Harry Potter and the Sorcerers Stone', 'J.K. Rowling'),
('Atomic Habits', 'James Clear'),
('The Alchemist', 'Paulo Coelho'),
('Rich Dad Poor Dad', 'Robert Kiyosaki'),
('The Psychology of Money', 'Morgan Housel'),
('Deep Work', 'Cal Newport');

-- Default admin account (username: admin, password: admin123)
INSERT INTO users (username, password, role) VALUES
('admin', 'admin123', 'admin');
