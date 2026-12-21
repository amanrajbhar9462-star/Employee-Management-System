// const mysql = require("mysql2");

// const db = mysql.createConnection({
//   host: "localhost",
//   user: "root",
//   password: "Aman@12345",
//   database: "full_stack",
// });

// module.exports = db;
// require("dotenv").config();

// const mysql = require("mysql2");

// const db = mysql.createConnection({
//   host: process.env.DB_HOST,
//   user: process.env.DB_USER,
//   password: process.env.DB_PASSWORD,
//   database: process.env.DB_NAME,
//   port: Number(process.env.DB_PORT),
//   ssl: {
//     ca: require("fs").readFileSync("C:/Users/acer/Downloads/isrgrootx1.pem"),
//     minVersion: "TLSv1.2",
//   },
// });

// db.connect((err) => {
//   if (err) {
//     console.log("Database connection failed:", err.message);
//   } else {
//     console.log("TiDB Cloud Connected Successfully!");
//   }
// });

// module.exports = db;
require("dotenv").config();

const mysql = require("mysql2");
const fs = require("fs");
const path = require("path");

const db = mysql.createpOOL({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: Number(process.env.DB_PORT),

  ssl: {
    minVersion: "TLSv1.2",
    rejectUnauthorized: true,
  },
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  enableKeepAlive: true,
  keepAliveInitialDelay: 0,
});

// db.connect((err) => {
//   if (err) {
//     console.log("Database connection failed:", err.message);
//   } else {
//     console.log("TiDB Cloud Connected Successfully!");
//   }
// });

module.exports = db;
