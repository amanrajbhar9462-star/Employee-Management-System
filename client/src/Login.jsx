import { Eye, EyeOff, Users } from "lucide-react";
// import { useState } from "react";
import { useEffect, useState } from "react";
import "./Login.css";

const Login = ({ onLogin }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [adminName, setAdminName] = useState("");
  useEffect(() => {
    fetch(
      "https://employee-management-system-is7u.onrender.com/api/admin/details",
    )
      .then((res) => res.json())
      .then((data) => setAdminName(data.full_name))
      .catch((error) => console.log("Admin Name Error:", error));
  }, []);
  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        "https://employee-management-system-is7u.onrender.com/api/admin/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email,
            password,
          }),
        },
      );

      const data = await response.json();

      if (!response.ok) {
        alert(data.message);
        return;
      }

      // alert("Login Successful!");
      onLogin(data.admin);
    } catch (error) {
      console.log("Login Error:", error);
      alert("Server Connection Failed");
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <div className="login-logo">
          <Users size={45} />
          {/* <h2>ROHIT</h2> */}
          <h2>{adminName || "ADMIN"}</h2>
          <p>Employee Management System</p>
        </div>

        {/* <h2>Welcome Back!</h2> */}
        <h2>Welcome Back, {adminName || "Admin"}!</h2>
        <p>Please login to your account</p>

        <form onSubmit={handleLogin}>
          <label>Email Address</label>

          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>

          <div className="password-box">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <span onClick={() => setShowPassword(!showPassword)}>
              {showPassword ? <EyeOff /> : <Eye />}
            </span>
          </div>

          <button type="submit">Login</button>
          <p> DEMO :amarajbahr@gmail.com / aman45</p>
        </form>
      </div>
    </div>
  );
};

export default Login;
