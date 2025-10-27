import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import plus from"../../src/assets/add2.png"
import edit1 from"../../src/assets/pencil.png"
import delete1 from "../../src/assets/bin.png"

function Student() {
  const [students, setStudents] = useState([]);
  const navigate = useNavigate();

  // ✅ Fetch all students from Spring Boot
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

  // ✅ Delete student
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this student?")) {
      try {
        await fetch(`http://localhost:8080/api/students/delete/${id}`, {
          method: "DELETE",
        });
        fetchStudents(); // refresh list after deletion
      } catch (err) {
        console.error("Error deleting student:", err);
      }
    }
  };

  // ✅ Edit student (navigate to edit form page)
  const handleEdit = (student) => {
    navigate(`/editstudent/${student.student_id}`, { state: { student } });
  };

  return (
    <div className="content">
      <div style={{ textAlign: "right", marginBottom: "20px" }}>
        <button onClick={() => navigate("/addstudent")} style={styles.button}  >
      <div style={{display:"flex",alignItems:"center",gap:"10px"}}>  <img src={plus} alt="" width={20} height={20}/> Add Student</div>
        </button>
      </div>

      <h2 style={styles.subheading}>Student List</h2>

      <div style={{ overflowX: "auto" }}>
        <table style={styles.table} className="student-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Class</th>
              <th>Parent</th>
              <th>Phone</th>
              <th>Place</th>
              <th>Email</th>
              <th style={{textAlign:"center"}}>Actions</th> 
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
                      style={{ ...styles.actionBtn, backgroundColor: "#27ae60" }}
                    >
                   <div style={{display:"flex",alignItems:"center",gap:"10px"}}>   <img src={edit1} alt="" width={20} height={20}/> </div>
                    </button>
                    <button
                      onClick={() => handleDelete(s.student_id)}
                      style={{ ...styles.actionBtn, backgroundColor: "#e74c3c" }}
                    >
                      <div style={{display:"flex",alignItems:"center",gap:"10px"}}>   <img src={delete1} alt="" width={20} height={20}/> </div>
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

// ✅ Styles
const styles = {
  button: {
    backgroundColor: "#4a90e2",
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
    color: "white",
    border: "none",
    padding: "6px 12px",
    borderRadius: "6px",
    cursor: "pointer",
    margin: "0 5px",
  },
};
