
import { useState, useEffect } from "react";
import API from "../services/api";
import {
  BriefcaseBusiness,
  MapPin,
  CalendarDays,
  Search,
  PlusCircle,
  Trash2,
  Pencil,
} from "lucide-react";

function Applications() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const response = await API.get("/applications");
        const data = response.data;

        setApplications(
          Array.isArray(data) ? data : data.applications || []
        );
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Failed to load applications."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchApplications();
  }, []);

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this application?"
    );

    if (!confirmed) return;

    try {
      setDeletingId(id);
      setError("");

      await API.delete(`/applications/${id}`);

      setApplications((previous) =>
        previous.filter((app) => app._id !== id)
      );

      alert("Application deleted successfully!");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Failed to delete application."
      );
    } finally {
      setDeletingId(null);
    }
  };

  const filteredApplications = applications.filter((app) => {
    const matchesSearch =
      app.companyName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      app.jobRole?.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      statusFilter === "All" || app.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  if (loading) {
    return <div>Loading applications...</div>;
  }

  if (error && applications.length === 0) {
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
          <a className="nav-item" href="/dashboard">
            Dashboard
          </a>

          <a className="nav-item active" href="/applications">
            <BriefcaseBusiness size={19} /> Applications
          </a>

          <a className="nav-item" href="/add-application">
            <PlusCircle size={19} /> Add Application
          </a>
        </nav>

        <div className="sidebar-bottom">
          <a className="nav-item" href="#">
            Settings
          </a>

          <div className="profile">
            <div className="avatar">D</div>
            <div>
              <strong>My Profile</strong>
              <p>Job Seeker</p>
            </div>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <h2>Applications</h2>
            <p>Manage and track all your job applications.</p>
          </div>

          <button
            className="add-button"
            onClick={() => {
              window.location.href = "/add-application";
            }}
          >
            <PlusCircle size={18} /> Add Application
          </button>
        </header>

        <section className="applications-section">
          <div className="section-heading">
            <div>
              <h2>All Applications</h2>
              <p>Total applications: {applications.length}</p>
            </div>
          </div>

          {error && (
            <p style={{ color: "#dc2626", marginBottom: "15px" }}>
              {error}
            </p>
          )}

          <div className="search-box">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search company or job role..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div style={{ marginBottom: "20px" }}>
            <label htmlFor="statusFilter">Filter by status: </label>

            <select
              id="statusFilter"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="All">All Statuses</option>
              <option value="Applied">Applied</option>
              <option value="Assessment">Assessment</option>
              <option value="Interview">Interview</option>
              <option value="Selected">Selected</option>
              <option value="Rejected">Rejected</option>
              <option value="On Hold">On Hold</option>
            </select>
          </div>

          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>COMPANY & ROLE</th>
                  <th>JOB TYPE</th>
                  <th>LOCATION</th>
                  <th>APPLIED DATE</th>
                  <th>STATUS</th>
                  <th>ACTIONS</th>
                </tr>
              </thead>

              <tbody>
                {filteredApplications.length > 0 ? (
                  filteredApplications.map((app) => (
                    <tr key={app._id}>
                      <td>
                        <strong>{app.companyName}</strong>
                        <p>{app.jobRole}</p>
                      </td>

                      <td>{app.jobType}</td>

                      <td>
                        <MapPin size={14} className="inline-icon" />
                        {app.location || "Not specified"}
                      </td>

                      <td>
                        <CalendarDays
                          size={14}
                          className="inline-icon"
                        />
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

                  <td>
  <div style={{ display: "flex", gap: "8px" }}>
    <button
      type="button"
      onClick={() => {
        window.location.href = `/edit-application/${app._id}`;
      }}
      title="Edit application"
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "6px",
        padding: "8px 12px",
        border: "1px solid #bfdbfe",
        borderRadius: "7px",
        background: "#eff6ff",
        color: "#2563eb",
        cursor: "pointer",
      }}
    >
      <Pencil size={15} />
      Edit
    </button>

    <button
      type="button"
      onClick={() => handleDelete(app._id)}
      disabled={deletingId === app._id}
      title="Delete application"
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "6px",
        padding: "8px 12px",
        border: "1px solid #fecaca",
        borderRadius: "7px",
        background: "#fef2f2",
        color: "#dc2626",
        cursor: "pointer",
        opacity: deletingId === app._id ? 0.5 : 1,
      }}
    >
      <Trash2 size={15} />
      {deletingId === app._id ? "Deleting..." : "Delete"}
    </button>
  </div>
</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6">
                      No applications found.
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

export default Applications;
