import { useEffect, useState } from "react";
import "./Navbar.css";

const Navbar = ({ onSearch }) => {
  const [search, setSearch] = useState("");
  const [employees, setEmployees] = useState([]);
  const [suggestions, setSuggestions] = useState([]);
  const [selectedEmployee, setSelectedEmployee] = useState(null);

  // Employees fetch karna
  useEffect(() => {
    fetch("https://employee-management-system-is7u.onrender.com/api/employees")
      .then((res) => res.json())
      .then((data) => setEmployees(data))
      .catch((err) => console.log(err));
  }, []);

  // Search input change karna
  const handleChange = (e) => {
    const value = e.target.value;

    setSearch(value);
    setSelectedEmployee(null);

    if (value.trim() === "") {
      setSuggestions([]);
      onSearch("");
      return;
    }

    const filtered = employees.filter((emp) =>
      (emp.full_name || "").toLowerCase().startsWith(value.toLowerCase()),
    );

    setSuggestions(filtered);
  };

  // Suggestion select karna
  // const handleSelect = (employee) => {
  //   setSearch(employee.name);
  //   setSuggestions([]);
  //   setSelectedEmployee(employee);
  //   onSearch(employee.name);
  // };
  // const handleSelect = (employee) => {
  //   setSearch(employee.full_name);
  //   setSuggestions([]);
  //   setSelectedEmployee(null);
  // };
  const handleSelect = (employee) => {
    setSearch(employee.full_name);
    setSuggestions([]);
    setSelectedEmployee(employee);
    onSearch(employee.full_name);
  };

  // const handleSearch = () => {
  //   onSearch(search);
  //   setSuggestions([]);
  // };
  // const handleSearch = () => {
  //   const found = employees.find(
  //     (emp) =>
  //       (emp.full_name || "").toLowerCase() === search.trim().toLowerCase(),
  //   );

  //   setSelectedEmployee(found || null);
  //   onSearch(search);
  //   setSuggestions([]);
  // };
  const handleSearch = () => {
    const value = search.trim().toLowerCase();

    const found = employees.find(
      (emp) => (emp.full_name || "").toLowerCase() === value,
    );

    setSelectedEmployee(found || null);
    setSearch(found ? found.full_name : search.trim());
    onSearch(found ? found.full_name : "");
    setSuggestions([]);

    if (!found && value !== "") {
      alert("Employee not found!");
    }
  };

  return (
    <>
      <header className="navbar">
        <div className="search-box">
          <input
            type="text"
            placeholder="Search employee..."
            value={search}
            onChange={handleChange}
          />

          <button onClick={handleSearch}>Search</button>

          {suggestions.length > 0 && (
            <div className="suggestions">
              {suggestions.map((employee) => (
                <div
                  key={employee.id}
                  className="suggestion-item"
                  onClick={() => handleSelect(employee)}
                >
                  {employee.full_name}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="navbar-right"></div>
      </header>
      {selectedEmployee && (
        <div className="search-employee-card">
          <h3>{selectedEmployee.full_name}</h3>
          <p>Email: {selectedEmployee.admin_email}</p>
          <p>Department: {selectedEmployee.department}</p>
          <p>Salary: ₹{selectedEmployee.salary}</p>
          <p>Status: {selectedEmployee.status}</p>
          <p>Mobile: {selectedEmployee.mobile}</p>
        </div>
      )}
    </>
  );
};

export default Navbar;
