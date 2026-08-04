const {DatabaseSync} = require('node:sqlite')
const db = new DatabaseSync("Database.db")
module.exports = db

db.exec(`CREATE TABLE IF NOT EXISTS Products(
    id INTEGER PRIMARY KEY AUTOINCREMENT ,
    name VARCHAR(255) NOT NULL,
    category VARCHAR(255) NOT NULL,
    price REAL NOT NULL,
    quantity INTEGER NOT NULL
    )`)