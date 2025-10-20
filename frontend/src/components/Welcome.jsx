import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import "../components/Welcome.css";

const Welcome = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const [activeSection, setActiveSection] = useState("Dashboard"); // 👈 default tab

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  if (!user) {
    navigate("/login");
    return null;
  }

  const staticPassword = "pravin4352";

  return (
    <div className="dashboard-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <h2 className="logo">🎓 Student</h2>
        <ul className="menu">
          <li
            className={activeSection === "Dashboard" ? "active" : ""}
            onClick={() => setActiveSection("Dashboard")}
          >
            🏠 Dashboard
          </li>
          <li
            className={activeSection === "My Courses" ? "active" : ""}
            onClick={() => setActiveSection("My Courses")}
          >
            📘 My Courses
          </li>
          <li
            className={activeSection === "Results" ? "active" : ""}
            onClick={() => setActiveSection("Results")}
          >
            🧾 Results
          </li>
          <li
            className={activeSection === "Attendance" ? "active" : ""}
            onClick={() => setActiveSection("Attendance")}
          >
            📅 Attendance
          </li>
          <li
            className={activeSection === "Messages" ? "active" : ""}
            onClick={() => setActiveSection("Messages")}
          >
            💬 Messages
          </li>
          <li
            className={activeSection === "Settings" ? "active" : ""}
            onClick={() => setActiveSection("Settings")}
          >
            ⚙️ Settings
          </li>
        </ul>

        <button onClick={handleLogout} className="logout-btn">
          Logout
        </button>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <header className="header">
          <h2>{activeSection}</h2>
        </header>

        {/* Dynamic Section Rendering */}
        <section className="student-section">
          {activeSection === "Dashboard" && (
            <div className="info-card">
              <h3>👋 Welcome, {user?.name}!</h3>
              <p>Email: {user?.email}</p>
              <p>Password: {staticPassword}</p>
              <p>You are successfully logged in.</p>
            </div>
          )}

          {activeSection === "My Courses" && (
            <div className="info-card">
              <h3>📘 My Courses</h3>
              <ul>
                <li>Web Development</li>
                <li>Data Structures</li>
                <li>Database Management</li>
                <li>Cloud Computing</li>
              </ul>
            </div>
          )}

          {activeSection === "Results" && (
            <div className="info-card">
              <h3>🧾 Results</h3>
              <p>Semester 1: 8.2 GPA</p>
              <p>Semester 2: 8.7 GPA</p>
              <p>Semester 3: 8.9 GPA</p>
              <p>Status: Excellent 🎉</p>
            </div>
          )}

          {activeSection === "Attendance" && (
            <div className="info-card">
              <h3>📅 Attendance</h3>
              <p>✅ Present Days: 85</p>
              <p>❌ Absent Days: 5</p>
              <p>📊 Attendance: 94%</p>
            </div>
          )}

          {activeSection === "Messages" && (
            <div className="info-card">
              <h3>💬 Messages</h3>
              <p>No new messages yet.</p>
              <p>Check back later!</p>
            </div>
          )}

          {activeSection === "Settings" && (
            <div className="info-card">
              <h3>⚙️ Settings</h3>
              <p>👤 Name: {user?.name}</p>
              <p>📧 Email: {user?.email}</p>
              <button className="update-btn">Update Profile</button>
            </div>
          )}
        </section>
      </main>
    </div>
  );
};

export default Welcome;
