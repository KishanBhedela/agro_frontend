import React, { useEffect, useState } from "react";
import Header from "../common/Header";
import Footer from "../common/Footer";
import { getMarketPrices } from "../services/api";

export default function MarketPrices({ isAuthenticated, setIsAuthenticated }) {
  const [prices, setPrices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("name");

  useEffect(() => {
    getMarketPrices().then(r => setPrices(r.data.data || [])).catch(console.error).finally(() => setLoading(false));
  }, []);

  const filtered = prices
    .filter(p => p.crop?.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => sortBy === "price" ? b.price - a.price : a.crop?.localeCompare(b.crop));

  return (
    <>
      <Header isAuthenticated={isAuthenticated} setIsAuthenticated={setIsAuthenticated} />
      <div style={{ background: "#f9fbe7", minHeight: "100vh", padding: "30px 20px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 32 }}>
            <h1 style={{ fontSize: 36, fontWeight: 800, color: "#1b5e20" }}>📊 Live Mandi Rates</h1>
            <p style={{ color: "#666", marginTop: 8 }}>Real-time crop prices from major Gujarat mandis. Updated daily.</p>
          </div>
          <div style={{ display: "flex", gap: 12, marginBottom: 24, flexWrap: "wrap" }}>
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="🔍 Search crop..." style={{ flex: 1, padding: "10px 16px", borderRadius: 8, border: "2px solid #c8e6c9", fontSize: 14, outline: "none", minWidth: 200 }} />
            <select value={sortBy} onChange={e => setSortBy(e.target.value)} style={{ padding: "10px 16px", borderRadius: 8, border: "2px solid #c8e6c9", fontSize: 14, background: "#fff", cursor: "pointer" }}>
              <option value="name">Sort by Name</option>
              <option value="price">Sort by Price (High to Low)</option>
            </select>
          </div>
          {loading ? (
            <div style={{ textAlign: "center", padding: 60, color: "#888" }}>Loading prices...</div>
          ) : (
            <>
              {/* Summary cards */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(160px,1fr))", gap: 12, marginBottom: 28 }}>
                {[
                  { label: "Total Crops", value: prices.length, icon: "🌾", color: "#e8f5e9" },
                  { label: "Rising ▲", value: prices.filter(p => p.trend === "up").length, icon: "📈", color: "#e8f5e9" },
                  { label: "Falling ▼", value: prices.filter(p => p.trend === "down").length, icon: "📉", color: "#ffebee" },
                  { label: "Stable", value: prices.filter(p => p.trend === "stable").length, icon: "➡️", color: "#fff8e1" },
                ].map((s, i) => (
                  <div key={i} style={{ background: s.color, borderRadius: 12, padding: "16px", textAlign: "center" }}>
                    <div style={{ fontSize: 28 }}>{s.icon}</div>
                    <div style={{ fontSize: 24, fontWeight: 800, color: "#1b5e20" }}>{s.value}</div>
                    <div style={{ fontSize: 12, color: "#666" }}>{s.label}</div>
                  </div>
                ))}
              </div>

              {/* Price Table */}
              <div style={{ background: "#fff", borderRadius: 16, overflow: "hidden", boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}>
                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                  <thead>
                    <tr style={{ background: "#1b5e20", color: "#fff" }}>
                      <th style={{ padding: "14px 18px", textAlign: "left", fontSize: 14 }}>Crop</th>
                      <th style={{ padding: "14px 18px", textAlign: "right", fontSize: 14 }}>Price (₹)</th>
                      <th style={{ padding: "14px 18px", textAlign: "left", fontSize: 14 }}>Unit</th>
                      <th style={{ padding: "14px 18px", textAlign: "left", fontSize: 14 }}>Mandi</th>
                      <th style={{ padding: "14px 18px", textAlign: "center", fontSize: 14 }}>Trend</th>
                      <th style={{ padding: "14px 18px", textAlign: "center", fontSize: 14 }}>Change</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((p, i) => (
                      <tr key={i} style={{ borderBottom: "1px solid #f1f8e9", background: i % 2 === 0 ? "#fff" : "#f9fbe7" }}>
                        <td style={{ padding: "14px 18px" }}>
                          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                            <span style={{ fontSize: 22 }}>{p.icon}</span>
                            <span style={{ fontWeight: 600, color: "#333" }}>{p.crop}</span>
                          </div>
                        </td>
                        <td style={{ padding: "14px 18px", textAlign: "right", fontWeight: 800, fontSize: 16, color: "#1b5e20" }}>₹{p.price?.toLocaleString()}</td>
                        <td style={{ padding: "14px 18px", color: "#666", fontSize: 13 }}>{p.unit}</td>
                        <td style={{ padding: "14px 18px" }}>
                          <span style={{ background: "#e8f5e9", color: "#2e7d32", padding: "3px 10px", borderRadius: 20, fontSize: 12, fontWeight: 600 }}>📍 {p.mandi}</span>
                        </td>
                        <td style={{ padding: "14px 18px", textAlign: "center" }}>
                          <span style={{ fontSize: 18 }}>{p.trend === "up" ? "📈" : p.trend === "down" ? "📉" : "➡️"}</span>
                        </td>
                        <td style={{ padding: "14px 18px", textAlign: "center" }}>
                          <span style={{ color: p.trend === "up" ? "#4caf50" : p.trend === "down" ? "#f44336" : "#888", fontWeight: 700, fontSize: 14 }}>
                            {p.trend === "up" ? "▲" : p.trend === "down" ? "▼" : "–"} {p.change}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p style={{ textAlign: "center", color: "#888", fontSize: 12, marginTop: 16 }}>
                * Prices are indicative. Verify with local mandi before selling. Last updated: {new Date().toLocaleDateString("en-IN")}
              </p>
            </>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
}
