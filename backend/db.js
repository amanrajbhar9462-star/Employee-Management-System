// import mysql from "mysql2/promise";

const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Aman@12345",
  database: "full_stack",
});

// db.connect((err) => {
//   if (err) {
//     console.log("Database Connection Failed:");
//   } else {
//     console.log("MySQL Database Connected Successfully!");
//   }
// });

module.exports = db;
