import { useEffect, useState } from "react";
import "./History.css";

const History = () => {
  const [history, setHistory] = useState([]);
  const [selectedHistory, setSelectedHistory] = useState(null);

  useEffect(() => {
    fetch("https://employee-management-system-is7u.onrender.com/api/history")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setHistory(data);
        } else {
          console.log("History API Error:", data);
          setHistory([]);
        }
      })
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="history-container">
      <h2>Activity History</h2>

      <table>
        <thead>
          <tr>
            <th className="desktop-column">Admin Email</th>

            <th>Activity & Name</th>
            <th>Date & Time</th>
          </tr>
        </thead>

        <tbody>
          {history.map((item) => (
            <tr key={item.id}>
              <td className="desktop-column">{item.admin_email}</td>

              <td>
                {/* {item.employee_name && (
                   <button
                  //   className="history-id"
                  //   onClick={() => setSelectedHistory(item)}
                  // >
                  //   {item.employee_name}
                  // </button> */}
                <button
                  className="history-id"
                  onClick={() => setSelectedHistory(item)}
                >
                  {item.employee_name || item.description || item.action}
                </button>
                {/* )} */}
              </td>

              <td>{new Date(item.created_date).toLocaleString("en-IN")}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {selectedHistory && (
        <div className="history-overlay">
          <div className="history-detail-card">
            <button
              className="history-close"
              onClick={() => setSelectedHistory(null)}
            >
              ×
            </button>

            <h3>Activity Details</h3>

            <p>
              <strong>ID:</strong> {selectedHistory.id}
            </p>

            <p>
              <strong>Admin Email:</strong> {selectedHistory.admin_email}
            </p>

            <p>
              <strong>Activity:</strong> {selectedHistory.action}
            </p>

            <p>
              <strong>Description:</strong> {selectedHistory.description}
            </p>

            <p>
              <strong>Employee ID:</strong> {selectedHistory.employee_id}
            </p>

            <p>
              <strong>Employee Name:</strong> {selectedHistory.employee_name}
            </p>

            <p>
              <strong>Employee Email:</strong> {selectedHistory.employee_email}
            </p>

            <p>
              <strong>Mobile:</strong> {selectedHistory.employee_mobile}
            </p>

            <p>
              <strong>Salary:</strong> {selectedHistory.employee_salary}
            </p>

            <p>
              <strong>Date & Time:</strong>{" "}
              {new Date(selectedHistory.created_Date).toLocaleString("en-IN")}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default History;
