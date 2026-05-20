const mysql = require('mysql2');

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'L@ksh1664',       // ← Change this to your MySQL password
    database: 'smartlib'
});

db.connect(err => {
    if (err) {
        console.error('MySQL connection failed:', err.message);
        process.exit(1);
    }
    console.log('✅ MySQL Connected...');
});

module.exports = db;
