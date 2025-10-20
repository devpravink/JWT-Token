import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import "../components/Reg.css";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    await login(email, password);
    navigate("/welcome");
  };

  return (
    <div className="login-page">
      <div className="login-box">
        {/* Left side (logo / image) */}
        <div className="login-left">
          <img
            src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
            alt="Student Logo"
            className="login-logo"
          />
          <h2 className="logo-title">Student Portal</h2>
          <p className="logo-subtitle">Learn • Grow • Achieve</p>
        </div>

        {/* Right side (login form) */}
        <div className="login-right">
          <h2 className="login-title">Welcome Back 👋</h2>
          <p className="login-subtitle">Login to your student dashboard</p>

          <form onSubmit={handleLogin} className="login-form">
            <input
              type="email"
              placeholder="Enter your Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="input-field"
            />
            <input
              type="password"
              placeholder="Enter your Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="input-field"
            />
            <button type="submit" className="login-btn">
              Login
            </button>
            <p className="register-text">
              Don’t have an account?{" "}
              <Link to="/register" className="register-link">
                Register
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
