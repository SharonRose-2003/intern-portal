import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [form, setForm] = useState({
    role: "user",
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleLogin = (e) => {
    e.preventDefault();

    const storedUser = JSON.parse(localStorage.getItem("user"));

    if (
      storedUser &&
      form.email === storedUser.email &&
      form.password === storedUser.password &&
      form.role === storedUser.role   // ✅ role check added
    ) {
      localStorage.setItem("loggedInUser", JSON.stringify(storedUser));

      // redirect based on role
      if (storedUser.role === "admin") {
        navigate("/admin-dashboard");
      } else {
        navigate("/user-dashboard");
      }
    } else {
      alert("Invalid credentials or role mismatch");
    }
  };

  return (
    <div className="auth-container">
      <h2>Login</h2>

      <form onSubmit={handleLogin}>

        {/* ✅ ROLE DROPDOWN */}
        <select name="role" onChange={handleChange}>
          <option value="user">Intern</option>
          <option value="admin">Admin</option>
        </select>

        <input
          type="email"
          name="email"
          placeholder="Email"
          onChange={handleChange}
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
          required
        />

        <button type="submit">Login</button>
      </form>

      <p onClick={() => navigate("/register")} style={{ cursor: "pointer" }}>
        Don't have an account? Register
      </p>
    </div>
  );
}

export default Login;