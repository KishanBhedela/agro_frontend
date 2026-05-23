import React, { useEffect, useState } from "react";
import Header from "../common/Header";
import Footer from "../common/Footer";
import { getWeather } from "../services/api";

const CITIES = [
  { name: "Ahmedabad", lat: 23.0225, lon: 72.5714 },
  { name: "Rajkot", lat: 22.3039, lon: 70.8022 },
  { name: "Surat", lat: 21.1702, lon: 72.8311 },
  { name: "Vadodara", lat: 22.3072, lon: 73.1812 },
  { name: "Junagadh", lat: 21.5222, lon: 70.4579 },
  { name: "Anand", lat: 22.5645, lon: 72.9289 },
];

export default function WeatherPage({ isAuthenticated, setIsAuthenticated }) {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedCity, setSelectedCity] = useState(CITIES[0]);

  useEffect(() => {
    setLoading(true);
    getWeather({ lat: selectedCity.lat, lon: selectedCity.lon, city: selectedCity.name })
      .then(r => setWeather(r.data.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [selectedCity]);

  const farmingActivities = [
    { temp: [15, 25], rain: [0, 2], activity: "✅ Ideal for sowing, transplanting, and field operations." },
    { temp: [25, 35], rain: [0, 1], activity: "🌿 Good for growth. Ensure adequate irrigation." },
    { temp: [35, 50], rain: [0, 1], activity: "⚠️ Very hot. Avoid daytime irrigation. Mulch to retain moisture." },
    { temp: [0, 50], rain: [5, 100], activity: "🌧️ Rain expected. Avoid pesticide spray. Check drainage." },
  ];

  return (
    <>
      <Header isAuthenticated={isAuthenticated} setIsAuthenticated={setIsAuthenticated} />
      <div style={{ background: "linear-gradient(135deg,#1565c0,#0d47a1)", minHeight: "100vh", padding: "30px 20px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <h1 style={{ color: "#fff", textAlign: "center", fontSize: 34, fontWeight: 800, marginBottom: 8 }}>🌦️ Weather Information</h1>
          <p style={{ color: "#90caf9", textAlign: "center", marginBottom: 28 }}>Real-time weather data to help with sowing & harvesting decisions</p>

          {/* City selector */}
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", justifyContent: "center", marginBottom: 28 }}>
            {CITIES.map(c => (
              <button key={c.name} onClick={() => setSelectedCity(c)} style={{ padding: "8px 18px", borderRadius: 20, border: "2px solid", borderColor: selectedCity.name === c.name ? "#fff" : "rgba(255,255,255,0.4)", background: selectedCity.name === c.name ? "#fff" : "transparent", color: selectedCity.name === c.name ? "#1565c0" : "#fff", fontWeight: 600, cursor: "pointer", fontSize: 13 }}>
                📍 {c.name}
              </button>
            ))}
          </div>

          {loading ? (
            <div style={{ textAlign: "center", color: "#fff", padding: 60 }}><div style={{ fontSize: 60, animation: "spin 1s linear infinite", display: "inline-block" }}>🌀</div><p style={{ marginTop: 16 }}>Loading weather data...</p></div>
          ) : weather && (
            <>
              {/* Current Weather */}
              <div style={{ background: "rgba(255,255,255,0.12)", borderRadius: 20, padding: "28px 32px", marginBottom: 20, backdropFilter: "blur(8px)" }}>
                <div style={{ display: "grid", gridTemplateColumns: "auto 1fr", gap: 30, alignItems: "center" }}>
                  <div style={{ color: "#fff", textAlign: "center" }}>
                    <div style={{ fontSize: 80 }}>{weather.current.icon}</div>
                    <div style={{ fontSize: 52, fontWeight: 800 }}>{weather.current.temperature}°C</div>
                    <div style={{ fontSize: 18, opacity: 0.85 }}>{weather.current.description}</div>
                    <div style={{ fontSize: 14, opacity: 0.7, marginTop: 4 }}>📍 {weather.city}</div>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                    {[
                      { icon: "💧", label: "Humidity", value: `${weather.current.humidity}%` },
                      { icon: "🌧️", label: "Precipitation", value: `${weather.current.precipitation} mm` },
                      { icon: "💨", label: "Wind Speed", value: `${weather.current.windSpeed} km/h` },
                    ].map((item, i) => (
                      <div key={i} style={{ background: "rgba(255,255,255,0.12)", borderRadius: 12, padding: "14px 18px", color: "#fff" }}>
                        <div style={{ fontSize: 24 }}>{item.icon}</div>
                        <div style={{ fontSize: 12, opacity: 0.7, marginTop: 4 }}>{item.label}</div>
                        <div style={{ fontWeight: 700, fontSize: 18 }}>{item.value}</div>
                      </div>
                    ))}
                    <div style={{ background: "rgba(76,175,80,0.25)", borderRadius: 12, padding: "14px 18px", color: "#fff", gridColumn: "1/-1" }}>
                      <div style={{ fontSize: 14, opacity: 0.8 }}>🌱 Farming Tip</div>
                      <div style={{ fontWeight: 600, marginTop: 6, lineHeight: 1.5 }}>{weather.farmingTip}</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* 7-day Forecast */}
              <h2 style={{ color: "#fff", fontSize: 22, fontWeight: 700, marginBottom: 14 }}>📅 7-Day Forecast</h2>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(130px,1fr))", gap: 12, marginBottom: 24 }}>
                {(weather.forecast || []).map((day, i) => (
                  <div key={i} style={{ background: i === 0 ? "rgba(255,255,255,0.22)" : "rgba(255,255,255,0.12)", borderRadius: 14, padding: "16px 12px", textAlign: "center", color: "#fff", border: i === 0 ? "2px solid rgba(255,255,255,0.5)" : "none" }}>
                    <div style={{ fontSize: 12, opacity: 0.7, marginBottom: 6 }}>{i === 0 ? "Today" : new Date(day.date).toLocaleDateString("en-IN", { weekday: "short", month: "short", day: "numeric" })}</div>
                    <div style={{ fontSize: 32, marginBottom: 6 }}>{day.icon}</div>
                    <div style={{ fontSize: 11, opacity: 0.8, marginBottom: 6 }}>{day.desc}</div>
                    <div style={{ fontWeight: 700 }}>{day.maxTemp}°<span style={{ opacity: 0.6 }}>/{day.minTemp}°</span></div>
                    {day.precipitation > 0 && <div style={{ fontSize: 11, color: "#90caf9", marginTop: 4 }}>🌧️ {day.precipitation?.toFixed(1)}mm</div>}
                  </div>
                ))}
              </div>

              {/* Farming Calendar */}
              <div style={{ background: "rgba(255,255,255,0.12)", borderRadius: 16, padding: "22px 26px" }}>
                <h3 style={{ color: "#fff", marginBottom: 16, fontSize: 18 }}>🌾 Week Farming Calendar</h3>
                <div style={{ display: "grid", gap: 10 }}>
                  {(weather.forecast || []).map((day, i) => {
                    const isRainy = day.precipitation > 3;
                    const isHot = day.maxTemp > 36;
                    let advice = isRainy ? "🌧️ Rain expected. Hold sprays. Check drainage." : isHot ? "☀️ Hot day. Morning irrigation recommended." : "✅ Good day for field operations.";
                    return (
                      <div key={i} style={{ display: "flex", alignItems: "center", gap: 14, background: "rgba(255,255,255,0.08)", borderRadius: 10, padding: "10px 14px" }}>
                        <div style={{ color: "#fff", fontSize: 13, width: 80, flexShrink: 0, opacity: 0.8 }}>{i === 0 ? "Today" : new Date(day.date).toLocaleDateString("en-IN", { weekday: "short", day: "numeric" })}</div>
                        <div style={{ fontSize: 22 }}>{day.icon}</div>
                        <div style={{ color: "#e3f2fd", fontSize: 13 }}>{advice}</div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
      <Footer />
    </>
  );
}
