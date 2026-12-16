import React from "react";
import { Link } from "react-router-dom";
import { BrandMark } from "./Icons";
import { CATEGORIES } from "../lib/categories";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <Link to="/" className="brand" aria-label="News Monkey home">
            <BrandMark size={26} />
            <span className="brand-name">News Monkey</span>
          </Link>
          <p>
            Headlines come from NewsAPI. Every story belongs to its publisher and opens on their
            own site.
          </p>
        </div>

        <nav className="footer-links" aria-label="Footer">
          {CATEGORIES.map((c) => (
            <Link key={c.id} to={`/news/${c.id}`}>
              {c.label}
            </Link>
          ))}
          <Link to="/about">About</Link>
        </nav>
      </div>
    </footer>
  );
}
