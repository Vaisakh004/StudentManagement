import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";

function EditCourse() {
  const navigate = useNavigate();
  const location = useLocation();
  const courseData = location.state?.courses;

  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") || "light";
    document.body.className = savedTheme === "dark" ? "dark-mode" : "";
    setTheme(savedTheme);
  }, []);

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

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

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
        alert(" Course updated successfully!");
        navigate("/course");
      } else {
        alert(" Failed to update course!");
      }
    } catch (err) {
      console.error("Error updating course:", err);
      alert(" Error occurred while updating!");
    }
  };

  return (
    <div
      style={{
        ...styles.container,
        backgroundColor: theme === "dark" ? "#1e1e1e" : "#f8f9fa",
        color: theme === "dark" ? "#eaeaea" : "#2c3e50",
        boxShadow:
          theme === "dark"
            ? "0 2px 12px rgba(255,255,255,0.05)"
            : "0 2px 10px rgba(0,0,0,0.1)",
      }}
    >
      <h2  style={{
    ...styles.heading,
    color: theme === "dark" ? "#f5f5f5" : "#2c3e50",
  }}>✏️ Edit Course</h2>

      <form onSubmit={handleSubmit} style={styles.form}>
        {[
          { name: "courseName", placeholder: "Course Name" },
          { name: "courseCode", placeholder: "Course Code" },
          { name: "instructor", placeholder: "Instructor" },
          { name: "duration", placeholder: "Duration" },
        ].map((field, index) => (
          <input
            key={index}
            type="text"
            name={field.name}
            placeholder={field.placeholder}
            value={formData[field.name]}
            onChange={handleChange}
            required
            style={{
              ...styles.input,
              backgroundColor: theme === "dark" ? "#2c2c2c" : "white",
              color: theme === "dark" ? "#f0f0f0" : "#000",
              border: theme === "dark" ? "1px solid #555" : "1px solid #ccc",
            }}
          />
        ))}

        <textarea
          name="description"
          placeholder="Course Description"
          value={formData.description}
          onChange={handleChange}
          required
          rows="4"
          style={{
            ...styles.textarea,
            backgroundColor: theme === "dark" ? "#2c2c2c" : "white",
            color: theme === "dark" ? "#f0f0f0" : "#000",
            border: theme === "dark" ? "1px solid #555" : "1px solid #ccc",
          }}
        ></textarea>

        <div style={styles.buttonRow}>
          <button type="submit" style={styles.saveBtn}>
            Save Changes
          </button>
          <button
            type="button"
            style={styles.cancelBtn}
            onClick={() => navigate("/course")}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default EditCourse;

const styles = {
  container: {
    maxWidth: "600px",
    margin: "40px auto",
    padding: "30px",
    borderRadius: "10px",
    transition: "all 0.3s ease",
  },
  heading: {
    textAlign: "center",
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
    borderRadius: "6px",
    outline: "none",
    transition: "all 0.3s ease",
  },
  textarea: {
    padding: "10px 12px",
    fontSize: "16px",
    borderRadius: "6px",
    outline: "none",
    resize: "none",
    transition: "all 0.3s ease",
    lineHeight: "1.5",
  },
  buttonRow: {
    marginTop: "20px",
    display: "flex",
    justifyContent: "end",
    gap: "10px",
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
