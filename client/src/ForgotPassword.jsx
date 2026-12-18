import { Users } from "lucide-react";
import { useState } from "react";
import "./Login.css";
const ForgotPassword = ({ onBack }) => {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    alert("Email Submitted: " + email);
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <div className="login-logo">
          <Users size={45} />
          <h2>ROHIT</h2>
          <p>Employee Management System</p>
        </div>

        <h2>Forgot Password?</h2>
        <p>Enter your registered email address</p>

        <form onSubmit={handleSubmit}>
          <label>Email Address</label>

          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <button type="submit">Continue</button>
        </form>

        <p onClick={onBack} className="forgot-password">
          Back to Login
        </p>
      </div>
    </div>
  );
};

export default ForgotPassword;
