import { useNavigate } from "react-router-dom";
import "../../src/Dashboard.css"
import { useEffect, useState } from "react";

function Dashboard() {
   const [students, setStudents] = useState([]);
    const [courses, setCourses] = useState([]);
  const navigate = useNavigate();
    const fetchStudents = async () => {
      try {
        const res = await fetch("http://localhost:8080/api/students/all");
        const data = await res.json();
        setStudents(data);
      } catch (err) {
        console.error("Error fetching students:", err);
      }
    };
  
    useEffect(() => {
      fetchStudents();
      fetchCourses();
    }, []);
  
    const fetchCourses = async () => {
    try {
      const res = await fetch("http://localhost:8080/api/courses/all");
      const data = await res.json();
      setCourses(data);
    } catch (err) {
      console.error("Error fetching courses:", err);
    }
  };
  return (
    <div className="dashboard-page">
      <h2 className="dashboard-title">Welcome to the Dashboard</h2>
      <p className="dashboard-subtitle">
        This is the main overview page for Student Management.
      </p>

      <div className="card-container">
     
        <div className="dashboard-card">
          <h3>Students</h3>
          <p>Total Students: {students.length}</p>
          <button onClick={() => navigate("/student")}>View Students</button>
        </div>

     
        <div className="dashboard-card">
          <h3>Courses</h3>
          <p>Total Courses: {courses.length}</p>
          <button  onClick={() => navigate("/course")}>View Courses</button>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
