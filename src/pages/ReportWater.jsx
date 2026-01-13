import { useState } from "react";

function ReportWater() {
  const [serial, setSerial] = useState("");
  const [issue, setIssue] = useState("");
  const [description, setDescription] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    const report = {
      serial,
      issue,
      description,
      date: new Date().toLocaleString(),
    };

    console.log("Report submitted:", report);

    setSubmitted(true);
    setSerial("");
    setIssue("");
    setDescription("");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Report Suspicious Water</h1>

      {submitted && <p style={{ color: "green" }}>Report submitted successfully.</p>}

      <form onSubmit={handleSubmit}>
        <div>
          <label>Water Serial Number</label><br />
          <input
            type="text"
            value={serial}
            onChange={(e) => setSerial(e.target.value)}
            required
          />
        </div>

        <br />

        <div>
          <label>Issue Type</label><br />
          <select
            value={issue}
            onChange={(e) => setIssue(e.target.value)}
            required
          >
            <option value="">Select issue</option>
            <option value="Bad smell">Bad smell</option>
            <option value="Broken seal">Broken seal</option>
            <option value="Wrong label">Wrong label</option>
            <option value="QR code issue">QR code issue</option>
          </select>
        </div>

        <br />

        <div>
          <label>Description</label><br />
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows="4"
            required
          />
        </div>

        <br />

        <button type="submit">Submit Report</button>
      </form>
    </div>
  );
}

export default ReportWater;
