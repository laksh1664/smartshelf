# 📚 Smart Library

A full-stack library management system built with Node.js, Express, and MySQL.

---

## 🚀 Setup Instructions

### 1. Install Node.js dependencies
```bash
npm install
```

### 2. Set up MySQL database
Open your MySQL client (MySQL Workbench, phpMyAdmin, or terminal) and run:
```sql
source setup.sql
```
Or paste the contents of `setup.sql` manually.

### 3. Configure database connection
Edit `db.js` and set your MySQL password:
```js
password: 'your_mysql_password',
```

### 4. Start the server
```bash
npm start
```

### 5. Open in browser
Visit: [http://localhost:3000](http://localhost:3000)

---

## 🔑 Default Login
| Username | Password | Role  |
|----------|----------|-------|
| admin    | admin123 | Admin |

Or register a new account from the login page.

---

## ✨ Features
- User registration & login
- View all books with availability status
- Issue and return books
- Admin: Add & delete books
- Search & filter books
- Live stats (total / available / issued)

---

## 🗂️ Project Structure
```
smart-library/
├── server.js        # Express backend & API routes
├── db.js            # MySQL connection
├── setup.sql        # Database & seed data
├── package.json
└── public/
    ├── index.html   # Login / Register page
    └── dashboard.html  # Main library dashboard
```
