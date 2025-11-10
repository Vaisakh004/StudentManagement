import { useState, useEffect } from "react";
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

  const [isDarkMode, setIsDarkMode] = useState(false);
  const navigate = useNavigate();

 
  useEffect(() => {
    const observer = new MutationObserver(() => {
      setIsDarkMode(document.body.classList.contains("dark-mode"));
    });
    observer.observe(document.body, { attributes: true, attributeFilter: ["class"] });
    setIsDarkMode(document.body.classList.contains("dark-mode"));
    return () => observer.disconnect();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:8080/api/students/insert", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        alert(" Student added successfully!");
        navigate("/student");
      } else {
        alert(" Failed to add student");
      }
    } catch (err) {
      console.error("Error adding student:", err);
    }
  };


  const theme = {
    light: {
      pageBg: "#f5f6fa",
      text: "#1f2937",
      heading: "#2c3e50",
      label: "#34495e",
      inputBg: "#fff",
      inputBorder: "#ccc",
      inputColor: "#333",
      buttonBg: "#4a90e2",
      buttonHover: "#357ae8",
      cancelBg: "#555",
      shadow: "0 4px 12px rgba(0,0,0,0.1)",
    },
    dark: {
      pageBg: "#0f1115",
      text: "#e6e6e6",
      heading: "#ffffff",
      label: "#b0b0b0",
      inputBg: "#1a1f27",
      inputBorder: "#333",
      inputColor: "#eaeaea",
      buttonBg: "#4c8bff",
      buttonHover: "#3a6fff",
      cancelBg: "#666",
      shadow: "0 4px 15px rgba(0,0,0,0.5)",
    },
  };

  const t = isDarkMode ? theme.dark : theme.light;

  return (
    <div
      className="content"
      style={{
        backgroundColor: t.pageBg,
        minHeight: "80vh",
        color: t.text,
        padding: "40px 20px",
        transition: "all 0.3s ease",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          color: t.heading,
          marginBottom: "30px",
          fontSize: "26px",
          fontWeight: "700",
        }}
      >
        Add New Student
      </h1>

      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "25px",
          alignItems: "center",
        }}
      >
      
        <div style={rowStyle}>
          <div style={fieldStyle}>
            <label style={{ ...labelStyle, color: t.label }}>Student Name</label>
            <input
              type="text"
              value={form.student_name}
              onChange={(e) => setForm({ ...form, student_name: e.target.value })}
              style={{
                ...inputStyle,
                backgroundColor: t.inputBg,
                border: `1px solid ${t.inputBorder}`,
                color: t.inputColor,
                boxShadow: t.shadow,
              }}
              required
            />
          </div>

          <div style={fieldStyle}>
            <label style={{ ...labelStyle, color: t.label }}>Class</label>
            <input
              type="text"
              value={form.student_class}
              onChange={(e) => setForm({ ...form, student_class: e.target.value })}
              style={{
                ...inputStyle,
                backgroundColor: t.inputBg,
                border: `1px solid ${t.inputBorder}`,
                color: t.inputColor,
                boxShadow: t.shadow,
              }}
              required
            />
          </div>
        </div>

  
        <div style={rowStyle}>
          <div style={fieldStyle}>
            <label style={{ ...labelStyle, color: t.label }}>Parent Name</label>
            <input
              type="text"
              value={form.stparent_name}
              onChange={(e) => setForm({ ...form, stparent_name: e.target.value })}
              style={{
                ...inputStyle,
                backgroundColor: t.inputBg,
                border: `1px solid ${t.inputBorder}`,
                color: t.inputColor,
                boxShadow: t.shadow,
              }}
              required
            />
          </div>

          <div style={fieldStyle}>
            <label style={{ ...labelStyle, color: t.label }}>Parent Number</label>
            <input
              type="text"
              value={form.parent_number}
              onChange={(e) => setForm({ ...form, parent_number: e.target.value })}
              style={{
                ...inputStyle,
                backgroundColor: t.inputBg,
                border: `1px solid ${t.inputBorder}`,
                color: t.inputColor,
                boxShadow: t.shadow,
              }}
              required
            />
          </div>
        </div>

     
        <div style={rowStyle}>
          <div style={fieldStyle}>
            <label style={{ ...labelStyle, color: t.label }}>Place</label>
            <input
              type="text"
              value={form.stplace}
              onChange={(e) => setForm({ ...form, stplace: e.target.value })}
              style={{
                ...inputStyle,
                backgroundColor: t.inputBg,
                border: `1px solid ${t.inputBorder}`,
                color: t.inputColor,
                boxShadow: t.shadow,
              }}
              required
            />
          </div>

          <div style={fieldStyle}>
            <label style={{ ...labelStyle, color: t.label }}>Email</label>
            <input
              type="email"
              value={form.stemail}
              onChange={(e) => setForm({ ...form, stemail: e.target.value })}
              style={{
                ...inputStyle,
                backgroundColor: t.inputBg,
                border: `1px solid ${t.inputBorder}`,
                color: t.inputColor,
                boxShadow: t.shadow,
              }}
              required
            />
          </div>
        </div>

      
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "20px",
            marginTop: "20px",
          }}
        >
          <button
            type="submit"
            style={{
              backgroundColor: t.buttonBg,
              color: "#fff",
              border: "none",
              padding: "10px 20px",
              borderRadius: "8px",
              cursor: "pointer",
              fontWeight: "600",
              transition: "background-color 0.3s ease",
            }}
            onMouseOver={(e) => (e.currentTarget.style.backgroundColor = t.buttonHover)}
            onMouseOut={(e) => (e.currentTarget.style.backgroundColor = t.buttonBg)}
          >
            Save Student
          </button>

          <button
            type="button"
            onClick={() => navigate("/students")}
            style={{
              backgroundColor: t.cancelBg,
              color: "#fff",
              border: "none",
              padding: "10px 20px",
              borderRadius: "8px",
              cursor: "pointer",
              fontWeight: "600",
              transition: "background-color 0.3s ease",
            }}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default AddStudent;

const rowStyle = {
  display: "flex",
  justifyContent: "center",
  gap: "30px",
  flexWrap: "wrap",
  width: "100%",
  maxWidth: "700px",
};

const fieldStyle = {
  display: "flex",
  flexDirection: "column",
  width: "300px",
};

const labelStyle = {
  marginBottom: "6px",
  fontWeight: "600",
  fontSize: "14px",
};

const inputStyle = {
  padding: "10px",
  fontSize: "15px",
  borderRadius: "8px",
  outline: "none",
  transition: "all 0.3s ease",
};
