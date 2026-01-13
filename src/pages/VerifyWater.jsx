import { useState } from "react";
import { Link } from "react-router-dom";

function VerifyWater() {
  const [serial, setSerial] = useState("");
  const [waterData, setWaterData] = useState(null);

  const mockDatabase = {
    "WAT123": {
      brand: "PureDrop Water",
      source: "Borehole",
      productionDate: "2025-01-01",
      expiryDate: "2025-06-01",
      status: "Safe",
    },
    "WAT999": {
      brand: "ClearLife Water",
      source: "Spring",
      productionDate: "2024-12-10",
      expiryDate: "2025-05-10",
      status: "Flagged",
    },
  };

  const handleVerify = () => {
    setWaterData(mockDatabase[serial] || null);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Verify Water</h1>

      <input
        type="text"
        placeholder="Enter water serial number"
        value={serial}
        onChange={(e) => setSerial(e.target.value)}
      />

      <br /><br />

      <button onClick={handleVerify}>Verify</button>

      <br /><br />

      {waterData ? (
        <div>
          <p><strong>Brand:</strong> {waterData.brand}</p>
          <p><strong>Source:</strong> {waterData.source}</p>
          <p><strong>Status:</strong> {waterData.status}</p>

          <Link to="/report">Report this water</Link>
        </div>
      ) : (
        serial && <p>No water found for this serial number.</p>
      )}
    </div>
  );
}

export default VerifyWater;
