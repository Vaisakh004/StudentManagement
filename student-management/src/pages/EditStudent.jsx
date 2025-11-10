import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";

function EditStudent() {
  const navigate = useNavigate();
  const location = useLocation();
  const studentData = location.state?.student;

  const [theme, setTheme] = useState(
    localStorage.getItem("theme") || "light"
  );

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") || "light";
    document.body.className = savedTheme === "dark" ? "dark-mode" : "";
    setTheme(savedTheme);
  }, []);

  if (!studentData) {
    navigate("/student");
  }

  const [formData, setFormData] = useState({
    student_name: studentData.student_name,
    student_class: studentData.student_class,
    stparent_name: studentData.stparent_name,
    parent_number: studentData.parent_number,
    stplace: studentData.stplace,
    stemail: studentData.stemail,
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
        `http://localhost:8080/api/students/update/${studentData.student_id}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        }
      );

      if (res.ok) {
        alert("Student updated successfully!");
        navigate("/student");
      } else {
        alert(" Failed to update student!");
      }
    } catch (err) {
      console.error("Error updating student:", err);
      alert("⚠️ Error occurred while updating!");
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
  }}>✏️ Edit Student</h2>

      <form onSubmit={handleSubmit} style={styles.form}>
        {[
          { name: "student_name", placeholder: "Student Name" },
          { name: "student_class", placeholder: "Class" },
          { name: "stparent_name", placeholder: "Parent Name" },
          { name: "parent_number", placeholder: "Parent Number" },
          { name: "stplace", placeholder: "Place" },
          { name: "stemail", placeholder: "Email", type: "email" },
        ].map((field, index) => (
          <input
            key={index}
            type={field.type || "text"}
            name={field.name}
            placeholder={field.placeholder}
            value={formData[field.name]}
            onChange={handleChange}
            required
            style={{
              ...styles.input,
              backgroundColor:
                theme === "dark" ? "#2c2c2c" : "white",
              color: theme === "dark" ? "#f0f0f0" : "#000",
              border:
                theme === "dark"
                  ? "1px solid #555"
                  : "1px solid #ccc",
            }}
          />
        ))}

        <div style={styles.buttonRow}>
          <button type="submit" style={styles.saveBtn}>
            Save Changes
          </button>
          <button
            type="button"
            style={styles.cancelBtn}
            onClick={() => navigate("/students")}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default EditStudent;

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
