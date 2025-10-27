import { Link, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import img1 from"../../src/assets/stu2.png"
import student from"../../src/assets/graduated.png"
import learn from"../../src/assets/learning.png"
import dash from"../../src/assets/home.png"


function Sidebar({ onLogout, darkMode, setDarkMode }) {
  const location = useLocation();
  const [activePath, setActivePath] = useState(location.pathname);

  useEffect(() => {
    setActivePath(location.pathname);
  }, [location]);

  return (
    <div className={`sidebar ${darkMode ? "dark" : ""}`}>
      <div className="sidebar-header" style={{display:
        "none"
      }}>
        <img
          src="/logo.png"
          alt="Logo"
          className="sidebar-logo"
        />
        <h2>Student Management</h2>
      </div>

      <nav className="sidebar-nav">
        {/* <div className="sidebar-header" >
        <img
          src={img1}
          alt="Logo"
          className="sidebar-logo"
          width={30}
          height={30}
        />
        
      </div> */}
        <Link
          to="/dashboard"
          className={activePath === "/dashboard" ? "active" : ""}
        >
          📊 Dashboard
        </Link>

        <Link
          to="/student"
          className={activePath === "/student" ? "active" : ""}
        >
          🎓 Students
        </Link>

        <Link
          to="/course"
          className={activePath === "/course" ? "active" : ""}
        >
          📚 Courses
        </Link>
      </nav>

      {/* <div className="sidebar-footer">
        <button
          className="dark-toggle"
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
        </button>
        <button className="logout-btn" onClick={onLogout}>
          🚪 Logout
        </button>
      </div> */}
    </div>
  );
}

export default Sidebar;
