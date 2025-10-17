import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Dashboard.css";

const DashboardPage = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate("/login");
  };

  return (
    <div className="dashboard">
      <aside className="sidebar">
        <div className="sidebar-header">
          <h2>MyDashboard</h2>
        </div>

        <nav className="nav-links">
          <a href="#" className="nav-item active">🏠 Home</a>
          <a href="#" className="nav-item">👤 Profile</a>
          <a href="#" className="nav-item">⚙️ Settings</a>
        </nav>

        <div className="logout-container">
          <button className="logout-btn" onClick={handleLogout}>
            🔒 Logout
          </button>
        </div>
      </aside>

      {/* Main Dashboard Content */}
      <main className="main-content">
        <header className="dashboard-header">
          <h1>Welcome Back 👋</h1>
          <div className="user-info">
            <p>Hello, <strong>User</strong></p>
          </div>
        </header>

        {/* Cards Section */}
        <section className="cards">
          <div className="card">
            <h3>Total Users</h3>
            <p>1,204</p>
          </div>
          <div className="card">
            <h3>Active Sessions</h3>
            <p>312</p>
          </div>
          <div className="card">
            <h3>Pending Tasks</h3>
            <p>8</p>
          </div>
        </section>

        {/* Activity Section */}
        <section className="activity">
          <h2>Recent Activity</h2>
          <ul>
            <li><span>John updated his profile</span> <span>2 mins ago</span></li>
            <li><span>New account created</span> <span>10 mins ago</span></li>
            <li><span>Admin changed site settings</span> <span>30 mins ago</span></li>
          </ul>
        </section>
      </main>
    </div>
  );
};

export default DashboardPage;
