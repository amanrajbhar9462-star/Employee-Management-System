import {
  Building2,
  History,
  LayoutDashboard,
  LogOut,
  UserPlus,
  Users,
} from "lucide-react";

import "./sidebar.css";

const Sidebar = ({ setActivePage, onLogout }) => {
  const handleLogout = () => {
    const confirmLogout = window.confirm("Are you sure you want to logout?");

    if (confirmLogout) {
      onLogout();
    }
  };

  return (
    <aside className="sidebar">
      <div className="logo">
        <Users size={45} />
        <p>Employee Management System</p>
      </div>

      <nav className="sidebar-menu">
        <span onClick={() => setActivePage("Dashboard")}>
          <LayoutDashboard />
          <span className="menu-label">Dashboard</span>
        </span>

        <span onClick={() => setActivePage("Employees")}>
          <Users />
          <span className="menu-label">Employees</span>
        </span>

        <span onClick={() => setActivePage("addEmployee")}>
          <UserPlus />
          <span className="menu-label">Add Employee</span>
        </span>

        <span onClick={() => setActivePage("Departments")}>
          <Building2 />
          <span className="menu-label">Departments</span>
        </span>

        <span onClick={() => setActivePage("History")}>
          <History />
          <span className="menu-label">History</span>
        </span>

        {/* <span onClick={() => setActivePage("Setting")}>
          <Settings />
          <span className="menu-label">Settings</span>
        </span> */}

        <span onClick={handleLogout}>
          <LogOut />
          <span className="menu-label">Logout</span>
        </span>
      </nav>
    </aside>
  );
};

export default Sidebar;
