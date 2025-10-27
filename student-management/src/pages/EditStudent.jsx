import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

function EditStudent() {
  const navigate = useNavigate();
  const location = useLocation();
  const studentData = location.state?.student;

  // ✅ Redirect if no student data (e.g., direct access)
  if (!studentData) {
    navigate("/students");
  }

  const [formData, setFormData] = useState({
    student_name: studentData.student_name,
    student_class: studentData.student_class,
    stparent_name: studentData.stparent_name,
    parent_number: studentData.parent_number,
    stplace: studentData.stplace,
    stemail: studentData.stemail,
  });

  // ✅ Handle input change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // ✅ Update student (PUT)
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch(
        `http://localhost:8080/api/students/update/${studentData.student_id}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        }
      );

      if (res.ok) {
        alert("✅ Student updated successfully!");
        navigate("/students"); // go back to student list
      } else {
        alert("❌ Failed to update student!");
      }
    } catch (err) {
      console.error("Error updating student:", err);
      alert("⚠️ Error occurred while updating!");
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>✏️ Edit Student</h2>

      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          type="text"
          name="student_name"
          placeholder="Student Name"
          value={formData.student_name}
          onChange={handleChange}
          required
          style={styles.input}
        />
        <input
          type="text"
          name="student_class"
          placeholder="Class"
          value={formData.student_class}
          onChange={handleChange}
          required
          style={styles.input}
        />
        <input
          type="text"
          name="stparent_name"
          placeholder="Parent Name"
          value={formData.stparent_name}
          onChange={handleChange}
          required
          style={styles.input}
        />
        <input
          type="text"
          name="parent_number"
          placeholder="Parent Number"
          value={formData.parent_number}
          onChange={handleChange}
          required
          style={styles.input}
        />
        <input
          type="text"
          name="stplace"
          placeholder="Place"
          value={formData.stplace}
          onChange={handleChange}
          required
          style={styles.input}
        />
        <input
          type="email"
          name="stemail"
          placeholder="Email"
          value={formData.stemail}
          onChange={handleChange}
          required
          style={styles.input}
        />

        <div style={styles.buttonRow}>
          <button type="submit" style={styles.saveBtn}>
            💾 Save Changes
          </button>
          <button
            type="button"
            style={styles.cancelBtn}
            onClick={() => navigate("/students")}
          >
            ❌ Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default EditStudent;

// ✅ Styles
const styles = {
  container: {
    maxWidth: "600px",
    margin: "40px auto",
    padding: "30px",
    background: "#f8f9fa",
    borderRadius: "10px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
  },
  heading: {
    textAlign: "center",
    color: "#2c3e50",
    marginBottom: "25px",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  input: {
    padding: "10px 12px",
    fontSize: "16px",
    border: "1px solid #ccc",
    borderRadius: "6px",
  },
  buttonRow: {
    marginTop: "20px",
    display: "flex",
    justifyContent: "space-between",
  },
  saveBtn: {
    backgroundColor: "#27ae60",
    color: "white",
    border: "none",
    padding: "10px 20px",
    borderRadius: "6px",
    cursor: "pointer",
  },
  cancelBtn: {
    backgroundColor: "#e74c3c",
    color: "white",
    border: "none",
    padding: "10px 20px",
    borderRadius: "6px",
    cursor: "pointer",
  },
};
