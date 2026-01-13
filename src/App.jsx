import { BrowserRouter, Routes, Route } from "react-router-dom";
import VerifyWater from "./pages/VerifyWater";
import ReportWater from "./pages/ReportWater";
import AdminDashboard from "./pages/AdminDashboard";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<VerifyWater />} />
        <Route path="/report" element={<ReportWater />} />
        <Route path="/admin" element={<AdminDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
