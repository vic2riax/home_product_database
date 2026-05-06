// THIS FILE ESTABLISHES CONNECTION TO THE DATABASE

// Load MySQL2 package into mysql variable
const mysql = require("mysql2/promise");

// Creates connection pool to the database
const pool = mysql.createPool({
  host: "localhost",
  user: "root",
  // User must enter their own password here
  password: "Vic2ori@8/28Hello",
  database: "homeproductsinc",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Exports the connection pool so it can be used in other files
module.exports = pool;
