const mysql = require("mysql2");

const db = mysql.createPool({
  host: "127.0.0.1",
  user: "root",
  password: "",       // sesuaikan
  database: "db_troli" // sesuaikan
});

module.exports = db;
