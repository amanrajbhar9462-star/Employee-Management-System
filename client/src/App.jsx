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
  // const [activePage, setActivePage] = useState("Dashboard");
  const [activePage, setActivePage] = useState(
    () => sessionStorage.getItem("activePage") || "Dashboard",
  );
  const [search, setSearch] = useState("");
  const [selectedDepartment, setSelectedDepartment] = useState("");
  // const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [adminExists, setAdminExists] = useState(null);
  // const [admin, setAdmin] = useState(null);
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
  if (adminExists === null) {
    return <p>Loading...</p>;
  }

  if (!adminExists) {
    return <Register onRegister={() => setAdminExists(true)} />;
  }

  if (!isLoggedIn) {
    return (
      <Login
        // onLogin={(adminData) => {
        //   setAdmin(adminData);
        //   setIsLoggedIn(true);
        // }}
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
        // onLogout={() => {
        //   setIsLoggedIn(false);
        //   setAdmin(null);
        //   setActivePage("Dashboard");
        //   setSearch("");
        //   setSelectedDepartment("");
        // }}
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

              <Dptable onDepartmentClick={setSelectedDepartment} />

              <Emptable search={search} department={selectedDepartment} />
            </>
          )}

          {activePage === "AllEmployees" && (
            <Emptable search="" department="" />
          )}

          {activePage === "InactiveEmployees" && (
            <Emptable search="" department="" />
          )}

          {activePage === "addEmployee" && <Addempl />}

          {activePage === "History" && <History />}

          {activePage === "Departments" && (
            <>
              <Dptable onDepartmentClick={setSelectedDepartment} />

              {selectedDepartment && (
                <Emptable search="" department={selectedDepartment} />
              )}
            </>
          )}

          {activePage === "Employees" && (
            <Emptable search={search} department="" />
          )}

          {activePage === "ActiveEmployees" && (
            <Emptable search="" department="" />
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
