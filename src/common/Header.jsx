import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { logout } from "../services/api";
import { clearToken } from "../auth/authService";

export default function Header({ isAuthenticated, setIsAuthenticated }) {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = async () => {
    try {
      await logout();
    } catch {
      // ignore backend logout errors; we still clean local auth state
    } finally {
      clearToken();
      setIsAuthenticated(false);
      toast.success("Logged out successfully");
      navigate("/", { replace: true });
    }
  };

  const navLinkStyle = (active = false) => ({
    color: "#fff",
    textDecoration: "none",
    fontWeight: 600,
    fontSize: 14,
    padding: "7px 12px",
    borderRadius: 8,
    transition: "background 0.2s ease, transform 0.2s ease",
    background: active ? "rgba(255,255,255,0.18)" : "transparent",
  });

  const isActive = (path) => {
    if (path === "/") return location.pathname === "/";
    return location.pathname === path || location.pathname.startsWith(`${path}/`);
  };

  const instagramUrl = "https://instagram.com/yourprofile";
  const facebookUrl = "https://facebook.com/yourprofile";

  return (
    <header
      style={{
        background: "linear-gradient(135deg,#1b5e20,#2e7d32)",
        boxShadow: "0 2px 12px rgba(0,0,0,0.2)",
        position: "sticky",
        top: 0,
        zIndex: 1000,
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "0 20px",
          display: "flex",
          alignItems: "center",
          gap: 20,
          minHeight: 68,
          flexWrap: "wrap",
        }}
      >
        <Link
          to="/"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            textDecoration: "none",
            flexShrink: 0,
          }}
        >
          <div
            style={{
              width: 40,
              height: 40,
              background: "#fff",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 22,
            }}
          >
            🌾
          </div>
          <div>
            <div style={{ color: "#fff", fontWeight: 800, fontSize: 18, lineHeight: 1 }}>
              Momai Agro & Smart Mart
            </div>
            <div style={{ color: "#a5d6a7", fontSize: 10, lineHeight: 1 }}>
              Smart Agro Solutions
            </div>
          </div>
        </Link>

        <nav
          style={{
            display: "flex",
            gap: 4,
            alignItems: "center",
            flex: 1,
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          {[
            { label: "🏠 Home", path: "/" },
            { label: "🛒 Shop", path: "/services" },
            { label: "📊 Mandi", path: "/market-prices" },
            { label: "🌦️ Weather", path: "/weather" },
            { label: "🤖 AI Detect", path: "/disease-detection" },
            { label: "🏛️ Schemes", path: "/gov-schemes" },
          ].map((item) => (
            <Link
              key={item.path}
              to={item.path}
              style={navLinkStyle(isActive(item.path))}
              onMouseEnter={(e) => {
                if (!isActive(item.path)) e.currentTarget.style.background = "rgba(255,255,255,0.12)";
              }}
              onMouseLeave={(e) => {
                if (!isActive(item.path)) e.currentTarget.style.background = "transparent";
              }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div style={{ display: "flex", gap: 8, alignItems: "center", flexShrink: 0 }}>
          <a
            href={instagramUrl}
            target="_blank"
            rel="noreferrer"
            style={{
              color: "#fff",
              textDecoration: "none",
              fontSize: 13,
              fontWeight: 600,
              padding: "7px 12px",
              borderRadius: 8,
              border: "1px solid rgba(255,255,255,0.25)",
            }}
          >
            📷 Instagram
          </a>
          <a
            href={facebookUrl}
            target="_blank"
            rel="noreferrer"
            style={{
              color: "#fff",
              textDecoration: "none",
              fontSize: 13,
              fontWeight: 600,
              padding: "7px 12px",
              borderRadius: 8,
              border: "1px solid rgba(255,255,255,0.25)",
            }}
          >
            📘 Facebook
          </a>
        </div>

        <div style={{ display: "flex", gap: 10, alignItems: "center", flexShrink: 0 }}>
          {isAuthenticated ? (
            <>
              <Link
                to="/my-bookings"
                style={navLinkStyle(isActive("/my-bookings"))}
              >
                📦 My Bookings
              </Link>
              <Link
                to="/profile"
                style={navLinkStyle(isActive("/profile"))}
              >
                👤 Profile
              </Link>
              <button
                onClick={handleLogout}
                style={{
                  background: "#c62828",
                  color: "#fff",
                  border: "none",
                  padding: "7px 16px",
                  borderRadius: 8,
                  fontWeight: 600,
                  cursor: "pointer",
                  fontSize: 13,
                }}
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" style={navLinkStyle(isActive("/login"))}>
                Login
              </Link>
              <Link
                to="/register"
                style={{
                  background: "#fff",
                  color: "#1b5e20",
                  padding: "7px 18px",
                  borderRadius: 8,
                  fontWeight: 700,
                  textDecoration: "none",
                  fontSize: 13,
                }}
              >
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
