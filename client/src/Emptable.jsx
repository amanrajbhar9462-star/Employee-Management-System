import { Pencil, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import "./Emptable.css";

const EmployeeTable = ({ search, department, status = "all" }) => {
  const [editEmployee, setEditEmployee] = useState(null);
  const [employees, setEmployees] = useState([]);
  const [selectedEmployee, setSelectedEmployee] = useState(null);

  const [formData, setFormData] = useState({
    full_name: "",
    admin_email: "",
    mobile: "",
    department: "",
    salary: "",
    status: "",
  });

  // Employees fetch karna
  const fetchEmployees = async () => {
    try {
      const url = search.trim()
        ? `https://employee-management-system-is7u.onrender.com/api/employees/search?search=${encodeURIComponent(search)}`
        : "https://employee-management-system-is7u.onrender.com/api/employees";

      const response = await fetch(url);
      const data = await response.json();

      if (!response.ok) {
        throw new Error("Failed to fetch employees");
      }

      const filteredEmployees = department
        ? data.filter((emp) => emp.department === department)
        : data;

      setEmployees(filteredEmployees);
    } catch (error) {
      console.log("Fetch Error:", error);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, [search, department]);

  const activeEmployees = employees.filter((emp) => emp.status === "Active");

  const inactiveEmployees = employees.filter(
    (emp) => emp.status === "Inactive",
  );

  const handleEmployeeClick = (employee) => {
    setSelectedEmployee(selectedEmployee?.id === employee.id ? null : employee);
  };

  const handleEdit = (employee) => {
    setEditEmployee(employee.id);

    setFormData({
      full_name: employee.full_name || "",
      admin_email: employee.admin_email || "",
      mobile: employee.mobile || "",
      status: employee.status || "",
      department: employee.department || "",
      salary: employee.salary || "",
    });
  };

  // Input  change kara
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Update employee krna
  const handleUpdate = async () => {
    try {
      const response = await fetch(
        `https://employee-management-system-is7u.onrender.com/api/employees/${editEmployee}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        },
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Update failed");
      }

      alert("Employee updated successfully!");

      setEditEmployee(null);
      setSelectedEmployee(null);

      fetchEmployees();
    } catch (error) {
      alert(error.message);
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this employee?",
    );

    if (!confirmDelete) return;
    //DELETE Request
    try {
      const response = await fetch(
        `https://employee-management-system-is7u.onrender.com/api/employees/${id}`,
        {
          method: "DELETE",
        },
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Delete failed");
      }

      alert("Employee deleted successfully!");

      setSelectedEmployee(null);
      fetchEmployees();
    } catch (error) {
      alert(error.message);
    }
  };

  const renderEmployeeTable = (employeeList) => (
    <table>
      <thead>
        <tr>
          <th>EMS-ID</th>
          <th>Employee Name</th>
        </tr>
      </thead>

      <tbody>
        {employeeList.map((employee) => (
          <tr key={employee.id}>
            <td>
              <span
                className="employee-id"
                onClick={() => handleEmployeeClick(employee)}
              >
                EMS-{employee.id}
              </span>
            </td>

            <td>
              <span
                className="employee-name"
                onClick={() => handleEmployeeClick(employee)}
              >
                {employee.full_name}
              </span>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );

  return (
    <div className="employee-section">
      {/* <div className="employee-status-box"> */}
      <div
        className={`employee-status-box ${
          status !== "All" ? "single-status" : ""
        }`}
      >
        <div className="status-column">
          {/* <h2>Active Employees</h2> */}
          {status !== "Inactive" && <h2>Active Employees</h2>}

          {/* {renderEmployeeTable(activeEmployees)} */}
          {status !== "Inactive" && renderEmployeeTable(activeEmployees)}

          {activeEmployees.length === 0 && <p>No active employees.</p>}
        </div>

        <div className="status-column">
          {/* <h2>Inactive Employees</h2> */}
          {status !== "Active" && <h2>Inactive Employees</h2>}

          {/* {renderEmployeeTable(inactiveEmployees)} */}
          {status !== "Active" && renderEmployeeTable(inactiveEmployees)}

          {inactiveEmployees.length === 0 && <p>No inactive employees.</p>}
        </div>
      </div>

      {selectedEmployee && (
        <div className="employee-details">
          <h3>Employee Details</h3>

          <p>
            <strong>Name:</strong> {selectedEmployee.full_name}
          </p>

          <p>
            <strong>Email:</strong> {selectedEmployee.admin_email}
          </p>

          <p>
            <strong>Department:</strong> {selectedEmployee.department}
          </p>

          <p>
            <strong>Salary:</strong> ₹{selectedEmployee.salary}
          </p>

          <p>
            <strong>Status:</strong> {selectedEmployee.status}
          </p>

          <p>
            <strong>Mobile:</strong> {selectedEmployee.mobile}
          </p>

          <button
            className="edit-btn"
            onClick={() => handleEdit(selectedEmployee)}
          >
            <Pencil size={18} />
          </button>

          <button
            className="delete-btn"
            onClick={() => handleDelete(selectedEmployee.id)}
          >
            <Trash2 size={18} />
          </button>
        </div>
      )}

      {editEmployee !== null && (
        <div className="edit-form">
          <h3>Edit Employee</h3>

          <input
            name="full_name"
            placeholder="Name"
            value={formData.full_name}
            onChange={handleChange}
          />

          <input
            name="admin_email"
            placeholder="Email"
            value={formData.admin_email}
            onChange={handleChange}
          />

          <input
            name="status"
            placeholder="Status"
            value={formData.status}
            onChange={handleChange}
          />

          <input
            name="mobile"
            placeholder="Mobile number"
            value={formData.mobile}
            onChange={handleChange}
          />

          <input
            name="department"
            placeholder="Department"
            value={formData.department}
            onChange={handleChange}
          />

          <input
            name="salary"
            type="number"
            placeholder="Salary"
            value={formData.salary}
            onChange={handleChange}
          />

          <button onClick={handleUpdate}>Save Changes</button>

          <button onClick={() => setEditEmployee(null)}>Cancel</button>
        </div>
      )}

      {employees.length === 0 && <p>No employees found.</p>}
    </div>
  );
};

export default EmployeeTable;
