import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Welcome = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  if (!user) {
    navigate("/login");
    return null;
  }
  console.log(user);

  return (
    <div>
      <h2>Welcome, {user?.name}!</h2>
      <p>You are successfully logged in.</p>
      <button onClick={handleLogout} className="btn1">Logout</button>
    </div>
  );
};

export default Welcome;
