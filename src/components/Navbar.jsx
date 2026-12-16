import React from "react";
import { Link, NavLink } from "react-router-dom";
import { CATEGORIES } from "../lib/categories";
import { BrandMark, Moon, Sun } from "./Icons";
import useTheme from "../hooks/useTheme";

export default function Navbar() {
  const { theme, toggle } = useTheme();
  const isDark = theme === "dark";

  return (
    <header className="masthead">
      <div className="container masthead-top">
        <Link to="/" className="brand" aria-label="News Monkey home">
          <BrandMark />
          <span className="brand-name">News Monkey</span>
        </Link>

        <div className="masthead-actions">
          <NavLink to="/about" className="text-link">
            About
          </NavLink>
          <button
            type="button"
            className="icon-btn"
            onClick={toggle}
            aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
            title={isDark ? "Light theme" : "Dark theme"}
          >
            {isDark ? <Sun /> : <Moon />}
          </button>
        </div>
      </div>

      <nav className="sections" aria-label="News sections">
        <div className="container sections-scroll">
          {CATEGORIES.map((c) => (
            <NavLink key={c.id} to={`/news/${c.id}`} className="section-link">
              {c.label}
            </NavLink>
          ))}
        </div>
      </nav>
    </header>
  );
}
