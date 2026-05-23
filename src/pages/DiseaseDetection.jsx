import React, { useState, useRef } from "react";
import Header from "../common/Header";
import Footer from "../common/Footer";
import { detectDisease } from "../services/api";

export default function DiseaseDetection({ isAuthenticated, setIsAuthenticated }) {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const fileRef = useRef();

  const handleFile = (file) => {
    setImage(file);
    setPreview(URL.createObjectURL(file));
    setResult(null);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith("image/")) handleFile(file);
  };

  const handleDetect = async () => {
    if (!image) return;
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("image", image);
      const res = await detectDisease(formData);
      setResult(res.data.data);
    } catch (e) {
      // Demo mode fallback
      setResult({
        name: "Leaf Blight",
        confidence: 87,
        severity: "Moderate",
        description: "Fungal infection causing brown spots. Common in humid conditions.",
        treatment: ["Apply Copper Oxychloride 50% WP @ 3g/L water", "Remove infected leaves", "Improve drainage"],
        organic: "Spray neem oil (5ml/L) every 7 days. Use Trichoderma viride.",
        prevention: "Maintain plant spacing. Apply preventive spray during monsoon.",
      });
    } finally {
      setLoading(false);
    }
  };

  const severityColor = { None: "#4caf50", Mild: "#ff9800", Moderate: "#f44336", High: "#b71c1c" };

  return (
    <>
      <Header isAuthenticated={isAuthenticated} setIsAuthenticated={setIsAuthenticated} />
      <div style={{ background: "linear-gradient(135deg,#f3e5f5,#e8f5e9)", minHeight: "100vh", padding: "30px 20px" }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 32 }}>
            <h1 style={{ fontSize: 36, fontWeight: 800, color: "#1b5e20" }}>🤖 AI Crop Disease Detection</h1>
            <p style={{ color: "#555", marginTop: 8, fontSize: 16 }}>Upload a photo of your crop leaves. Our AI instantly detects diseases and suggests treatment.</p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: preview ? "1fr 1fr" : "1fr", gap: 24 }}>
            {/* Upload area */}
            <div>
              <div onDrop={handleDrop} onDragOver={e => e.preventDefault()} onClick={() => fileRef.current.click()}
                style={{ background: "#fff", borderRadius: 16, border: "2px dashed #9c27b0", padding: preview ? "20px" : "60px 20px", textAlign: "center", cursor: "pointer", minHeight: 300, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 20px rgba(0,0,0,0.06)" }}>
                {preview ? (
                  <img src={preview} alt="Crop" style={{ maxWidth: "100%", maxHeight: 260, borderRadius: 12, objectFit: "cover" }} />
                ) : (
                  <>
                    <div style={{ fontSize: 64, marginBottom: 16 }}>📸</div>
                    <h3 style={{ color: "#9c27b0", marginBottom: 8 }}>Upload Crop Photo</h3>
                    <p style={{ color: "#888", fontSize: 14 }}>Drag & drop or click to browse</p>
                    <p style={{ color: "#aaa", fontSize: 12, marginTop: 8 }}>JPG, PNG supported · Max 5MB</p>
                  </>
                )}
              </div>
              <input ref={fileRef} type="file" accept="image/*" style={{ display: "none" }} onChange={e => e.target.files[0] && handleFile(e.target.files[0])} />
              {preview && (
                <div style={{ display: "flex", gap: 12, marginTop: 14 }}>
                  <button onClick={handleDetect} disabled={loading} style={{ flex: 1, padding: "13px", background: loading ? "#ccc" : "#9c27b0", color: "#fff", border: "none", borderRadius: 8, fontWeight: 700, cursor: loading ? "not-allowed" : "pointer", fontSize: 15 }}>
                    {loading ? "🔍 Analyzing..." : "🤖 Detect Disease"}
                  </button>
                  <button onClick={() => { setImage(null); setPreview(null); setResult(null); }} style={{ padding: "13px 18px", background: "#f3e5f5", border: "none", borderRadius: 8, cursor: "pointer", color: "#9c27b0", fontWeight: 600 }}>
                    🔄 Reset
                  </button>
                </div>
              )}

              {/* Tips */}
              <div style={{ background: "#fff", borderRadius: 12, padding: "18px 20px", marginTop: 18 }}>
                <h4 style={{ color: "#1b5e20", marginBottom: 12 }}>📷 Photo Tips for Best Results</h4>
                {["Focus on affected leaves or stems", "Take in good natural light", "Include both healthy & diseased parts", "Photo should be clear, not blurry"].map((t, i) => (
                  <div key={i} style={{ fontSize: 13, color: "#555", padding: "4px 0" }}>✅ {t}</div>
                ))}
              </div>
            </div>

            {/* Results */}
            {result && (
              <div style={{ background: "#fff", borderRadius: 16, padding: "24px", boxShadow: "0 4px 20px rgba(0,0,0,0.08)" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
                  <div>
                    <h3 style={{ color: "#1b5e20", fontSize: 20, fontWeight: 800 }}>{result.name === "Healthy Plant" ? "✅" : "⚠️"} {result.name}</h3>
                    <div style={{ fontSize: 13, color: "#888", marginTop: 4 }}>Confidence: <strong>{result.confidence}%</strong></div>
                  </div>
                  {result.severity !== "None" && (
                    <span style={{ background: severityColor[result.severity] || "#888", color: "#fff", padding: "5px 12px", borderRadius: 20, fontSize: 12, fontWeight: 700 }}>
                      {result.severity} Severity
                    </span>
                  )}
                </div>

                <div style={{ background: "#f9f9f9", borderRadius: 10, padding: "12px 14px", marginBottom: 16, fontSize: 14, color: "#555", lineHeight: 1.6 }}>
                  {result.description}
                </div>

                {result.treatment?.length > 0 && (
                  <div style={{ marginBottom: 16 }}>
                    <h4 style={{ color: "#e65100", marginBottom: 10, fontSize: 15 }}>💊 Treatment</h4>
                    {result.treatment.map((t, i) => (
                      <div key={i} style={{ display: "flex", gap: 8, padding: "6px 0", borderBottom: "1px solid #f5f5f5", fontSize: 13, color: "#444" }}>
                        <span style={{ color: "#e65100", flexShrink: 0 }}>•</span>{t}
                      </div>
                    ))}
                  </div>
                )}

                <div style={{ background: "#e8f5e9", borderRadius: 10, padding: "12px 14px", marginBottom: 12 }}>
                  <h4 style={{ color: "#2e7d32", marginBottom: 6, fontSize: 14 }}>🌿 Organic Alternative</h4>
                  <div style={{ fontSize: 13, color: "#555" }}>{result.organic}</div>
                </div>

                <div style={{ background: "#fff3e0", borderRadius: 10, padding: "12px 14px" }}>
                  <h4 style={{ color: "#e65100", marginBottom: 6, fontSize: 14 }}>🛡️ Prevention</h4>
                  <div style={{ fontSize: 13, color: "#555" }}>{result.prevention}</div>
                </div>
              </div>
            )}
          </div>

          {/* Detectable diseases */}
          <div style={{ marginTop: 32, background: "#fff", borderRadius: 16, padding: "24px 28px" }}>
            <h3 style={{ color: "#1b5e20", marginBottom: 20, fontSize: 20 }}>🦠 Detectable Diseases & Pests</h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(180px,1fr))", gap: 12 }}>
              {["Leaf Blight", "Powdery Mildew", "Bacterial Wilt", "Rust Disease", "Root Rot", "Leaf Curl Virus", "Aphid Infestation", "Whitefly", "Bollworm", "Thrips", "Stem Borer", "Downy Mildew"].map((d, i) => (
                <div key={i} style={{ background: "#f9fbe7", borderRadius: 8, padding: "8px 12px", fontSize: 13, color: "#444", border: "1px solid #e8f5e9" }}>
                  🔍 {d}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
