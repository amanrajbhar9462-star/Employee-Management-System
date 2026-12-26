import { Building2 } from "lucide-react";
import { useEffect, useState } from "react";
import "./Dptable.css";

const DepartmentWise = ({ onDepartmentClick }) => {
  const [employees, setEmployees] = useState([]);

  const departments = ["IT", "HR", "Finance", "Marketing", "Sales"];

  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        const response = await fetch(
          "https://employee-management-system-is7u.onrender.com/api/employees",
        );

        const data = await response.json();
        setEmployees(data);
      } catch (error) {
        console.log("Error:", error);
      }
    };

    fetchEmployees();
  }, []);

  return (
    <div className="department-section">
      <h2>Department Wise Employees</h2>

      <div className="department-list">
        {departments.map((department, index) => {
          const count = employees.filter(
            (employee) => employee.department === department,
          ).length;

          return (
            <div
              className="department-card"
              key={index}
              onClick={() => onDepartmentClick(department)}
            >
              <Building2 size={25} />

              <div>
                <h3>{department}</h3>
                <p>{count} Employees</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default DepartmentWise;
