import { useState } from "react";
import "./Addempl.css";
const AddEmployee = () => {
  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    phone: "",
    department: "",
    salary: "",
    city: "",
    date_of_birth: "",
    gender: "",
    address: "",
    role: "",
    status: "",
    joining_date: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      console.log("Form Data:", formData);

      const response = await fetch(
        "https://employee-management-system-is7u.onrender.com/api/employee",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        },
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to add employee");
      }

      alert("Employee added successfully!");

      setFormData({
        full_name: "",
        admin_email: "",
        phone: "",
        department: "",
        salary: "",
        city: "",
        date_of_birth: "",
        gender: "",
        address: "",
        role: "",
        status: "",
        joining_date: "",
      });
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="add-employee">
      <h1>Add New Employee</h1>
      <p>Enter employee details below.</p>

      <form onSubmit={handleSubmit}>
        <label>Full Name</label>
        <input
          type="text"
          name="full_name"
          placeholder="Enter full name"
          value={formData.full_name}
          onChange={handleChange}
          required
        />
        <label>Email Address</label>
        <input
          type="admin_email"
          name="admin_email"
          placeholder="Enter email"
          value={formData.admin_email}
          onChange={handleChange}
          required
        />
        <label>City</label>
        <input
          type="text"
          name="city"
          placeholder="Enter city"
          value={formData.city}
          onChange={handleChange}
        />
        <label>Date of Birth</label>
        <input
          type="date"
          name="date_of_birth"
          value={formData.date_of_birth}
          onChange={handleChange}
        />
        <label>Gender</label>
        <select name="gender" value={formData.gender} onChange={handleChange}>
          <option value="">Select Gender</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Other">Other</option>
        </select>
        <label>Address</label>
        <textarea
          name="address"
          placeholder="Enter full address"
          value={formData.address}
          onChange={handleChange}
        />
        <label>Role</label>
        <select name="role" value={formData.role} onChange={handleChange}>
          <option value="">Select Role</option>
          <option value="Manager">Electrician</option>
          <option value="Developer">Developer</option>
          <option value="HR">Testing</option>
          <option value="Accountant">Accountant</option>
          <option value="Employee">Teacher</option>
        </select>
        <label>Status</label>
        <select name="status" value={formData.status} onChange={handleChange}>
          <option value="">Select Status</option>
          <option value="Active">Married</option>
          <option value="Inactive">Unmarried</option>
        </select>
        <label>Joining Date</label>
        <input
          type="date"
          name="joining_date"
          value={formData.joining_date}
          onChange={handleChange}
        />

        <label>Phone Number</label>
        <input
          type="text"
          name="phone"
          placeholder="Enter phone number"
          value={formData.phone}
          onChange={handleChange}
        />
        <label>Department</label>
        <select
          name="department"
          value={formData.department}
          onChange={handleChange}
          required
        >
          <option value="">Select Department</option>
          <option value="IT">IT</option>
          <option value="HR">HR</option>
          <option value="Finance">Finance</option>
          <option value="Marketing">Marketing</option>
          <option value="Sales">Sales</option>
        </select>
        <label>Salary</label>
        <input
          type="number"
          name="salary"
          placeholder="Enter salary"
          value={formData.salary}
          onChange={handleChange}
          required
        />
        <button type="submit">Add Employee</button>
      </form>
    </div>
  );
};

export default AddEmployee;
