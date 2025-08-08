import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import "../components/Reg.css"
import { Link } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    await login(email, password);
    navigate("/welcome"); // ✅ Navigate after login inside the component
  };
  return (
    <div className="front">
      <h2 className='regester'>Login</h2>
      <form onSubmit={handleLogin} className="fom1">
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="input1"
        />
        <br />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          className="input1"
        />
        <br />
        <button type="submit" className="btn1">Login</button><br />
        <Link to="/register"><a href="">Regester</a></Link>
      </form>
    </div>
  );
};

export default Login;
