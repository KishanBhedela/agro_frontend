import React, { useEffect, useState } from "react";
import Header from "../common/Header";
import Footer from "../common/Footer";
import { getGovSchemes } from "../services/api";

export default function GovSchemes({ isAuthenticated, setIsAuthenticated }) {
  const [schemes, setSchemes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    getGovSchemes().then(r => setSchemes(r.data.data || [])).catch(console.error).finally(() => setLoading(false));
  }, []);

  const categories = ["All", ...new Set(schemes.map(s => s.category))];
  const filtered = filter === "All" ? schemes : schemes.filter(s => s.category === filter);

  return (
    <>
      <Header isAuthenticated={isAuthenticated} setIsAuthenticated={setIsAuthenticated} />
      <div style={{ background: "#fff8e1", minHeight: "100vh", padding: "30px 20px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 32 }}>
            <h1 style={{ fontSize: 36, fontWeight: 800, color: "#1b5e20" }}>🏛️ Government Schemes</h1>
            <p style={{ color: "#666", marginTop: 8 }}>All farmer welfare schemes from central & state government</p>
          </div>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", justifyContent: "center", marginBottom: 28 }}>
            {categories.map(c => (
              <button key={c} onClick={() => setFilter(c)} style={{ padding: "7px 18px", borderRadius: 20, border: "2px solid", borderColor: filter === c ? "#f57f17" : "#ffe082", background: filter === c ? "#f57f17" : "#fff", color: filter === c ? "#fff" : "#333", fontWeight: 600, cursor: "pointer", fontSize: 13 }}>
                {c}
              </button>
            ))}
          </div>
          {loading ? <p style={{ textAlign: "center", color: "#888" }}>Loading schemes...</p> : (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(340px,1fr))", gap: 20 }}>
              {filtered.map((scheme, i) => (
                <div key={i} style={{ background: "#fff", borderRadius: 16, padding: "24px", boxShadow: "0 2px 10px rgba(0,0,0,0.06)", borderTop: "4px solid #f57f17" }}>
                  <div style={{ display: "flex", gap: 12, alignItems: "flex-start", marginBottom: 14 }}>
                    <div style={{ fontSize: 40 }}>{scheme.icon}</div>
                    <div>
                      <h3 style={{ fontSize: 16, fontWeight: 800, color: "#1b5e20", marginBottom: 4 }}>{scheme.name}</h3>
                      <div style={{ fontSize: 11, color: "#888" }}>{scheme.fullName}</div>
                    </div>
                    <div style={{ marginLeft: "auto", background: "#e8f5e9", color: "#2e7d32", padding: "4px 12px", borderRadius: 20, fontSize: 12, fontWeight: 700, flexShrink: 0 }}>
                      {scheme.benefit}
                    </div>
                  </div>
                  <p style={{ color: "#555", fontSize: 14, lineHeight: 1.6, marginBottom: 12 }}>{scheme.description}</p>
                  <div style={{ background: "#fff3e0", borderRadius: 8, padding: "8px 12px", marginBottom: 12 }}>
                    <span style={{ fontSize: 12, color: "#e65100", fontWeight: 600 }}>👥 Eligibility: </span>
                    <span style={{ fontSize: 12, color: "#555" }}>{scheme.eligibility}</span>
                  </div>
                  <div style={{ display: "flex", gap: 10 }}>
                    <span style={{ background: "#e8f5e9", color: "#2e7d32", padding: "3px 10px", borderRadius: 20, fontSize: 11, fontWeight: 600 }}>{scheme.category}</span>
                    <a href={scheme.link} target="_blank" rel="noopener noreferrer" style={{ marginLeft: "auto", color: "#1565c0", fontSize: 13, textDecoration: "none", fontWeight: 600 }}>
                      Apply Now →
                    </a>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
}
