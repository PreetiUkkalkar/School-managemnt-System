import { BrowserRouter, Routes, Route } from "react-router-dom";

// Pages
import Login from "./pages/Login";

import Dashboard from "./pages/Dashboard";

// Components
import Navbar from "./components/Navbar";
import Profile from "./pages/Profile";
import StudentDashboard from "./pages/StudentDashboard";


function App() {
  return (
    <BrowserRouter>
      
      {/* Navbar */}
      <Navbar />

      {/* Routes */}
      <Routes>
        {/* Default Route */}
        <Route path="/" element={<Login />} />

        {/* Auth Pages */}
        <Route path="/login" element={<Login />} />
        
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/profile" element={<Profile />} />

        <Route path="/studentdashboard" element={<StudentDashboard />} />
      </Routes>

      {/* Footer */}
      

    </BrowserRouter>
  );
}

export default App;