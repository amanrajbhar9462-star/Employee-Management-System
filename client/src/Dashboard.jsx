import { Building2, UserCheck, UserMinus, Users } from "lucide-react";
import { useEffect, useState } from "react";
import "./Dashboard.css";
// const Dashboard = ({ setActivePage }) => {
const Dashboard = ({ setActivePage, admin }) => {
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    fetch("https://employee-management-system-is7u.onrender.com/api/employees")
      .then((res) => res.json())
      .then((data) => setEmployees(data))
      .catch((err) => console.log(err));
  }, []);

  const activeEmployees = employees.filter((emp) => emp.status === "Active");

  const inactiveEmployees = employees.filter(
    (emp) => emp.status === "Inactive",
  );

  const departments = ["IT", "HR", "Finance", "Marketing", "Sales"];

  const totalDepartments = departments.length;
  return (
    <div className="dashboard">
      <div className="welcome">
        <h1>Dashboard</h1>
        {/* <p>Welcome back, Rohit ! Here's what's happening today.</p> */}
        <p>
          Welcome back, {admin?.full_name || "Admin"}! Here's what's happening
          today.
        </p>
      </div>

      <div className="stats-container">
        <div
          className="stat-card"
          onClick={() => setActivePage("AllEmployees")}
        >
          <Users size={30} />
          <h3>Total Employees</h3>
          <p>{employees.length}</p>
        </div>

        <div
          className="stat-card"
          onClick={() => setActivePage("ActiveEmployees")}
        >
          <UserCheck size={30} />
          <h3>Active Employees</h3>
          <p>{activeEmployees.length}</p>
        </div>

        <div
          className="stat-card"
          onClick={() => setActivePage("InactiveEmployees")}
        >
          <UserMinus size={30} />
          <h3>Inactive Employees</h3>
          <p>{inactiveEmployees.length}</p>
        </div>
        <div className="stat-card" onClick={() => setActivePage("Departments")}>
          <Building2 size={30} />
          <h3>Total Departments</h3>
          <p>{totalDepartments}</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
