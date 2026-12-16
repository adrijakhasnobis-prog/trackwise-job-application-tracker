
import React from "react";

import { useEffect, useMemo, useState } from "react";
import { BriefcaseBusiness, Plus, Search, Trash2, Pencil, CalendarDays, Target, TrendingUp, Users, X } from "lucide-react";

const API = "http://localhost:5001/api";
const emptyForm = {
  company: "", role: "", location: "", jobLink: "", status: "Applied",
  appliedDate: new Date().toISOString().slice(0, 10),
  deadline: "", interviewDate: "", notes: ""
};

function App() {
  const [applications, setApplications] = useState([]);
  const [stats, setStats] = useState({ total: 0, byStatus: {}, upcomingInterviews: [] });
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

  async function loadData() {
    try {
      const query = new URLSearchParams();
      if (filter !== "All") query.set("status", filter);
      if (search.trim()) query.set("search", search.trim());
      const [appRes, statsRes] = await Promise.all([
        fetch(`${API}/applications?${query.toString()}`),
        fetch(`${API}/stats`)
      ]);
      if (!appRes.ok || !statsRes.ok) throw new Error("Could not load data");
      setApplications(await appRes.json());
      setStats(await statsRes.json());
      setMessage("");
    } catch (error) {
      setMessage("Cannot connect to the server. Start MongoDB and the backend, then refresh.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, [filter, search]);

  const conversion = stats.total
    ? Math.round(((stats.byStatus?.Selected || 0) / stats.total) * 100)
    : 0;

  function updateField(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  function openNewForm() {
    setForm(emptyForm);
    setEditingId(null);
    setShowForm(true);
  }

  function editApplication(item) {
    setForm({
      company: item.company || "", role: item.role || "", location: item.location || "",
      jobLink: item.jobLink || "", status: item.status || "Applied",
      appliedDate: item.appliedDate || "", deadline: item.deadline || "",
      interviewDate: item.interviewDate || "", notes: item.notes || ""
    });
    setEditingId(item._id);
    setShowForm(true);
  }

  async function saveApplication(event) {
    event.preventDefault();
    try {
      const url = editingId
        ? `${API}/applications/${editingId}`
        : `${API}/applications`;
      const response = await fetch(url, {
        method: editingId ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || "Save failed");
      setShowForm(false);
      setForm(emptyForm);
      setEditingId(null);
      setMessage(editingId ? "Application updated." : "Application added.");
      await loadData();
    } catch (error) {
      setMessage(error.message);
    }
  }

  async function deleteApplication(id) {
    if (!window.confirm("Delete this application?")) return;
    try {
      const response = await fetch(`${API}/applications/${id}`, { method: "DELETE" });
      if (!response.ok) throw new Error("Could not delete application");
      await loadData();
      setMessage("Application deleted.");
    } catch (error) {
      setMessage(error.message);
    }
  }

  const upcoming = useMemo(() => {
    const today = new Date().toISOString().slice(0, 10);
    return applications.filter(a => a.interviewDate && a.interviewDate >= today)
      .sort((a, b) => a.interviewDate.localeCompare(b.interviewDate)).slice(0, 3);
  }, [applications]);

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand"><span className="brand-icon"><BriefcaseBusiness size={21}/></span><span>trackwise</span></div>
        <div className="side-label">WORKSPACE</div>
        <div className="side-link active"><Target size={18}/> Overview</div>
        <div className="side-link"><CalendarDays size={18}/> Applications</div>
        <div className="side-note">
          <div className="note-icon"><TrendingUp size={18}/></div>
          <strong>Small steps add up.</strong>
          <p>Keep your job search organised and make every application count.</p>
        </div>
        <div className="sidebar-bottom">PERSONAL JOB SEARCH</div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div><div className="eyebrow">YOUR WORKSPACE</div><h1>Application overview</h1><p className="subheading">Keep track of your opportunities, all in one place.</p></div>
          <button className="primary-button" onClick={openNewForm}><Plus size={18}/> Add application</button>
        </header>

        {message && <div className="message">{message}<button onClick={() => setMessage("")}><X size={15}/></button></div>}

        <section className="stats-grid">
          <StatCard icon={<BriefcaseBusiness/>} label="Total applications" value={stats.total || 0} tint="purple"/>
          <StatCard icon={<CalendarDays/>} label="Interviews" value={stats.byStatus?.Interview || 0} tint="blue"/>
          <StatCard icon={<Users/>} label="Offers received" value={stats.byStatus?.Selected || 0} tint="green"/>
          <StatCard icon={<TrendingUp/>} label="Offer rate" value={`${conversion}%`} tint="orange"/>
        </section>

        <section className="content-grid">
          <div className="panel applications-panel">
            <div className="panel-heading">
              <div><h2>Your applications</h2><p>Review and manage your job applications.</p></div>
            </div>
            <div className="toolbar">
              <div className="search-box"><Search size={17}/><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search company or role..."/></div>
              <select value={filter} onChange={e => setFilter(e.target.value)}>
                {["All", "Applied", "Interview", "Selected", "Rejected"].map(s => <option key={s}>{s}</option>)}
              </select>
            </div>

            {loading ? <div className="empty-state">Loading applications...</div> :
              applications.length === 0 ? (
                <div className="empty-state"><div className="empty-icon"><BriefcaseBusiness size={25}/></div><h3>No applications found</h3><p>Add your first application or change your search filter.</p><button className="secondary-button" onClick={openNewForm}><Plus size={16}/> Add first application</button></div>
              ) : (
                <div className="table-wrap"><table>
                  <thead><tr><th>COMPANY / ROLE</th><th>APPLIED DATE</th><th>STATUS</th><th>DEADLINE</th><th>ACTIONS</th></tr></thead>
                  <tbody>{applications.map(item => (
                    <tr key={item._id}>
                      <td><div className="company-name">{item.company}</div><div className="role-name">{item.role}</div></td>
                      <td>{formatDate(item.appliedDate)}</td>
                      <td><span className={`status status-${item.status.toLowerCase()}`}>{item.status}</span></td>
                      <td>{item.deadline ? formatDate(item.deadline) : "—"}</td>
                      <td><div className="actions"><button title="Edit" onClick={() => editApplication(item)}><Pencil size={16}/></button><button title="Delete" onClick={() => deleteApplication(item._id)}><Trash2 size={16}/></button></div></td>
                    </tr>
                  ))}</tbody>
                </table></div>
              )
            }
          </div>

          <div className="right-column">
            <div className="panel progress-panel">
              <div className="panel-heading"><div><h2>Application pipeline</h2><p>Where things stand right now.</p></div></div>
              {["Applied", "Interview", "Selected", "Rejected"].map((status, i) => {
                const count = stats.byStatus?.[status] || 0;
                const percent = stats.total ? (count / stats.total) * 100 : 0;
                return <div className="pipeline-row" key={status}><div className="pipeline-label"><span>{status}</span><strong>{count}</strong></div><div className="bar"><div className={`bar-fill fill-${i}`} style={{ width: `${percent}%` }}/></div></div>;
              })}
            </div>
            <div className="panel interviews-panel">
              <div className="panel-heading"><div><h2>Upcoming interviews</h2><p>Dates to keep an eye on.</p></div></div>
              {upcoming.length ? upcoming.map(item => <div className="interview-item" key={item._id}><div className="date-tile"><strong>{new Date(`${item.interviewDate}T00:00:00`).getDate()}</strong><span>{new Date(`${item.interviewDate}T00:00:00`).toLocaleString("en", { month: "short" })}</span></div><div><strong>{item.company}</strong><p>{item.role}</p></div></div>) : <p className="muted small">No upcoming interview dates. Add an interview date to an application to see it here.</p>}
            </div>
          </div>
        </section>
        <footer>Trackwise · A student-built job search organiser</footer>
      </main>

      {showForm && <div className="modal-backdrop" onMouseDown={e => { if (e.target === e.currentTarget) setShowForm(false); }}>
        <form className="modal" onSubmit={saveApplication}>
          <div className="modal-header"><div><div className="eyebrow">APPLICATION DETAILS</div><h2>{editingId ? "Edit application" : "Add an application"}</h2></div><button type="button" className="close-button" onClick={() => setShowForm(false)}><X/></button></div>
          <div className="form-grid">
            <label>Company name *<input name="company" value={form.company} onChange={updateField} required placeholder="e.g. Acme Technologies"/></label>
            <label>Job title *<input name="role" value={form.role} onChange={updateField} required placeholder="e.g. Associate Product Manager"/></label>
            <label>Location<input name="location" value={form.location} onChange={updateField} placeholder="e.g. Bengaluru / Remote"/></label>
            <label>Application status<select name="status" value={form.status} onChange={updateField}><option>Applied</option><option>Interview</option><option>Selected</option><option>Rejected</option></select></label>
            <label>Applied date *<input type="date" name="appliedDate" value={form.appliedDate} onChange={updateField} required/></label>
            <label>Application deadline<input type="date" name="deadline" value={form.deadline} onChange={updateField}/></label>
            <label>Interview date<input type="date" name="interviewDate" value={form.interviewDate} onChange={updateField}/></label>
            <label>Job link<input name="jobLink" value={form.jobLink} onChange={updateField} placeholder="https://..."/></label>
            <label className="full-width">Notes<textarea name="notes" value={form.notes} onChange={updateField} rows="3" placeholder="Recruiter details, next steps, preparation notes..."/></label>
          </div>
          <div className="modal-actions"><button type="button" className="secondary-button" onClick={() => setShowForm(false)}>Cancel</button><button className="primary-button" type="submit">{editingId ? "Save changes" : "Save application"}</button></div>
        </form>
      </div>}
    </div>
  );
}

function StatCard({ icon, label, value, tint }) {
  return <div className="stat-card"><div className={`stat-icon ${tint}`}>{icon}</div><div><p>{label}</p><strong>{value}</strong></div></div>;
}

function formatDate(value) {
  if (!value) return "—";
  return new Date(`${value}T00:00:00`).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
}

export default App;