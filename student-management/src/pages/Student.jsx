import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import plus from "../../src/assets/add2.png";
import edit1 from "../../src/assets/pencil.png";
import delete1 from "../../src/assets/bin.png";
import "../../src/Student.css"; 

function Student() {
  const [students, setStudents] = useState([]);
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
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this student?")) {
      try {
        await fetch(`http://localhost:8080/api/students/delete/${id}`, {
          method: "DELETE",
        });
        fetchStudents();
      } catch (err) {
        console.error("Error deleting student:", err);
      }
    }
  };

  const handleEdit = (student) => {
    navigate(`/editstudent/${student.student_id}`, { state: { student } });
  };

  return (
    <div className="content">
      <div style={{ textAlign: "right", marginBottom: "20px" }}>
        <button onClick={() => navigate("/addstudent")} className="add-btn">
          <img src={plus} alt="" width={20} height={20} />
          Add Student
        </button>
      </div>

      <h2>Student List</h2>

      <div style={{ overflowX: "auto" }}>
        <table className="student-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Class</th>
              <th>Parent</th>
              <th>Phone</th>
              <th>Place</th>
              <th>Email</th>
              <th style={{ textAlign: "center" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.length > 0 ? (
              students.map((s, index) => (
                <tr key={s.student_id}>
                  <td>{index + 1}</td>
                  <td>{s.student_name}</td>
                  <td>{s.student_class}</td>
                  <td>{s.stparent_name}</td>
                  <td>{s.parent_number}</td>
                  <td>{s.stplace}</td>
                  <td>{s.stemail}</td>
                  <td style={{ textAlign: "center" }}>
                    <button
                      onClick={() => handleEdit(s)}
                      className="action-btn"
                      style={{ backgroundColor: "#27ae60" }}
                    >
                      <img src={edit1} alt="Edit" width={20} height={20} />
                    </button>
                    <button
                      onClick={() => handleDelete(s.student_id)}
                      className="action-btn"
                      style={{ backgroundColor: "#e74c3c" }}
                    >
                      <img src={delete1} alt="Delete" width={20} height={20} />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="8" style={{ textAlign: "center" }}>
                  No students found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Student;
