import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AddCourse() {
  const [form, setForm] = useState({
    courseName: "",
    courseCode: "",
    instructor: "",
    duration: "",
    description: "",
  });

  const navigate = useNavigate();

  // ✅ Submit new course
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:8080/api/courses/insert", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        alert("✅ Course added successfully!");
        navigate("/courses"); // Redirect to course list
      } else {
        alert("❌ Failed to add course");
      }
    } catch (err) {
      console.error("Error adding course:", err);
    }
  };

  return (
    <div className="content">
      <h1 style={styles.heading}>Add New Course</h1>

      <form onSubmit={handleSubmit} style={styles.form}>
        {/* First Row */}
        <div style={styles.row}>
          <div style={styles.field}>
            <label style={styles.label}>Course Name</label>
            <input
              type="text"
              value={form.courseName}
              onChange={(e) => setForm({ ...form, courseName: e.target.value })}
              style={styles.input}
              required
            />
          </div>

          <div style={styles.field}>
            <label style={styles.label}>Course Code</label>
            <input
              type="text"
              value={form.courseCode}
              onChange={(e) => setForm({ ...form, courseCode: e.target.value })}
              style={styles.input}
              required
            />
          </div>
        </div>

        {/* Second Row */}
        <div style={styles.row}>
          <div style={styles.field}>
            <label style={styles.label}>Instructor</label>
            <input
              type="text"
              value={form.instructor}
              onChange={(e) => setForm({ ...form, instructor: e.target.value })}
              style={styles.input}
              required
            />
          </div>

          <div style={styles.field}>
            <label style={styles.label}>Duration (in weeks)</label>
            <input
              type="number"
              value={form.duration}
              onChange={(e) => setForm({ ...form, duration: e.target.value })}
              style={styles.input}
              required
            />
          </div>
        </div>

        {/* Description (Full width) */}
        <div style={styles.field}>
          <label style={styles.label}>Description</label>
          <textarea
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            style={styles.textarea}
            required
          />
        </div>

        {/* Buttons */}
        <div style={{ textAlign: "center", marginTop: "20px" }}>
          <button type="submit" style={styles.button}>
            Save Course
          </button>
          <button
            type="button"
            onClick={() => navigate("/courses")}
            style={{ ...styles.button, backgroundColor: "#555", marginLeft: "10px" }}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default AddCourse;

// ✅ Bright and responsive styling
const styles = {
  heading: {
    textAlign: "center",
    color: "#2c3e50",
    marginBottom: "30px",
  },
  form: {
    maxWidth: "800px",
    margin: "0 auto",
    backgroundColor: "white",
    padding: "30px",
    borderRadius: "10px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
  },
  row: {
    display: "flex",
    justifyContent: "space-between",
    gap: "20px",
    marginBottom: "20px",
  },
  field: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
  },
  label: {
    marginBottom: "6px",
    fontWeight: "bold",
    color: "#1a73e8", // 🔵 Bright blue label for visibility
  },
  input: {
    padding: "10px",
    border: "1px solid #ccc",
    borderRadius: "6px",
    fontSize: "14px",
  },
  textarea: {
    width: "100%",
    padding: "10px",
    border: "1px solid #ccc",
    borderRadius: "6px",
    fontSize: "14px",
    height: "80px",
  },
  button: {
    backgroundColor: "#4a90e2",
    color: "white",
    border: "none",
    padding: "10px 20px",
    borderRadius: "6px",
    cursor: "pointer",
  },
};
