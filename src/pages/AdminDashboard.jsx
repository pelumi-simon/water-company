import { useState } from "react";

function AdminDashboard() {
  const [reports, setReports] = useState([
    {
      id: 1,
      serial: "WAT999",
      issue: "Bad smell",
      description: "Water smells strange after opening",
      date: "2026-01-05 10:30 AM",
      status: "Pending",
    },
    {
      id: 2,
      serial: "WAT123",
      issue: "Broken seal",
      description: "Seal was already open",
      date: "2026-01-05 11:15 AM",
      status: "Pending",
    },
  ]);

  const updateStatus = (id, newStatus) => {
    setReports(
      reports.map((report) =>
        report.id === id ? { ...report, status: newStatus } : report
      )
    );
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Admin Dashboard</h1>
      <p>Total Reports: {reports.length}</p>

      {reports.map((report) => (
        <div
          key={report.id}
          style={{
            border: "1px solid #ccc",
            padding: "10px",
            marginBottom: "10px",
          }}
        >
          <p><strong>Serial:</strong> {report.serial}</p>
          <p><strong>Issue:</strong> {report.issue}</p>
          <p><strong>Description:</strong> {report.description}</p>
          <p><strong>Date:</strong> {report.date}</p>
          <p><strong>Status:</strong> {report.status}</p>

          <button onClick={() => updateStatus(report.id, "Safe")}>
            Mark Safe
          </button>{" "}
          <button onClick={() => updateStatus(report.id, "Flagged")}>
            Flag
          </button>{" "}
          <button onClick={() => updateStatus(report.id, "Recalled")}>
            Recall
          </button>
        </div>
      ))}
    </div>
  );
}

export default AdminDashboard;
