import React, { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import checkSession from "./auth/authService";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";
import Services from "./pages/Services";
import ServiceDetail from "./pages/ServiceDetail";
import MyBookings from "./pages/MyBookings";
import Profile from "./pages/Profile";
import WeatherPage from "./pages/WeatherPage";
import MarketPrices from "./pages/MarketPrices";
import DiseaseDetection from "./pages/DiseaseDetection";
import GovSchemes from "./pages/GovSchemes";

function PageLoader() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#f1f8e9",
        flexDirection: "column",
        gap: 16,
      }}
    >
      <div style={{ fontSize: 60, animation: "spin 1.5s linear infinite" }}>🌱</div>
      <p style={{ color: "#2e7d32", fontSize: 16, fontWeight: 600 }}>
        Loading AgroMart...
      </p>
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
    </div>
  );
}

function RequireAuth({ isAuthenticated, children }) {
  return isAuthenticated ? children : <Navigate to="/login" replace />;
}

function PublicOnly({ isAuthenticated, children }) {
  return !isAuthenticated ? children : <Navigate to="/" replace />;
}

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    checkSession()
      .then((r) => {
        if (mounted) setIsAuthenticated(Boolean(r.isAuth));
      })
      .catch(() => {
        if (mounted) setIsAuthenticated(false);
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, []);

  if (loading) return <PageLoader />;

  const sharedProps = { isAuthenticated, setIsAuthenticated };

  return (
    <>
      <ToastContainer stacked autoClose={2500} position="top-right" />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home {...sharedProps} />} />
          <Route path="/services" element={<Services {...sharedProps} />} />
          <Route path="/service/:id" element={<ServiceDetail {...sharedProps} />} />
          <Route path="/weather" element={<WeatherPage {...sharedProps} />} />
          <Route path="/market-prices" element={<MarketPrices {...sharedProps} />} />
          <Route path="/disease-detection" element={<DiseaseDetection {...sharedProps} />} />
          <Route path="/gov-schemes" element={<GovSchemes {...sharedProps} />} />
          <Route path="/knowledge" element={<Navigate to="/gov-schemes" replace />} />
          <Route path="/community" element={<Navigate to="/" replace />} />
          <Route
            path="/sell-crops"
            element={
              <RequireAuth isAuthenticated={isAuthenticated}>
                <MyBookings {...sharedProps} />
              </RequireAuth>
            }
          />
          <Route
            path="/login"
            element={
              <PublicOnly isAuthenticated={isAuthenticated}>
                <Login setIsAuthenticated={setIsAuthenticated} />
              </PublicOnly>
            }
          />
          <Route
            path="/register"
            element={
              <PublicOnly isAuthenticated={isAuthenticated}>
                <Register />
              </PublicOnly>
            }
          />
          <Route
            path="/forgot-password"
            element={
              <PublicOnly isAuthenticated={isAuthenticated}>
                <ForgotPassword />
              </PublicOnly>
            }
          />
          <Route
            path="/my-bookings"
            element={
              <RequireAuth isAuthenticated={isAuthenticated}>
                <MyBookings {...sharedProps} />
              </RequireAuth>
            }
          />
          <Route
            path="/profile"
            element={
              <RequireAuth isAuthenticated={isAuthenticated}>
                <Profile {...sharedProps} />
              </RequireAuth>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}
