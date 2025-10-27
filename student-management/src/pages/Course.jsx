import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import edit1 from"../../src/assets/pencil.png"
import delete1 from "../../src/assets/bin.png"
import plus from"../../src/assets/add2.png"

function Course() {
  const [courses, setCourses] = useState([]);
  const navigate = useNavigate();

  const fetchCourses = async () => {
    try {
      const res = await fetch("http://localhost:8080/api/courses/all");
      const data = await res.json();
      setCourses(data);
    } catch (err) {
      console.error("Error fetching courses:", err);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this course?")) {
      try {
        await fetch(`http://localhost:8080/api/courses/delete/${id}`, {
          method: "DELETE",
        });
        fetchCourses();
      } catch (err) {
        console.error("Error deleting course:", err);
      }
    }
  };

  const handleEdit = (c) => {
    navigate(`/editcourse/${c.courseid}`, { state: { courses: c } });
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  return (
    <div className="content">
      <div style={{ textAlign: "right", marginBottom: "20px" }}>
        <button onClick={() => navigate("/addcourse")} style={styles.button}>
        <div style={{display:"flex",alignItems:"center",gap:"10px"}}>  <img src={plus} alt="" width={20} height={20}/> Add Course</div>
        </button>
      </div>

      <h2 style={styles.subheading}>Course List</h2>
      <div style={{ overflowX: "auto" }}>
        <table style={styles.table} className="student-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Course Name</th>
              <th>Course Code</th>
              <th>Instructor</th>
              <th>Duration</th>
              <th>Description</th>
              <th style={{ textAlign: "center" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {courses.length > 0 ? (
              courses.map((c,index) => (
                <tr key={c.courseid}>
                  <td>{index+1}</td>
                  <td>{c.courseName}</td>
                  <td>{c.courseCode}</td>
                  <td>{c.instructor}</td>
                  <td>{c.duration}</td>
                  <td>{c.description}</td>
                  <td style={{ textAlign: "center" }}>
                    <button
                      onClick={() => handleEdit(c)}
                      style={{ ...styles.actionBtn, backgroundColor: "#27ae60" }}
                    >
                      <img src={edit1} alt="edit" width={20} height={20} />
                    </button>
                    <button
                      onClick={() => handleDelete(c.courseid)}
                      style={{ ...styles.actionBtn, backgroundColor: "#e74c3c" }}
                    >
                      <img src={delete1} alt="delete" width={20} height={20} />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" style={{ textAlign: "center" }}>
                  No courses found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Course;

const styles = {
  heading: {
    textAlign: "center",
    color: "#2c3e50",
    marginBottom: "30px",
  },
  button: {
    backgroundColor: "#007bff",
    color: "white",
    border: "none",
    padding: "10px 20px",
    borderRadius: "6px",
    cursor: "pointer",
  },
  subheading: {
    textAlign: "center",
    color: "#34495e",
    marginTop: "20px",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    marginTop: "10px",
  },
  actionBtn: {
    border: "none",
    padding: "8px 12px",
    borderRadius: "6px",
    cursor: "pointer",
    margin: "0 5px",
  },
};
