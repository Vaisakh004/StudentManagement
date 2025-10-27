import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AddStudent() {
  const [form, setForm] = useState({
    student_name: "",
    student_class: "",
    stparent_name: "",
    parent_number: "",
    stplace: "",
    stemail: "",
  });

  const navigate = useNavigate();

  // ✅ Insert new student
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:8080/api/students/insert", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        alert("✅ Student added successfully!");
        navigate("/students"); // 🔙 redirect back to list
      } else {
        alert("❌ Failed to add student");
      }
    } catch (err) {
      console.error("Error adding student:", err);
    }
  };

  return (
    <div className="content">
      <h1 style={styles.heading}>Add New Student</h1>

      <form onSubmit={handleSubmit} style={styles.form}>
        {/* Row 1 */}
        <div style={styles.row}>
          <div style={styles.fieldContainer}>
            <label style={styles.label}>Student Name</label>
            <input
              type="text"
              value={form.student_name}
              onChange={(e) => setForm({ ...form, student_name: e.target.value })}
              style={styles.input}
              required
            />
          </div>

          <div style={styles.fieldContainer}>
            <label style={styles.label}>Class</label>
            <input
              type="text"
              value={form.student_class}
              onChange={(e) => setForm({ ...form, student_class: e.target.value })}
              style={styles.input}
              required
            />
          </div>
        </div>

        {/* Row 2 */}
        <div style={styles.row}>
          <div style={styles.fieldContainer}>
            <label style={styles.label}>Parent Name</label>
            <input
              type="text"
              value={form.stparent_name}
              onChange={(e) => setForm({ ...form, stparent_name: e.target.value })}
              style={styles.input}
              required
            />
          </div>

          <div style={styles.fieldContainer}>
            <label style={styles.label}>Parent Number</label>
            <input
              type="text"
              value={form.parent_number}
              onChange={(e) => setForm({ ...form, parent_number: e.target.value })}
              style={styles.input}
              required
            />
          </div>
        </div>

        {/* Row 3 */}
        <div style={styles.row}>
          <div style={styles.fieldContainer}>
            <label style={styles.label}>Place</label>
            <input
              type="text"
              value={form.stplace}
              onChange={(e) => setForm({ ...form, stplace: e.target.value })}
              style={styles.input}
              required
            />
          </div>

          <div style={styles.fieldContainer}>
            <label style={styles.label}>Email</label>
            <input
              type="email"
              value={form.stemail}
              onChange={(e) => setForm({ ...form, stemail: e.target.value })}
              style={styles.input}
              required
            />
          </div>
        </div>

        {/* Buttons */}
        <div style={styles.buttonRow}>
          <button type="submit" style={styles.button}>
            Save Student
          </button>
          <button
            type="button"
            onClick={() => navigate("/students")}
            style={{ ...styles.button, backgroundColor: "#555" }}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default AddStudent;

// ✅ Styling
const styles = {
  heading: {
    textAlign: "center",
    color: "#2c3e50",
    marginBottom: "30px",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "20px",
    alignItems: "center",
  },
  row: {
    display: "flex",
    justifyContent: "center",
    gap: "30px",
    flexWrap: "wrap",
    width: "100%",
    maxWidth: "700px",
  },
  fieldContainer: {
    display: "flex",
    flexDirection: "column",
    width: "300px",
  },
  label: {
    marginBottom: "5px",
    fontWeight: "bold",
    color: "#34495e",
  },
  input: {
    padding: "8px",
    fontSize: "14px",
    border: "1px solid #ccc",
    borderRadius: "6px",
  },
  buttonRow: {
    display: "flex",
    justifyContent: "center",
    gap: "20px",
    marginTop: "20px",
  },
  button: {
    backgroundColor: "#4a90e2",
    color: "white",
    border: "none",
    padding: "10px 20px",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "500",
  },
};
