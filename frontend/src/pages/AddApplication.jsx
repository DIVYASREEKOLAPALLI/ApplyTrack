
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import {
  BriefcaseBusiness,
  ArrowLeft,
  LayoutDashboard,
  ClipboardList,
} from "lucide-react";

function AddApplication() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    companyName: "",
    jobRole: "",
    jobType: "Internship",
    location: "",
    salary: "",
    applicationDate: new Date().toISOString().split("T")[0],
    status: "Applied",
    description: "",
    interviewDate: "",
    followUpDate: "",
    notes: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      await API.post("/applications", formData);
      alert("Application added successfully!");
      navigate("/applications");
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to add application."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <h2 className="logo">
          ApplyTrack<span>.</span>
        </h2>

        <p className="menu-label">MENU</p>

        <nav>
          <a className="nav-item" href="/dashboard">
            <LayoutDashboard size={19} />
            Dashboard
          </a>

          <a className="nav-item" href="/applications">
            <ClipboardList size={19} />
            Applications
          </a>

          <a className="nav-item active" href="/add-application">
            <BriefcaseBusiness size={19} />
            Add Application
          </a>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <header className="topbar">
          <div>
            <h2>Add New Application</h2>
            <p>
              Keep track of your job applications and stay organized.
            </p>
          </div>
        </header>

        <section className="applications-section">
          {/* Back Button */}
          <button
            className="view-button"
            type="button"
            onClick={() => navigate("/applications")}
          >
            <ArrowLeft size={16} />
            Back to Applications
          </button>

          {/* Error Message */}
          {error && (
            <p
              style={{
                color: "#dc2626",
                background: "#fef2f2",
                padding: "12px",
                borderRadius: "8px",
                marginTop: "15px",
                fontSize: "13px",
              }}
            >
              {error}
            </p>
          )}

          <form onSubmit={handleSubmit}>
            {/* SECTION 1: BASIC INFORMATION */}
            <div className="form-section-title">
              <h3>01. Basic Information</h3>
              <p>Enter the company and job details.</p>
            </div>

            <div className="form-grid">
              <div>
                <label>Company Name *</label>
                <input
                  type="text"
                  name="companyName"
                  value={formData.companyName}
                  onChange={handleChange}
                  placeholder="e.g. Google"
                  required
                />
              </div>

              <div>
                <label>Job Role *</label>
                <input
                  type="text"
                  name="jobRole"
                  value={formData.jobRole}
                  onChange={handleChange}
                  placeholder="e.g. Software Engineer Intern"
                  required
                />
              </div>

              <div>
                <label>Job Type *</label>
                <select
                  name="jobType"
                  value={formData.jobType}
                  onChange={handleChange}
                  required
                >
                  <option value="Internship">Internship</option>
                  <option value="Full-time">Full-time</option>
                </select>
              </div>

              <div>
                <label>Location</label>
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  placeholder="e.g. Bengaluru"
                />
              </div>

              <div>
                <label>Salary / Stipend</label>
                <input
                  type="text"
                  name="salary"
                  value={formData.salary}
                  onChange={handleChange}
                  placeholder="e.g. ₹30,000/month"
                />
              </div>

              <div>
                <label>Application Date *</label>
                <input
                  type="date"
                  name="applicationDate"
                  value={formData.applicationDate}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            {/* SECTION 2: APPLICATION PROGRESS */}
            <div className="form-section-title progress-heading">
              <h3>02. Application Progress</h3>
              <p>Track the current status and important dates.</p>
            </div>

            <div className="form-grid">
              <div>
                <label>Current Status</label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                >
                  <option value="Applied">Applied</option>
                  <option value="Assessment">Assessment</option>
                  <option value="Interview">Interview</option>
                  <option value="Selected">Selected</option>
                  <option value="Rejected">Rejected</option>
                  <option value="On Hold">On Hold</option>
                </select>
              </div>

              <div>
                <label>Interview Date</label>
                <input
                  type="date"
                  name="interviewDate"
                  value={formData.interviewDate}
                  onChange={handleChange}
                />
              </div>

              <div>
                <label>Follow-up Date</label>
                <input
                  type="date"
                  name="followUpDate"
                  value={formData.followUpDate}
                  onChange={handleChange}
                />
              </div>
            </div>

            {/* SECTION 3: ADDITIONAL DETAILS */}
            <div className="form-section-title">
              <h3>03. Additional Details</h3>
              <p>Add the job description and your personal notes.</p>
            </div>

            <div className="form-field-full">
              <label>Job Description</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Enter a short description of the job..."
                rows="4"
              />
            </div>

            <div className="form-field-full">
              <label>Personal Notes</label>
              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                placeholder="Add recruiter details, reminders, or anything important..."
                rows="4"
              />
            </div>

            {/* SUBMIT BUTTON */}
            <div className="form-actions">
              <button
                type="button"
                className="view-button"
                onClick={() => navigate("/applications")}
              >
                Cancel
              </button>

              <button
                type="submit"
                className="add-button"
                disabled={loading}
              >
                {loading ? "Saving..." : "Save Application"}
              </button>
            </div>
          </form>
        </section>
      </main>
    </div>
  );
}

export default AddApplication;
