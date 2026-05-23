import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <>
      <section className="w3l-footer-28-main">
        <div className="footer-28">
          <div className="wrapper">
            <div className="d-grid grid-col-4 footer-top-28">
              <div className="footer-list-28">
                <h6 className="footer-title-28">
                  Address Info<span className="line"></span>
                </h6>
                <ul>
                  <li>
                    <p>
                      <span className="fa fa-map-marker"></span> Momai Agro & Smart Mart, Morbi, Gujarat, India.
                    </p>
                  </li>
                  <li>
                    <a href="tel:+919999999999">
                      <span className="fa fa-phone"></span> +91-99999-99999
                    </a>
                  </li>
                  <li>
                    <a href="mailto:support@momaiagro.com" className="mail">
                      <span className="fa fa-envelope-o"></span>{" "}
                      support@momaiagro.com
                    </a>
                  </li>
                </ul>
              </div>

              <div className="footer-list-28">
                <h6 className="footer-title-28">
                  Quick Links<span className="line"></span>
                </h6>
                <ul>
                  <li>
                    <Link to="/">Home</Link>
                  </li>
                  <li>
                    <Link to="/services">Products</Link>
                  </li>
                  <li>
                    <Link to="/services">Categories</Link>
                  </li>
                  <li>
                    <Link to="/my-bookings">My Orders</Link>
                  </li>
                </ul>
              </div>

              <div className="footer-list-28">
                <h6 className="footer-title-28">
                  Our Services<span className="line"></span>
                </h6>
                <ul className="d-grid footer-column-2">
                  <li><Link to="/services">Seeds</Link></li>
                  <li><Link to="/services">Fertilizer</Link></li>
                  <li><Link to="/services">Pesticides</Link></li>
                  <li><Link to="/services">Farm Tools</Link></li>
                  <li><Link to="/services">Irrigation</Link></li>
                  <li><Link to="/services">Mandi Prices</Link></li>
                </ul>
              </div>

              <div className="footer-list-28">
                <h6 className="footer-title-28">
                  Support<span className="line"></span>
                </h6>
                <ul>
                  <li><Link to="/register">Create Account</Link></li>
                  <li><Link to="/login">Login</Link></li>
                  <li><Link to="/forgot-password">Forgot Password</Link></li>
                  <li><a href="#support">24/7 Support</a></li>
                </ul>
              </div>
            </div>

            <div className="midd-footer-28 align-center">
              <div className="main-social-footer-28">
                <a
                  href="https://facebook.com/yourprofile"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Facebook"
                >
                  <span className="fa fa-facebook"></span>
                </a>
                <a
                  href="https://instagram.com/yourprofile"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                >
                  <span className="fa fa-instagram"></span>
                </a>
                <a
                  href="https://wa.me/919999999999"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="WhatsApp"
                >
                  <span className="fa fa-whatsapp"></span>
                </a>
              </div>

              <p className="copy-footer-28">
                © 2025 Momai Agro & Smart Mart. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </section>

      <button
        onClick={scrollTop}
        id="movetop"
        title="Go to top"
        style={{ display: "block" }}
      >
        <span className="fa fa-angle-up"></span>
      </button>
    </>
  );
}