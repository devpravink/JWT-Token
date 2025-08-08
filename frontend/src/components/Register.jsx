import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../components/Reg.css"
import { Link } from "react-router-dom";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await axios
      .post("http://localhost:5000/api/auth/register", {
        email,
        password,
        name,
      })
      .then((response) => console.log(response.data))
      .catch(() => setUser(null));

    navigate("/"); // ✅ Navigate after login inside the component
  };

  return (
    <div className="front">
      <h2 className='regester'>Register</h2>
      <form onSubmit={handleSubmit} className="fom1">
        <input
          type="name"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className="input1"
        />
        <br />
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
        <button type="submit" className="btn1">Register</button>
      </form>
    </div>
  );
};

export default Register;
