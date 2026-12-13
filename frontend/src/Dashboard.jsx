
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import API from "./services/api";

import {
  LayoutDashboard,
  BriefcaseBusiness,
  PlusCircle,
  Settings,
  Search,
  Bell,
  MapPin,
  CalendarDays,
  Clock,
  TrendingUp,
} from "lucide-react";

function Dashboard() {
  const navigate = useNavigate();
  const { logout, user } = useAuth();

  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Logout functionality
  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const response = await API.get("/dashboard");
        setDashboardData(response.data);
      } catch (err) {
        console.error("Dashboard API error:", err);

        setError(
          err.response?.data?.message ||
            err.message ||
            "Failed to load dashboard data."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  const applications = dashboardData?.recentApplications || [];

  const stats = [
    {
      title: "Total Applications",
      value: dashboardData?.totalApplications ?? 0,
      icon: BriefcaseBusiness,
    },
    {
      title: "Applied",
      value: dashboardData?.applied ?? 0,
      icon: TrendingUp,
    },
    {
      title: "Interviews",
      value: dashboardData?.interview ?? 0,
      icon: CalendarDays,
    },
    {
      title: "Selected",
      value: dashboardData?.selected ?? 0,
      icon: PlusCircle,
    },
  ];

  if (loading) {
    return <div>Loading dashboard...</div>;
  }

  if (error) {
    return <div>{error}</div>;
  }

  return (
    <div className="app-container">
      <aside className="sidebar">
        <h2 className="logo">
          ApplyTrack<span>.</span>
        </h2>

        <p className="menu-label">MENU</p>

        <nav>
          <a
            className="nav-item active"
            href="/dashboard"
          >
            <LayoutDashboard size={19} /> Dashboard
          </a>

          <a
            className="nav-item"
            href="/applications"
          >
            <BriefcaseBusiness size={19} /> Applications
          </a>

          <a
            className="nav-item"
            href="/add-application"
          >
            <PlusCircle size={19} /> Add Application
          </a>
        </nav>

        <div className="sidebar-bottom">
          <a className="nav-item" href="#">
            <Settings size={19} /> Settings
          </a>

          <div className="profile">
            <div className="avatar">
              {user?.name?.charAt(0).toUpperCase() || "D"}
            </div>

            <div>
              <strong>{user?.name || "My Profile"}</strong>
              <p>Job Seeker</p>
            </div>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <h2>Dashboard</h2>
            <p>Welcome back! Here's your job search overview.</p>
          </div>

          <div className="top-actions">
            <button
              className="icon-button"
              aria-label="Notifications"
            >
              <Bell size={20} />
            </button>

            <button
              className="add-button"
              onClick={() => navigate("/add-application")}
            >
              <PlusCircle size={18} /> Add Application
            </button>

            <button
              type="button"
              onClick={handleLogout}
              style={{
                padding: "12px 18px",
                border: "1px solid #fecaca",
                borderRadius: "8px",
                background: "#fef2f2",
                color: "#dc2626",
                cursor: "pointer",
                fontWeight: "600",
              }}
            >
              Logout
            </button>
          </div>
        </header>

        <section className="welcome-card">
          <div>
            <p className="welcome-tag">YOUR CAREER JOURNEY</p>
            <h1>Keep moving forward!</h1>
            <p>Track your applications and stay organized.</p>
          </div>

          <BriefcaseBusiness size={65} />
        </section>

        <section className="stats-grid">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div className="stat-card" key={stat.title}>
                <div className="stat-icon">
                  <Icon size={22} />
                </div>

                <p>{stat.title}</p>
                <h2>{stat.value}</h2>
              </div>
            );
          })}
        </section>

        <section className="applications-section">
          <div className="section-heading">
            <div>
              <h2>Recent Applications</h2>
              <p>Keep track of your latest job applications.</p>
            </div>

            <button
              className="view-button"
              onClick={() => navigate("/applications")}
            >
              View All
            </button>
          </div>

          <div className="search-box">
            <Search size={18} />
            <input placeholder="Search company or job role..." />
          </div>

          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>COMPANY & ROLE</th>
                  <th>LOCATION</th>
                  <th>APPLIED DATE</th>
                  <th>STATUS</th>
                </tr>
              </thead>

              <tbody>
                {applications.length > 0 ? (
                  applications.map((app) => (
                    <tr key={app._id}>
                      <td>
                        <strong>{app.companyName}</strong>
                        <p>{app.jobRole}</p>
                      </td>

                      <td>
                        <MapPin size={14} className="inline-icon" />
                        {app.location || "Not specified"}
                      </td>

                      <td>
                        <Clock size={14} className="inline-icon" />
                        {new Date(app.applicationDate).toLocaleDateString(
                          "en-IN"
                        )}
                      </td>

                      <td>
                        <span
                          className={`status ${app.status.toLowerCase().replace(/\s+/g, "-")}`}
                        >
                          {app.status}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="4">
                      No applications found. Add your first application!
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Dashboard;
