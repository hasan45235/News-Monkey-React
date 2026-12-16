import React, { useEffect } from "react";
import { Navigate, Route, Routes, useLocation, useParams } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./components/Home";
import About from "./components/About";
import News from "./components/News";
import NotFound from "./components/NotFound";
import { CATEGORIES, getCategory } from "./lib/categories";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

// /news/:category — `key` remounts the page (fresh state) when the section changes.
function CategoryPage() {
  const { category } = useParams();
  if (!getCategory(category)) return <NotFound />;
  return <News key={category} category={category} />;
}

export default function App() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <ScrollToTop />
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/news/:category" element={<CategoryPage />} />
        <Route path="/about" element={<About />} />

        {/* Old URLs from the previous version keep working */}
        {CATEGORIES.map((c) => (
          <Route key={c.id} path={`/${c.id}`} element={<Navigate to={`/news/${c.id}`} replace />} />
        ))}
        <Route path="/About" element={<Navigate to="/about" replace />} />

        <Route path="*" element={<NotFound />} />
      </Routes>

      <Footer />
    </>
  );
}
