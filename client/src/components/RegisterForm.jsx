import { useState } from "react";
import API from "../api";
import { useNavigate, Link } from "react-router-dom";

export default function RegisterForm() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const navigate = useNavigate();

  const handleRegister = async () => {
    setError(null);
    setSuccess(null);
    try {
      await API.post("/auth/register", form);
      setSuccess("הרשמה הצליחה! עכשיו תוכל להתחבר.");
      setForm({ email: "", password: "" });
      setTimeout(() => {
        navigate("/login");
      }, 1500);
    } catch (err) {
      setError(err.response?.data?.message || "שגיאה בהרשמה");
    }
  };

  return (
    <div>
      <h2>הרשמה</h2>
      <input
        placeholder="אימייל"
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
      />
      <input
        type="password"
        placeholder="סיסמה"
        value={form.password}
        onChange={(e) => setForm({ ...form, password: e.target.value })}
      />
      <button onClick={handleRegister}>הרשם</button>
      {error && <p style={{ color: "red" }}>{error}</p>}
      {success && <p style={{ color: "green" }}>{success}</p>}
      <p>
        יש לך חשבון? <Link to="/login">התחבר כאן</Link>
      </p>
    </div>
  );
}
