import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    let lastScrollY = window.scrollY;
    const handleScroll = () => {
      if (window.scrollY > lastScrollY && window.scrollY > 80) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
      lastScrollY = window.scrollY;
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  const navStyle = {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1000,
    background: "rgba(10, 22, 40, 0.78)",
    backdropFilter: "blur(22px)",
    WebkitBackdropFilter: "blur(22px)",
    borderBottom: "1px solid rgba(16, 185, 129, 0.12)",
    transform: scrolled ? "translateY(-100%)" : "translateY(0)",
    transition: "transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
  };

  const logoGradient = {
    background: "linear-gradient(135deg, #34d399, #10b981, #14b8a6)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundClip: "text",
    fontWeight: 800,
    fontSize: "1.6rem",
    letterSpacing: "-0.5px",
  };

  const linkStyle = (path) => ({
    color: location.pathname === path ? "#6ee7b7" : "#94a3b8",
    fontWeight: location.pathname === path ? 600 : 400,
    position: "relative",
    transition: "color 0.3s ease",
    padding: "8px 16px",
  });

  const activeBar = {
    position: "absolute",
    bottom: 0,
    left: "50%",
    transform: "translateX(-50%)",
    width: 20,
    height: 3,
    borderRadius: 3,
    background: "linear-gradient(90deg, #10b981, #34d399)",
  };

  const mobileMenuStyle = {
    position: "fixed",
    top: 0,
    right: menuOpen ? 0 : "-280px",
    width: 280,
    height: "100vh",
    background: "rgba(10, 22, 40, 0.98)",
    backdropFilter: "blur(30px)",
    padding: "80px 30px 30px",
    transition: "right 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
    zIndex: 999,
    borderLeft: "1px solid rgba(16, 185, 129, 0.12)",
  };

  const overlayStyle = {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.5)",
    zIndex: 998,
    opacity: menuOpen ? 1 : 0,
    pointerEvents: menuOpen ? "auto" : "none",
    transition: "opacity 0.3s ease",
  };

  const dropdownCategories = [
    { name: "All", path: "/general", icon: "fa-globe" },
    { name: "Business", path: "/business", icon: "fa-briefcase" },
    { name: "Health", path: "/health", icon: "fa-heart-pulse" },
    { name: "Sports", path: "/sports", icon: "fa-futbol" },
    { name: "Technology", path: "/technology", icon: "fa-microchip" },
    { name: "Science", path: "/science", icon: "fa-flask" },
    { name: "Entertainment", path: "/entertainment", icon: "fa-film" },
  ];

  return (
    <>
      <div style={overlayStyle} onClick={() => setMenuOpen(false)} />

      <nav style={navStyle}>
        <div
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            padding: "14px 24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {/* Logo */}
          <Link
            to="/"
            style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: 10 }}
          >
            <span style={{ fontSize: "1.8rem" }}>🐵</span>
            <span style={logoGradient}  >News Monkey</span>
          </Link>

          {/* Desktop Links */}
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <Link to="/" style={{ ...linkStyle("/"), textDecoration: "none" }}>
              Home
              {location.pathname === "/" && <span style={activeBar} />}
            </Link>

            {/* Desktop Dropdown */}
            <div className="news-dropdown-wrapper" style={{ position: "relative" }}>
              <Link
                to="/general"
                style={{
                  ...linkStyle("/general"),
                  textDecoration: "none",
                  display: "flex",
                  alignItems: "center",
                  gap: 4,
                }}
              >
                News <i className="fa-solid fa-chevron-down" style={{ fontSize: "0.65rem" }} />
              </Link>
              <div className="news-dropdown-menu">
                {dropdownCategories.map((cat) => (
                  <Link
                    key={cat.name}
                    to={cat.path}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 10,
                      padding: "10px 16px",
                      color: location.pathname === cat.path ? "#6ee7b7" : "#cbd5e1",
                      textDecoration: "none",
                      fontSize: "0.9rem",
                      borderRadius: 8,
                      transition: "all 0.2s ease",
                      background: location.pathname === cat.path ? "rgba(16,185,129,0.1)" : "transparent",
                    }}
                  >
                    <i className={`fa-solid ${cat.icon}`} style={{ width: 18, textAlign: "center", fontSize: "0.8rem" }} />
                    {cat.name}
                  </Link>
                ))}
              </div>
            </div>

            <Link to="/About" style={{ ...linkStyle("/About"), textDecoration: "none" }}>
              About
              {location.pathname === "/About" && <span style={activeBar} />}
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            style={{
              display: "none",
              background: "none",
              border: "none",
              color: "#e2e8f0",
              fontSize: "1.5rem",
              cursor: "pointer",
              padding: 8,
            }}
            className="mobile-hamburger"
          >
            <i className={`fa-solid ${menuOpen ? "fa-xmark" : "fa-bars"}`} />
          </button>
        </div>

        <style>{`
          .news-dropdown-wrapper .news-dropdown-menu {
            position: absolute;
            top: 100%;
            left: 50%;
            transform: translateX(-50%) translateY(8px);
            background: rgba(10, 22, 40, 0.96);
            backdrop-filter: blur(22px);
            border: 1px solid rgba(16, 185, 129, 0.18);
            border-radius: 16px;
            padding: 8px;
            min-width: 200px;
            opacity: 0;
            visibility: hidden;
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
            box-shadow: 0 20px 50px rgba(0,0,0,0.5), 0 0 40px rgba(16,185,129,0.06);
          }
          .news-dropdown-wrapper:hover .news-dropdown-menu {
            opacity: 1;
            visibility: visible;
            transform: translateX(-50%) translateY(4px);
          }
          .news-dropdown-menu a:hover {
            background: rgba(16, 185, 129, 0.12) !important;
            color: #6ee7b7 !important;
          }
          @media (max-width: 768px) {
            .mobile-hamburger { display: block !important; }
            .news-dropdown-wrapper, 
            nav > div > div:first-of-type + div > a:first-of-type,
            nav > div > div:first-of-type + div > a:last-of-type {
              display: none !important;
            }
          }
        `}</style>
      </nav>

      {/* Mobile Drawer */}
      <div style={mobileMenuStyle}>
        <button
          onClick={() => setMenuOpen(false)}
          style={{
            position: "absolute",
            top: 20,
            right: 20,
            background: "none",
            border: "none",
            color: "#94a3b8",
            fontSize: "1.5rem",
            cursor: "pointer",
          }}
        >
          <i className="fa-solid fa-xmark" />
        </button>

        <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          <Link
            to="/"
            style={{
              ...linkStyle("/"),
              textDecoration: "none",
              fontSize: "1.1rem",
              padding: "12px 16px",
              borderRadius: 12,
              background: location.pathname === "/" ? "rgba(16,185,129,0.08)" : "transparent",
            }}
          >
            🏠 Home
          </Link>

          <div style={{ padding: "12px 16px", color: "#34d399", fontWeight: 600, fontSize: "0.85rem", textTransform: "uppercase", letterSpacing: 1 }}>
            📰 Categories
          </div>

          {dropdownCategories.map((cat) => (
            <Link
              key={cat.name}
              to={cat.path}
              style={{
                ...linkStyle(cat.path),
                textDecoration: "none",
                padding: "10px 16px 10px 24px",
                borderRadius: 10,
                fontSize: "0.95rem",
                background: location.pathname === cat.path ? "rgba(16,185,129,0.08)" : "transparent",
              }}
            >
              <i className={`fa-solid ${cat.icon}`} style={{ marginRight: 10, width: 18, fontSize: "0.8rem" }} />
              {cat.name}
            </Link>
          ))}

          <div style={{ marginTop: 16, borderTop: "1px solid rgba(16,185,129,0.1)", paddingTop: 8 }}>
            <Link
              to="/About"
              style={{
                ...linkStyle("/About"),
                textDecoration: "none",
                fontSize: "1.1rem",
                padding: "12px 16px",
                borderRadius: 12,
                background: location.pathname === "/About" ? "rgba(16,185,129,0.08)" : "transparent",
              }}
            >
              ℹ️ About
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}