import "../../src/Dashboard.css"

function Dashboard() {
  return (
    <div className="dashboard-page">
      <h2 className="dashboard-title">Welcome to the Dashboard</h2>
      <p className="dashboard-subtitle">
        This is the main overview page for Student Management.
      </p>

      <div className="card-container">
        {/* Student Card */}
        <div className="dashboard-card">
          <h3>Students</h3>
          <p>Total Students: 120</p>
          <button>View Students</button>
        </div>

        {/* Course Card */}
        <div className="dashboard-card">
          <h3>Courses</h3>
          <p>Total Courses: 10</p>
          <button>View Courses</button>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
