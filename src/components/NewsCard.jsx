import React, { useState } from "react";
import { ArrowUpRight } from "./Icons";
import { cleanTitle, timeAgo } from "../lib/format";

const stripHtml = (s = "") => s?.replace(/<[^>]*>/g, "")?.replace(/\s+/g, " ").trim();

function Media({ src, source }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    const initial = (source || "N").trim().charAt(0).toUpperCase();
    return (
      <div className="card-media card-media--empty" aria-hidden="true">
        <span>{initial}</span>
      </div>
    );
  }

  return (
    <div className="card-media">
      <img
        src={src}
        alt=""
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
      />
    </div>
  );
}

export default function NewsCard({ article, featured = false }) {
  const source = article.source?.name || "Unknown source";
  const title = cleanTitle(article.title, source);
  const description = stripHtml(article.description);
  const when = timeAgo(article.publishedAt);

  return (
    <article className={`card${featured ? " card--featured" : ""}`}>
      <Media src={article.urlToImage} source={source} />

      <div className="card-body">
        <p className="card-meta">
          <span className="card-source">{source}</span>
          {when && <span className="card-time">{when}</span>}
        </p>

        <h3 className="card-title">
          <a
            href={article.url}
            target="_blank"
            rel="noopener noreferrer"
            className="card-link"
          >
            {title}
            <span className="sr-only"> (opens {source} in a new tab)</span>
          </a>
        </h3>

        {description && <p className="card-desc">{description}</p>}

        <span className="card-cta" aria-hidden="true">
          Read on {source} <ArrowUpRight width={15} height={15} />
        </span>
      </div>
    </article>
  );
}

export function CardSkeleton({ featured = false }) {
  return (
    <div className={`card card--skeleton${featured ? " card--featured" : ""}`} aria-hidden="true">
      <div className="card-media skeleton" />
      <div className="card-body">
        <div className="skeleton line line--short" />
        <div className="skeleton line line--title" />
        <div className="skeleton line line--title line--90" />
        <div className="skeleton line" />
        <div className="skeleton line line--70" />
      </div>
    </div>
  );
}
