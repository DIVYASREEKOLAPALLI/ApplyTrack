
import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../services/api";
import {
  ArrowLeft,
  LayoutDashboard,
  ClipboardList,
  BriefcaseBusiness,
} from "lucide-react";

function EditApplication() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    companyName: "",
    jobRole: "",
    jobType: "Internship",
    location: "",
    salary: "",
    applicationDate: "",
    status: "Applied",
    description: "",
    interviewDate: "",
    followUpDate: "",
    notes: "",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchApplication = async () => {
      try {
        const response = await API.get(`/applications/${id}`);
        const app = response.data.application || response.data;

        const formatDate = (date) =>
          date ? new Date(date).toISOString().split("T")[0] : "";

        setFormData({
          companyName: app.companyName || "",
          jobRole: app.jobRole || "",
          jobType: app.jobType || "Internship",
          location: app.location || "",
          salary: app.salary || "",
          applicationDate: formatDate(app.applicationDate),
          status: app.status || "Applied",
          description: app.description || "",
          interviewDate: formatDate(app.interviewDate),
          followUpDate: formatDate(app.followUpDate),
          notes: app.notes || "",
        });
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Failed to load application."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchApplication();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");

    try {
      const payload = {
        ...formData,
        interviewDate: formData.interviewDate || undefined,
        followUpDate: formData.followUpDate || undefined,
      };

      await API.put(`/applications/${id}`, payload);

      alert("Application updated successfully!");
      navigate("/applications");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Failed to update application."
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <p>Loading application details...</p>;

  return (
    <div className="app-container">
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

          <a className="nav-item active" href="/applications">
            <ClipboardList size={19} />
            Applications
          </a>

          <a className="nav-item" href="/add-application">
            <BriefcaseBusiness size={19} />
            Add Application
          </a>
        </nav>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <h2>Edit Application</h2>
            <p>Update your job application details.</p>
          </div>
        </header>

        <section className="applications-section">
          <button
            className="view-button"
            type="button"
            onClick={() => navigate("/applications")}
          >
            <ArrowLeft size={16} />
            Back to Applications
          </button>

          {error && (
            <p style={{ color: "#dc2626", marginTop: "15px" }}>
              {error}
            </p>
          )}

          <form onSubmit={handleSubmit}>
            <div className="form-section-title">
              <h3>01. Basic Information</h3>
              <p>Update the company and job details.</p>
            </div>

            <div className="form-grid">
              <div>
                <label>Company Name *</label>
                <input
                  name="companyName"
                  value={formData.companyName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div>
                <label>Job Role *</label>
                <input
                  name="jobRole"
                  value={formData.jobRole}
                  onChange={handleChange}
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
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                />
              </div>

              <div>
                <label>Salary / Stipend</label>
                <input
                  name="salary"
                  value={formData.salary}
                  onChange={handleChange}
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

            <div className="form-section-title">
              <h3>02. Application Progress</h3>
              <p>Update status and important dates.</p>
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

            <div className="form-section-title">
              <h3>03. Additional Details</h3>
              <p>Update the job description and personal notes.</p>
            </div>

            <div className="form-field-full">
              <label>Job Description</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows="4"
              />
            </div>

            <div className="form-field-full">
              <label>Personal Notes</label>
              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                rows="4"
              />
            </div>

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
                disabled={saving}
              >
                {saving ? "Updating..." : "Update Application"}
              </button>
            </div>
          </form>
        </section>
      </main>
    </div>
  );
}

export default EditApplication;
