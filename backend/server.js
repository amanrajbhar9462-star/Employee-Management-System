require("dotenv").config();

const db = require("./db");
const express = require("express");
const cors = require("cors");
const bcrypt = require("bcrypt");

const app = express();

const allowedOrigins = [
  "https://employee-management-system-3i3w.vercel.app",
  "http://localhost:5173",
  "http://localhost:3000",
];

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(null, false);
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);

app.options(/.*/, cors());
app.use(express.json());
// SAVE ACTIVITY HISTORY
const saveActivity = (adminEmail, action, description, employee = {}) => {
  const sql = `
    INSERT INTO histroy
    (
      admin_email,
      action,
      description,
      employee_id,
      employee_name,
      employee_email,
      employee_mobile,
      employee_department,
      employee_salary,
      employee_status,
      created_date
    )
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW())
  `;

  db.query(
    sql,
    [
      adminEmail || null,
      action,
      description,
      employee.id ?? null,
      employee.full_name ?? employee.name ?? null,
      employee.admin_email ?? employee.email ?? null,
      employee.mobile ?? null,
      employee.department ?? null,
      employee.salary ?? null,
      employee.status ?? employee.employeeStatus ?? null,
    ],
    (err) => {
      if (err) {
        console.error("Activity History Error:", err.message);
      }
    },
  );
};
// Safe activity logger (table ready hone par DB insert enable kar sakte hain)
// const saveActivity = (adminEmail, action, description, employee = {}) => {
// Agar history table active ho to uncomment karke use karein:
// const sql = `
//   INSERT INTO history
//   (
//     admin_email, action, description, employee_id, employee_name,
//     employee_email, employee_mobile, employee_department,
//     employee_salary, employee_status
//   )
//   VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
// `;
// db.query(
//   sql,
//   [
//     adminEmail || null,
//     action,
//     description,
//     employee.id || null,
//     employee.name || null,
//     employee.email || null,
//     employee.mobile || null,
//     employee.department || null,
//     employee.salary || null,
//     employee.status || null,
//   ],
//   (err) => {
//     if (err) console.error("Activity History Error:", err.message);
//   },
// );
// };

// HEALTH CHECK
app.get("/", (req, res) => {
  res.send("Backend Server Running");
});

// CHECK ADMIN ACCOUNT
app.get("/api/admin/status", (req, res) => {
  db.query("SELECT id FROM admin LIMIT 1", (err, result) => {
    if (err) {
      return res.status(500).json({ message: err.message });
    }
    return res.json({ adminExists: result.length > 0 });
  });
});

// ADMIN REGISTRATION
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
        const hashedPassword = await bcrypt.hash(password, 10);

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
              return res.status(500).json({ message: insertErr.message });
            }

            return res.status(201).json({
              message: "Admin Registered Successfully",
            });
          },
        );
      } catch (hashError) {
        return res.status(500).json({ message: hashError.message });
      }
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
});

// ADMIN LOGIN API
app.post("/api/admin/login", (req, res) => {
  const email = (req.body.email ?? "").trim().toLowerCase();
  const password = req.body.password;

  if (!email || !password) {
    return res.status(400).json({
      message: "Email and Password are required",
    });
  }

  db.query(
    "SELECT * FROM admin WHERE email = ?",
    [email],
    async (err, result) => {
      if (err) {
        return res.status(500).json({ message: err.message });
      }

      if (result.length === 0) {
        return res.status(401).json({
          message: "Invalid Email or Password",
        });
      }

      const admin = result[0];

      try {
        const isMatch = await bcrypt.compare(password, admin.password);
        if (!isMatch) {
          return res.status(401).json({
            message: "Invalid Email or Password",
          });
        }

        saveActivity(admin.email, "LOGIN", "Admin logged in");

        return res.json({
          admin: {
            id: admin.id,
            full_name: admin.full_name,
            email: admin.email,
          },
        });
      } catch (compareError) {
        return res.status(500).json({ message: compareError.message });
      }
    },
  );
});

// ADMIN LOGOUT API
app.post("/api/admin/logout", (req, res) => {
  const email = (req.body.email ?? "").trim().toLowerCase();

  if (!email) {
    return res.status(400).json({
      message: "Admin email is required",
    });
  }

  saveActivity(email, "LOGOUT", "Admin logged out");

  return res.json({
    message: "Logout Successful",
  });
});

// GET ACTIVITY HISTORY
app.get("/api/history", (req, res) => {
  const sql = `
    SELECT *
    FROM histroy
    ORDER BY created_date DESC
  `;

  db.query(sql, (err, result) => {
    if (err) {
      console.error("History Fetch Error:", err.message);
      return res.status(500).json({ message: err.message });
    }

    return res.json(result);
  });
});
// GET ALL EMPLOYEES
app.get("/api/employees", (req, res) => {
  const sql = "SELECT * FROM employee";

  db.query(sql, (err, result) => {
    if (err) {
      return res.status(500).json({ message: err.message });
    }
    return res.json(result);
  });
});

// SEARCH EMPLOYEES
app.get("/api/employees/search", (req, res) => {
  const search = (req.query.search || "").trim();
  const value = `%${search}%`;

  const sql = `
    SELECT * FROM employee
    WHERE full_name LIKE ?
    OR mobile LIKE ?
    OR department LIKE ?
    OR city LIKE ?
    OR gender LIKE ?
  `;

  db.query(sql, [value, value, value, value, value], (err, result) => {
    if (err) {
      return res.status(500).json({ message: err.message });
    }

    if (search !== "") {
      saveActivity(null, "SEARCH", `Admin searched for: ${search}`);
    }

    return res.json(result);
  });
});

// ADD EMPLOYEE
app.post("/api/employee", (req, res) => {
  const employeeStatus = req.body.status || "Active";
  const {
    full_name,
    admin_email,
    phone,
    department,
    salary,
    city,
    date_of_birth,
    gender,
    address,
    role,
    // status,
    joining_date,
  } = req.body;

  const sql = `
    INSERT INTO employee
    (full_name, admin_email, mobile, department, salary, city,
    date_of_birth, gender, address, role,  status, joining_date)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [
      full_name,
      admin_email,
      phone,
      department,
      salary,
      city,
      date_of_birth,
      gender,
      address,
      role,
      employeeStatus,
      joining_date,
    ],
    (err, result) => {
      if (err) {
        return res.status(500).json({ message: err.message });
      }

      saveActivity(null, "ADD", `${full_name} employee added`, {
        id: result.insertId,
        full_name,
        admin_email,
        mobile: phone,
        department,
        salary,
        status: employeeStatus,
      });

      return res.status(201).json({
        message: "Employee Added Successfully",
        id: result.insertId,
      });
    },
  );
});

// UPDATE EMPLOYEE
app.put("/api/employees/:id", (req, res) => {
  const id = req.params.id;
  const { full_name, admin_email, department, salary, status, mobile } =
    req.body;

  const sql = `
    UPDATE employee
    SET full_name = ?,
        admin_email = ?,
        department = ?,
        salary = ?,
        status = ?,
        mobile = ?
    WHERE id = ?
  `;

  db.query(
    sql,
    [full_name, admin_email, department, salary, status, mobile, id],
    (err, result) => {
      if (err) {
        return res.status(500).json({ message: err.message });
      }

      if (result.affectedRows === 0) {
        return res.status(404).json({ message: "Employee not found" });
      }

      saveActivity(null, "UPDATE", `${full_name} employee updated`, {
        id,
        full_name,
        admin_email,
        mobile,
        department,
        salary,
        status,
      });

      return res.json({ message: "Employee Updated Successfully" });
    },
  );
});

// DELETE EMPLOYEE
app.delete("/api/employees/:id", (req, res) => {
  const id = req.params.id;

  db.query("SELECT * FROM employee WHERE id = ?", [id], (err, result) => {
    if (err) {
      return res.status(500).json({ message: err.message });
    }

    if (result.length === 0) {
      return res.status(404).json({ message: "Employee not found" });
    }

    const employee = result[0];

    db.query("DELETE FROM employee WHERE id = ?", [id], (deleteErr) => {
      if (deleteErr) {
        return res.status(500).json({ message: deleteErr.message });
      }

      saveActivity(
        null,
        "DELETE",
        `${employee.full_name} employee deleted`,
        employee,
      );

      return res.json({ message: "Employee Deleted Successfully" });
    });
  });
});

// JSON 404 FALLBACK (prevents HTML "<!DOCTYPE" parse errors)
app.use((req, res) => {
  return res.status(404).json({
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
});

// GLOBAL ERROR HANDLER
app.use((err, req, res, next) => {
  console.error("Server Error:", err);
  return res.status(err.status || 500).json({
    message: err.message || "Internal Server Error",
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
