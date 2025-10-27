import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

function EditCourse() {
  const navigate = useNavigate();
  const location = useLocation();
  const courseData = location.state?.courses;

  // ✅ Redirect if no course data (e.g., direct access)
  if (!courseData) {
    navigate("/course");
  }

  const [formData, setFormData] = useState({
    courseName: courseData.courseName,
    courseCode: courseData.courseCode,
    instructor: courseData.instructor,
    duration: courseData.duration,
    description: courseData.description,
  });

  // ✅ Handle input change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // ✅ Update course (PUT)
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch(
        `http://localhost:8080/api/courses/update/${courseData.courseid}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        }
      );

      if (res.ok) {
        alert("✅ Course updated successfully!");
        navigate("/course");
      } else {
        alert("❌ Failed to update course!");
      }
    } catch (err) {
      console.error("Error updating course:", err);
      alert("⚠️ Error occurred while updating!");
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>✏️ Edit Course</h2>

      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          type="text"
          name="courseName"
          placeholder="Course Name"
          value={formData.courseName}
          onChange={handleChange}
          required
          style={styles.input}
        />
        <input
          type="text"
          name="courseCode"
          placeholder="Course Code"
          value={formData.courseCode}
          onChange={handleChange}
          required
          style={styles.input}
        />
        <input
          type="text"
          name="instructor"
          placeholder="Instructor"
          value={formData.instructor}
          onChange={handleChange}
          required
          style={styles.input}
        />
        <input
          type="text"
          name="duration"
          placeholder="Duration"
          value={formData.duration}
          onChange={handleChange}
          required
          style={styles.input}
        />
        <textarea
          name="description"
          placeholder="Course Description"
          value={formData.description}
          onChange={handleChange}
          required
          rows="4"
          style={{ ...styles.input, resize: "none" }}
        ></textarea>

        <div style={styles.buttonRow}>
          <button type="submit" style={styles.saveBtn}>
            💾 Save Changes
          </button>
          <button
            type="button"
            style={styles.cancelBtn}
            onClick={() => navigate("/course")}
          >
            ❌ Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default EditCourse;

// ✅ Styles (same as EditStudent)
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
