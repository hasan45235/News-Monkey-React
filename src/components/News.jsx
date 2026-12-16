import React, { useMemo, useState } from "react";
import NewsCard, { CardSkeleton } from "./NewsCard";
import StateMessage from "./StateMessage";
import { Refresh, Search } from "./Icons";
import useNews from "../hooks/useNews";
import useInView from "../hooks/useInView";
import useDocumentTitle from "../hooks/useDocumentTitle";
import { getCategory } from "../lib/categories";
import { todayLong } from "../lib/format";

export default function News({ category }) {
  const meta = getCategory(category);
  const { articles, status, error, loadingMore, hasMore, loadMore, retry } = useNews(category);
  const [query, setQuery] = useState("");

  useDocumentTitle(meta?.label);

  const q = query.trim().toLowerCase();
  const visible = useMemo(
    () =>
      q
        ? articles.filter(
            (a) =>
              a.title?.toLowerCase().includes(q) ||
              a.description?.toLowerCase().includes(q) ||
              a.source?.name?.toLowerCase().includes(q)
          )
        : articles,
    [articles, q]
  );

  const sentinel = useInView(loadMore, {
    enabled: status === "ready" && hasMore,
    watch: articles.length,
  });

  const [lead, ...rest] = visible;

  return (
    <main id="main" className="container page">
      <header className="page-head">
        <p className="eyebrow">{todayLong()}</p>
        <h1 className="page-title">{meta?.label}</h1>
        <p className="page-sub">{meta?.blurb}</p>

        <label className="filter">
          <Search width={18} height={18} />
          <span className="sr-only">Filter loaded stories</span>
          <input
            type="search"
            placeholder="Filter stories by keyword or source"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            disabled={status !== "ready"}
          />
        </label>
      </header>

      {status === "loading" && (
        <div className="grid" aria-busy="true" aria-label="Loading stories">
          <CardSkeleton featured />
          {Array.from({ length: 6 }, (_, i) => (
            <CardSkeleton key={i} />
          ))}
        </div>
      )}

      {status === "error" && (
        <StateMessage
          title="We couldn't load the news"
          action={
            <button type="button" className="btn btn--primary" onClick={retry}>
              <Refresh width={16} height={16} /> Try again
            </button>
          }
        >
          {error}
        </StateMessage>
      )}

      {status === "ready" && articles.length === 0 && (
        <StateMessage title="Nothing here right now">
          There are no headlines in this section at the moment. Check back a little later.
        </StateMessage>
      )}

      {status === "ready" && articles.length > 0 && visible.length === 0 && (
        <StateMessage
          title={`No stories match “${query.trim()}”`}
          action={
            hasMore ? (
              <button type="button" className="btn" onClick={loadMore} disabled={loadingMore}>
                Load more stories
              </button>
            ) : null
          }
        >
          Try a different keyword, or clear the filter to see everything loaded so far.
        </StateMessage>
      )}

      {status === "ready" && visible.length > 0 && (
        <>
          <div className="grid">
            <NewsCard article={lead} featured={!q} />
            {rest.map((a) => (
              <NewsCard key={a.url} article={a} />
            ))}
            {loadingMore &&
              Array.from({ length: 3 }, (_, i) => <CardSkeleton key={`s${i}`} />)}
          </div>

          {hasMore ? (
            <div ref={sentinel} className="sentinel" aria-hidden="true" />
          ) : (
            <p className="end-note">You're all caught up. That's every headline for now.</p>
          )}
        </>
      )}
    </main>
  );
}
