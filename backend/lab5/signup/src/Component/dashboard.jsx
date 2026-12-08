import React from "react";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();

  const email = localStorage.getItem("userEmail") || "User";

  const logout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("userEmail");
    navigate("/login");
  };

  return (
    <div className="dashboard">

      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-logo">
          <span>FSD</span>
        </div>

        <nav>
          <a className="active">
            <span>⌂</span>
            Dashboard
          </a>

          <a>
            <span>👤</span>
            Profile
          </a>

          <a>
            <span>📊</span>
            Analytics
          </a>

          <a>
            <span>📁</span>
            Projects
          </a>

          <a>
            <span>⚙</span>
            Settings
          </a>
        </nav>

        <button className="logout-btn" onClick={logout}>
          ⇥ Logout
        </button>
      </aside>

      {/* Main Content */}
      <main className="main-content">

        {/* Header */}
        <header className="dashboard-header">
          <div>
            <h1>Dashboard</h1>
            <p>Welcome back! Here's what's happening today.</p>
          </div>

          <div className="user-section">
            <div className="notification">🔔</div>

            <div className="user-avatar">
              {email.charAt(0).toUpperCase()}
            </div>

            <div className="user-info">
              <strong>{email.split("@")[0]}</strong>
              <small>Administrator</small>
            </div>
          </div>
        </header>

        {/* Statistics */}
        <section className="stats-grid">

          <div className="stat-card">
            <div className="stat-icon blue">👥</div>
            <div>
              <p>Total Users</p>
              <h2>1,248</h2>
              <span className="positive">↑ 12.5%</span>
              <small> from last month</small>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon green">💰</div>
            <div>
              <p>Revenue</p>
              <h2>₹84,240</h2>
              <span className="positive">↑ 8.2%</span>
              <small> from last month</small>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon purple">📦</div>
            <div>
              <p>Projects</p>
              <h2>326</h2>
              <span className="positive">↑ 5.4%</span>
              <small> from last month</small>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon orange">📈</div>
            <div>
              <p>Growth</p>
              <h2>24.8%</h2>
              <span className="positive">↑ 3.1%</span>
              <small> from last month</small>
            </div>
          </div>

        </section>

        {/* Content Grid */}
        <section className="content-grid">

          {/* Chart */}
          <div className="dashboard-card chart-card">
            <div className="card-header">
              <div>
                <h2>Overview</h2>
                <p>Monthly performance</p>
              </div>

              <select>
                <option>Last 6 Months</option>
                <option>Last Year</option>
                <option>This Year</option>
              </select>
            </div>

            <div className="chart">
              <div className="chart-line">
                <span style={{ height: "35%" }}></span>
                <span style={{ height: "48%" }}></span>
                <span style={{ height: "42%" }}></span>
                <span style={{ height: "65%" }}></span>
                <span style={{ height: "58%" }}></span>
                <span style={{ height: "82%" }}></span>
              </div>

              <div className="chart-labels">
                <span>Apr</span>
                <span>May</span>
                <span>Jun</span>
                <span>Jul</span>
                <span>Aug</span>
                <span>Sep</span>
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="dashboard-card">
            <div className="card-header">
              <div>
                <h2>Recent Activity</h2>
                <p>Latest updates</p>
              </div>
            </div>

            <div className="activity">
              <div className="activity-icon blue">👤</div>
              <div>
                <strong>New user registered</strong>
                <p>John joined the platform</p>
                <small>10 minutes ago</small>
              </div>
            </div>

            <div className="activity">
              <div className="activity-icon green">✓</div>
              <div>
                <strong>Project completed</strong>
                <p>Website redesign completed</p>
                <small>1 hour ago</small>
              </div>
            </div>

            <div className="activity">
              <div className="activity-icon purple">💳</div>
              <div>
                <strong>Payment received</strong>
                <p>₹12,500 payment received</p>
                <small>3 hours ago</small>
              </div>
            </div>
          </div>

        </section>

        {/* Projects */}
        <section className="dashboard-card projects-card">

          <div className="card-header">
            <div>
              <h2>Recent Projects</h2>
              <p>Manage your latest projects</p>
            </div>

            <button className="view-button">View All</button>
          </div>

          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Project</th>
                  <th>Client</th>
                  <th>Status</th>
                  <th>Progress</th>
                  <th>Due Date</th>
                </tr>
              </thead>

              <tbody>
                <tr>
                  <td>Website Redesign</td>
                  <td>ABC Company</td>
                  <td>
                    <span className="status completed">Completed</span>
                  </td>
                  <td>
                    <div className="progress">
                      <div style={{ width: "100%" }}></div>
                    </div>
                  </td>
                  <td>Sep 25, 2026</td>
                </tr>

                <tr>
                  <td>Mobile Application</td>
                  <td>XYZ Ltd.</td>
                  <td>
                    <span className="status progress-status">In Progress</span>
                  </td>
                  <td>
                    <div className="progress">
                      <div style={{ width: "65%" }}></div>
                    </div>
                  </td>
                  <td>Oct 12, 2026</td>
                </tr>

                <tr>
                  <td>E-commerce Platform</td>
                  <td>Demo Store</td>
                  <td>
                    <span className="status pending">Pending</span>
                  </td>
                  <td>
                    <div className="progress">
                      <div style={{ width: "30%" }}></div>
                    </div>
                  </td>
                  <td>Oct 30, 2026</td>
                </tr>
              </tbody>
            </table>
          </div>

        </section>

      </main>
    </div>
  );
}

export default Dashboard;
