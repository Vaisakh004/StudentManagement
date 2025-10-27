import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import LoginPage from "./components/LoginPage";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import Student from "./pages/Student";
import Course from "./pages/Course";
import AddStudent from "./pages/AddStudent";
import AddCourse from "./pages/AddCourse";
import "./App.css";
import EditStudent from "./pages/EditStudent";
import EditCourse from "./pages/EditCourse";

function App() {
  // ✅ Load login status from localStorage
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem("isAuthenticated") === "true";
  });

  const [darkMode, setDarkMode] = useState(() => localStorage.getItem("darkMode") === "true");

  useEffect(() => {
    localStorage.setItem("darkMode", darkMode);
    document.body.className = darkMode ? "dark-mode" : "";
  }, [darkMode]);

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem("isAuthenticated"); // ✅ clear login status
  };

  const handleLogin = () => {
    setIsAuthenticated(true);
    localStorage.setItem("isAuthenticated", "true"); // ✅ persist login
  };

  return (
    <Router>
      <Routes>
        {/* Login Route */}
        <Route
          path="/"
          element={
            isAuthenticated ? (
              <Navigate to="/dashboard" />
            ) : (
              <LoginPage onLogin={handleLogin} />
            )
          }
        />

        {/* Protected Routes */}
        <Route
          path="/*"
          element={
            isAuthenticated ? (
              <MainLayout
                onLogout={handleLogout}
                darkMode={darkMode}
                setDarkMode={setDarkMode}
              />
            ) : (
              <Navigate to="/" />
            )
          }
        />
      </Routes>
    </Router>
  );
}

function MainLayout({ onLogout, darkMode, setDarkMode }) {
  return (
    <div className={`main-layout ${darkMode ? "dark" : ""}`}>
      <Sidebar onLogout={onLogout} darkMode={darkMode} setDarkMode={setDarkMode} />

      <div className="main-content">
        <header className="header">
          <h1 className="title">Student Management</h1>
          <div className="header-actions">
            <button
              className="dark-mode-toggle"
              onClick={() => setDarkMode(!darkMode)}
            >
              {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
            </button>
            <button className="logout-btn" onClick={onLogout}>
              Logout
            </button>
          </div>
        </header>

        <div className="content">
          <Routes>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/student" element={<Student />} />
            <Route path="/course" element={<Course />} />
            <Route path="/addstudent" element={<AddStudent />} />
            <Route path="/addcourse" element={<AddCourse />} />
          <Route path="/editstudent/:id" element={<EditStudent />} />
          <Route path="/editcourse/:id" element={<EditCourse />} />
            <Route path="*" element={<Navigate to="/dashboard" />} />
          </Routes>
        </div>
      </div>
    </div>
  );
}

export default App;
