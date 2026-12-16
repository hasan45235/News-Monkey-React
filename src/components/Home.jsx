import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "./Icons";
import useNews from "../hooks/useNews";
import useDocumentTitle from "../hooks/useDocumentTitle";
import { CATEGORIES } from "../lib/categories";
import { cleanTitle, timeAgo, todayLong } from "../lib/format";

function TopStories() {
  const { articles, status } = useNews("general", { pageSize: 6 });

  // If the API is unavailable we quietly drop the panel — the section links below still work.
  if (status === "error") return null;

  if (status === "loading") {
    return (
      <aside className="panel" aria-busy="true" aria-label="Loading top stories">
        {Array.from({ length: 5 }, (_, i) => (
          <div key={i} className="panel-row">
            <div className="skeleton line line--short" />
            <div className="skeleton line line--title" />
          </div>
        ))}
      </aside>
    );
  }

  const items = articles.slice(0, 5);
  if (items.length === 0) return null;

  return (
    <aside className="panel" aria-labelledby="top-stories-heading">
      <div className="panel-head">
        <h2 id="top-stories-heading" className="panel-title">
          <span className="live-dot" aria-hidden="true" /> Top stories right now
        </h2>
      </div>
      <ol className="panel-list">
        {items.map((a) => {
          const source = a.source?.name || "";
          return (
            <li key={a.url} className="panel-row">
              <a href={a.url} target="_blank" rel="noopener noreferrer" className="panel-link">
                <span className="panel-meta">
                  {source}
                  {a.publishedAt && <> · {timeAgo(a.publishedAt)}</>}
                </span>
                <span className="panel-headline">
                  {cleanTitle(a.title, source)}
                  <ArrowUpRight width={14} height={14} className="panel-arrow" />
                </span>
              </a>
            </li>
          );
        })}
      </ol>
      <Link to="/news/general" className="panel-more">
        See all top stories <ArrowRight width={16} height={16} />
      </Link>
    </aside>
  );
}

export default function Home() {
  useDocumentTitle("");

  return (
    <main id="main">
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">{todayLong()}</p>
            <h1 className="hero-title">
              The day's headlines, <em>minus the noise.</em>
            </h1>
            <p className="hero-lede">
              News Monkey gathers top US stories into one clean, fast reader. No ads, no sign-up,
              no clutter. Pick a section, skim, and jump straight to the original article.
            </p>
            <div className="hero-actions">
              <Link to="/news/general" className="btn btn--primary">
                Read top stories <ArrowRight width={16} height={16} />
              </Link>
              <Link to="/about" className="btn">
                About the project
              </Link>
            </div>
          </div>

          <TopStories />
        </div>
      </section>

      <section className="container sections-block" aria-labelledby="sections-heading">
        <div className="block-head">
          <h2 id="sections-heading" className="block-title">
            Browse by section
          </h2>
          <p className="block-sub">Jump straight to what you care about.</p>
        </div>

        <ul className="tiles">
          {CATEGORIES.map((c, i) => (
            <li key={c.id}>
              <Link to={`/news/${c.id}`} className="tile">
                <span className="tile-num">{String(i + 1).padStart(2, "0")}</span>
                <span className="tile-label">{c.label}</span>
                <span className="tile-blurb">{c.blurb}</span>
                <ArrowRight className="tile-arrow" width={18} height={18} />
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
