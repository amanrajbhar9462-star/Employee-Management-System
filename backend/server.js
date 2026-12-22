// require("dotenv").config();

// const nodemailer = require("nodemailer");
// const db = require("./db");
// const express = require("express");
// const cors = require("cors");

// const app = express();

// // app.use(cors());
// const allowedOrigins = [
//   "https://employee-management-system-3i3w.vercel.app",
//   "http://localhost:5173",
//   "http://localhost:3000",
// ];

// app.use(
//   cors({
//     origin(origin, callback) {
//       if (!origin || allowedOrigins.includes(origin)) {
//         return callback(null, true);
//       }
//       return callback(new Error("Not allowed by CORS"));
//     },
//     credentials: true,
//     methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
//     allowedHeaders: ["Content-Type", "Authorization"],
//   }),
// );

// app.options(/.*/, cors());
// app.use(express.json());
// // SAVE ACTIVITY HISTORY
// const saveActivity = (adminEmail, action, description, employee = {}) => {
//   const sql = `
//     INSERT INTO history
//     (
//       admin_email,
//       action,
//       description,
//       employee_id,
//       employee_name,
//       employee_email,
//       employee_mobile,
//       employee_department,
//       employee_salary,
//       employee_status
//     )
//     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
//   `;

//   db.query(
//     sql,
//     [
//       adminEmail || null,
//       action,
//       description,
//       employee.id || null,
//       employee.name || null,
//       employee.email || null,
//       employee.mobile || null,
//       employee.department || null,
//       employee.salary || null,
//       employee.status || null,
//     ],
//     (err) => {
//       if (err) {
//         console.log("Activity History Error:", err.message);
//       }
//     },
//   );
// };
// // EMAIL CONFIGURATION
// // const transporter = nodemailer.createTransport({
// //   service: "gmail",

// //   auth: {
// //     user: process.env.EMAIL_USER,
// //     pass: process.env.EMAIL_PASS,
// //   },
// // });
// // Home API
// app.get("/", (req, res) => {
//   res.send("Backend Server Running");
// });
// // GET ALL EMPLOYEES
// app.get("/api/employees", (req, res) => {
//   const sql = "SELECT * FROM employee";

//   db.query(sql, (err, result) => {
//     if (err) {
//       return res.status(500).json({ message: err.message });
//     }

//     res.json(result);
//   });
// });

// // ADD EMPLOYEE
// app.post("/api/employee", (req, res) => {
//   const {
//     name,
//     email,
//     phone,
//     department,
//     salary,
//     city,
//     date_of_birth,
//     gender,
//     address,
//     role,
//     status,
//     joining_date,
//   } = req.body;

//   const sql = `
//     INSERT INTO employee
//     (name, admin_email, mobile, department, salary, city,
//     date_of_birth, gender, address, role, status, joining_date)
//     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
//   `;

//   db.query(
//     sql,
//     [
//       name,
//       email,
//       phone,
//       department,
//       salary,
//       city,
//       date_of_birth,
//       gender,
//       address,
//       role,
//       status,
//       joining_date,
//     ],
//     (err, result) => {
//       if (err) {
//         return res.status(500).json({ message: err.message });
//       }
//       res.status(201).json({
//         message: "Employee Added Successfully",
//         id: result.insertId,
//       });
//     },
//   );
// });

// // Save Employee Activity
// //       saveActivity(null, "ADD", `${name} employee added`, {
// //         id: result.insertId,
// //         name: name,
// //         email: email,
// //         mobile: phone,
// //         department: department,
// //         salary: salary,
// //         status: status,
// //       });

// //       res.status(201).json({
// //         message: "Employee Added Successfully",
// //         id: result.insertId,
// //       });
// //     },
// //   );
// // });

// // UPDATE EMPLOYEE
// app.put("/api/employees/:id", (req, res) => {
//   const id = req.params.id;

//   const { name, email, department, salary, status, mobile } = req.body;

//   const sql = `
//     UPDATE employee
//     SET name = ?,
//         email = ?,
//         department = ?,
//         salary = ?,
//         status = ?,
//         mobile = ?
//     WHERE id = ?
//   `;

//   db.query(
//     sql,
//     [name, email, department, salary, status, mobile, id],
//     (err, result) => {
//       if (err) {
//         return res.status(500).json({
//           message: err.message,
//         });
//       }

//       if (result.affectedRows === 0) {
//         return res.status(404).json({
//           message: "Employee not found",
//         });
//       }
//       res.json({
//         message: "Employee Updated Successfully",
//       });
//     },
//   );
// });
// // Save Update History
// //       saveActivity(null, "UPDATE", `${name} employee updated`, {
// //         id: id,
// //         name: name,
// //         email: email,
// //         mobile: mobile,
// //         department: department,
// //         salary: salary,
// //         status: status,
// //       });

// //       res.json({
// //         message: "Employee Updated Successfully",
// //       });
// //     },
// //   );
// // });

// // GET ALL EMPLOYEES
// app.get("/api/employees", (req, res) => {
//   const sql = "SELECT * FROM employee";

//   db.query(sql, (err, result) => {
//     if (err) {
//       return res.status(500).json({ message: err.message });
//     }

//     res.json(result);
//   });
// });

// // DELETE EMPLOYEE
// // DELETE EMPLOYEE
// app.delete("/api/employees/:id", (req, res) => {
//   const id = req.params.id;

//   // Employee ki details pehle fetch karo
//   db.query("SELECT * FROM employee WHERE id = ?", [id], (err, result) => {
//     if (err) {
//       return res.status(500).json({
//         message: err.message,
//       });
//     }

//     if (result.length === 0) {
//       return res.status(404).json({
//         message: "Employee not found",
//       });
//     }

//     const employee = result[0];

//     // Employee delete karna
//     db.query("DELETE FROM employee WHERE id = ?", [id], (err) => {
//       if (err) {
//         return res.status(500).json({
//           message: err.message,
//         });
//       }

//       // Delete history save karna
//       // saveActivity(
//       //   null,
//       //   "DELETE",
//       //   `${employee.name} employee deleted`,
//       //   employee,
//       // );

//       res.json({
//         message: "Employee Deleted Successfully",
//       });
//     });
//   });
// });

// const bcrypt = require("bcrypt");

// // ADMIN REGISTRATION API
// // app.post("/api/admin/register", async (req, res) => {
// //   try {
// //     // const { full_name, email, password } = req.body;

// //     // if (!email || !password) {
// //     //   return res.status(400).json({
// //     const fullName = (req.body.full_name ?? req.body.name ?? "").trim();
// //     const email = (req.body.email ?? "").trim();
// //     const password = req.body.password;

// //     if (!fullName || !email || !password) {
// //       return res.status(400).json({
// //         message: "Email and Password are required",
// //       });
// //     }

// //     // Check existing admin
// //     db.query("SELECT * FROM admin", async (err, result) => {
// //       if (err) {
// //         return res.status(500).json({ message: err.message });
// //       }

// //       if (result.length > 0) {
// //         return res.status(400).json({
// //           message: "Admin already exists",
// //         });
// //       }

// //       // Hash password
// //       const hashedPassword = await bcrypt.hash(password, 10);

// //       // Save admin
// //       db.query(
// //         "INSERT INTO admin (full_name, email, password) VALUES (?, ?, ?)",
// //         [full_name, email, hashedPassword],
// //         (err, result) => {
// //           if (err) {
// //             return res.status(500).json({
// //               message: err.message,
// //             });
// //           }

// //           res.status(201).json({
// //             message: "Admin Registered Successfully",
// //           });
// //         },
// //       );
// //     });
// //   } catch (error) {
// //     res.status(500).json({
// //       message: error.message,
// //     });
// //   }
// // });

// // // CHECK ADMIN ACCOUNT
// // app.get("/api/admin/status", (req, res) => {
// //   db.query("SELECT id FROM admin LIMIT 1", (err, result) => {
// //     if (err) {
// //       return res.status(500).json({
// //         message: err.message,
// //       });
// //     }

// //     res.json({
// //       adminExists: result.length > 0,
// //     });
// //   });
// // });
// app.post("/api/admin/register", async (req, res) => {
//   try {
//     const fullName = (req.body.full_name ?? req.body.name ?? "").trim();
//     const email = (req.body.email ?? "").trim().toLowerCase();
//     const password = req.body.password;

//     if (!fullName || !email || !password) {
//       return res.status(400).json({
//         message: "Full Name, Email, and Password are required",
//       });
//     }

//     // Check existing admin
//     db.query("SELECT id FROM admin LIMIT 1", async (err, result) => {
//       if (err) {
//         return res.status(500).json({ message: err.message });
//       }

//       if (result.length > 0) {
//         return res.status(400).json({
//           message: "Admin already exists",
//         });
//       }

//       try {
//         // Hash password
//         const hashedPassword = await bcrypt.hash(password, 10);

//         // Save admin
//         db.query(
//           "INSERT INTO admin (full_name, email, password) VALUES (?, ?, ?)",
//           [fullName, email, hashedPassword],
//           (insertErr) => {
//             if (insertErr) {
//               if (insertErr.code === "ER_DUP_ENTRY") {
//                 return res.status(400).json({
//                   message: "Admin already exists",
//                 });
//               }
//               return res.status(500).json({
//                 message: insertErr.message,
//               });
//             }

//             return res.status(201).json({
//               message: "Admin Registered Successfully",
//             });
//           },
//         );
//       } catch (hashError) {
//         return res.status(500).json({
//           message: hashError.message,
//         });
//       }
//     });
//   } catch (error) {
//     res.status(500).json({
//       message: error.message,
//     });
//   }
// });

// // ADMIN LOGIN API
// app.post("/api/admin/login", (req, res) => {
//   const { email, password } = req.body;

//   if (!email || !password) {
//     return res.status(400).json({
//       message: "Email and Password are required",
//     });
//   }

//   db.query(
//     "SELECT * FROM admin WHERE email = ?",
//     [email],
//     async (err, result) => {
//       if (err) {
//         return res.status(500).json({
//           message: err.message,
//         });
//       }

//       if (result.length === 0) {
//         return res.status(401).json({
//           message: "Invalid Email or Password",
//         });
//       }

//       const admin = result[0];

//       const isMatch = await bcrypt.compare(password, admin.password);

//       if (!isMatch) {
//         return res.status(401).json({
//           message: "Invalid Email or Password",
//         });
//       }

//       // Save Login History
//       saveActivity("adminemail", "LOGIN", "Admin logged in");

//       res.json({
//         message: "Login Successful",
//         admin: {
//           id: admin.id,
//           email: admin.email,
//         },
//       });
//     },
//   );
// });
// // // ADMIN LOGOUT API
// app.post("/api/admin/logout", (req, res) => {
//   const { email } = req.body;

//   if (!email) {
//     return res.status(400).json({
//       message: "Admin email is required",
//     });
//   }

//   // Save Logout History
//   saveActivity(email, "LOGOUT", "Admin logged out");

//   res.json({
//     message: "Logout Successful",
//   });
// });

// // employee search karna name
// app.get("/api/employees/search", (req, res) => {
//   const search = req.query.search || "";

//   const value = `%${search}%`;

//   const sql = `
//     SELECT * FROM employee
//     WHERE name LIKE ?
//     OR mobile LIKE ?
//     OR department LIKE ?
//     OR city LIKE ?
//     OR gender LIKE ?
//   `;

//   db.query(sql, [value, value, value, value, value], (err, result) => {
//     if (err) {
//       return res.status(500).json({ message: err.message });
//     }

//     if (search.trim() !== "") {
//       saveActivity(null, "SEARCH", `Admin searched for: ${search}`);
//     }

//     res.json(result);
//   });
// });
// // GET ALL ACTIVITY HISTORY
// app.get("/api/history", (req, res) => {
//   const sql = "SELECT * FROM history ORDER BY created_Date DESC";

//   db.query(sql, (err, result) => {
//     if (err) {
//       return res.status(500).json({
//         message: err.message,
//       });
//     }

//     res.json(result);
//   });
// });

// const PORT = process.env.PORT || 5000;

// app.listen(PORT, () => {
//   console.log(`Server running on port ${PORT}`);
// });



app.post("/api/admin/register", async (req, res) => {
  try {
    const fullName = (req.body.full_name ?? req.body.name ?? "").trim();
    const email = (req.body.email ?? "").trim().toLowerCase();
    const password = req.body.password;

    if (!fullName || !email || !password) {
      return res.status(400).json({
        message: "Full Name, Email, and Password are required",
      });
    }

    // Check existing admin
    db.query("SELECT id FROM admin LIMIT 1", async (err, result) => {
      if (err) {
        return res.status(500).json({ message: err.message });
      }

      if (result.length > 0) {
        return res.status(400).json({
          message: "Admin already exists",
        });
      }

      try {
        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Save admin
        db.query(
          "INSERT INTO admin (full_name, email, password) VALUES (?, ?, ?)",
          [fullName, email, hashedPassword],
          (insertErr) => {
            if (insertErr) {
              if (insertErr.code === "ER_DUP_ENTRY") {
                return res.status(400).json({
                  message: "Admin already exists",
                });
              }
              return res.status(500).json({
                message: insertErr.message,
              });
            }

            return res.status(201).json({
              message: "Admin Registered Successfully",
            });
          },
        );
      } catch (hashError) {
        return res.status(500).json({
          message: hashError.message,
        });
      }
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
}); ese line by line samghayo