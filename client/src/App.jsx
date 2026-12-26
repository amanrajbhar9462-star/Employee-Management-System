import { useEffect, useState } from "react";
import Addempl from "./Addempl";
import "./App.css";
import Dashboard from "./Dashboard";
import Dptable from "./Dptable";
import Emptable from "./Emptable";
import History from "./History";
import Login from "./Login";
import Navbar from "./Navbar";
import Register from "./Register";
import Sidebar from "./Sidebar";
function App() {
  const [activePage, setActivePage] = useState(
    () => sessionStorage.getItem("activePage") || "Dashboard",
  );
  const [search, setSearch] = useState("");
  const [selectedDepartment, setSelectedDepartment] = useState("");

  const [adminExists, setAdminExists] = useState(null);

  const [admin, setAdmin] = useState(() => {
    try {
      return JSON.parse(sessionStorage.getItem("admin"));
    } catch {
      return null;
    }
  });

  const [isLoggedIn, setIsLoggedIn] = useState(
    () => !!sessionStorage.getItem("admin"),
  );
  useEffect(() => {
    const checkAdmin = async () => {
      try {
        const response = await fetch(
          "https://employee-management-system-is7u.onrender.com/api/admin/status",
        );
        const data = await response.json();
        if (!response.ok) {
          throw new Error(data.message);
        }
        setAdminExists(data.adminExists);
      } catch (error) {
        console.log("Admin Check Error:", error);
      }
    };

    checkAdmin();
  }, []);
  useEffect(() => {
    if (isLoggedIn) {
      sessionStorage.setItem("activePage", activePage);
    }
  }, [activePage, isLoggedIn]);
  const handleDepartmentClick = (department) => {
    setSelectedDepartment(department);
    setSearch("");
    setActivePage("Employees");
  };
  if (adminExists === null) {
    return <p>Loading...</p>;
  }

  if (!adminExists) {
    return <Register onRegister={() => setAdminExists(true)} />;
  }

  if (!isLoggedIn) {
    return (
      <Login
        onLogin={(adminData) => {
          sessionStorage.setItem("admin", JSON.stringify(adminData));
          setAdmin(adminData);
          setIsLoggedIn(true);
        }}
      />
    );
  }

  return (
    <div className="app">
      <Sidebar
        setActivePage={setActivePage}
        onLogout={() => {
          sessionStorage.removeItem("admin");
          sessionStorage.removeItem("activePage");

          setIsLoggedIn(false);
          setAdmin(null);
          setActivePage("Dashboard");
          setSearch("");
          setSelectedDepartment("");
        }}
      />

      <main className="main-content">
        <Navbar onSearch={setSearch} />

        <div className="page-content">
          {activePage === "Dashboard" && (
            <>
              <Dashboard setActivePage={setActivePage} admin={admin} />

              <Dptable onDepartmentClick={handleDepartmentClick} />

              <Emptable search={search} department={selectedDepartment} />
            </>
          )}

          {/* {activePage === "AllEmployees" && (
            <Emptable search="" department="" />
          )} */}
          {activePage === "AllEmployees" && (
            <Emptable search="" department="" status="All" />
          )}
          {/* {activePage === "InactiveEmployees" && (
            <Emptable search="" department="" />
          )} */}
          {activePage === "InactiveEmployees" && (
            <Emptable search="" department="" status="Inactive" />
          )}
          {activePage === "ActiveEmployees" && (
            <Emptable search="" department="" status="Active" />
          )}

          {activePage === "addEmployee" && <Addempl />}

          {activePage === "History" && <History />}

          {activePage === "Departments" && (
            <>
              <Dptable onDepartmentClick={handleDepartmentClick} />

              {selectedDepartment && (
                <Emptable search="" department={selectedDepartment} />
              )}
            </>
          )}

          {activePage === "Employees" && (
            <Emptable search={search} department={selectedDepartment} />
          )}

          {/* {activePage === "ActiveEmployees" && (
            <Emptable search="" department="" />
          )} */}
        </div>
      </main>
    </div>
  );
}

export default App;
