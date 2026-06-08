import { useState } from "react";
import { CATEGORIES } from "../data/constants";

export default function NewComplaintScreen({ user, onSubmit, onBack }) {
  const [form, setForm] = useState({
    category: "",
    title: "",
    description: "",
    location: "",
    image: null
  });

  const [locating, setLocating] = useState(false);

  const updateForm = (key, value) => setForm(prev => ({ ...prev, [key]: value }));

  const getLocation = () => {
    setLocating(true);
    setTimeout(() => {
      updateForm("location", "6.5244° N, 3.3792° E — Lagos, Nigeria");
      setLocating(false);
    }, 1000);
  };

  const isValid = form.category && form.title.trim() && form.description.trim() && form.location.trim();

  return (
    <div style={{ maxWidth: 620, margin: "0 auto", padding: "30px 16px" }}>
      <button onClick={onBack} style={{ color: "#1a3c6e", fontWeight: 600, marginBottom: 20 }}>← Back to Dashboard</button>

      <div className="card" style={{ padding: 32 }}>
        <h2 style={{ fontSize: 24, fontWeight: 700, marginBottom: 8 }}>Submit New Complaint</h2>
        <p style={{ color: "#6b7280", marginBottom: 28 }}>Report public issues in Lagos</p>

        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          {/* Category */}
          <div>
            <p className="section-label">Issue Category</p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(100px, 1fr))", gap: 10 }}>
              {CATEGORIES.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => updateForm("category", cat.id)}
                  style={{
                    padding: "12px 8px",
                    border: `2px solid ${form.category === cat.id ? "#1a3c6e" : "#e5e7eb"}`,
                    borderRadius: 10,
                    background: form.category === cat.id ? "#e8eef6" : "white",
                    textAlign: "center"
                  }}
                >
                  <div style={{ fontSize: 24, marginBottom: 6 }}>{cat.icon}</div>
                  <div style={{ fontSize: 12.5, fontWeight: 500 }}>{cat.label}</div>
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="section-label">Complaint Title</p>
            <input className="input-field" placeholder="Brief title of the issue" value={form.title} onChange={e => updateForm("title", e.target.value)} />
          </div>

          <div>
            <p className="section-label">Detailed Description</p>
            <textarea 
              className="input-field" 
              rows={5} 
              placeholder="Describe the problem in detail..." 
              value={form.description} 
              onChange={e => updateForm("description", e.target.value)} 
            />
          </div>

          <div>
            <p className="section-label">Location</p>
            <div style={{ display: "flex", gap: 10 }}>
              <input 
                className="input-field" 
                placeholder="Enter location" 
                value={form.location} 
                onChange={e => updateForm("location", e.target.value)} 
                style={{ flex: 1 }} 
              />
              <button className="btn-ghost" onClick={getLocation} disabled={locating}>
                {locating ? "Detecting..." : "📍 Use GPS"}
              </button>
            </div>
          </div>

          <button 
            className="btn-primary" 
            style={{ width: "100%", padding: "14px", fontSize: 16 }}
            disabled={!isValid}
            onClick={() => onSubmit(form)}
          >
            Submit Complaint
          </button>
        </div>
      </div>
    </div>
  );
}