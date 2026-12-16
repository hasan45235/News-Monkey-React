import { useCallback, useEffect, useRef, useState } from "react";

const API_KEY = process.env.REACT_APP_API_KEY;
const PAGE_SIZE = 20;

// Drop articles NewsAPI has removed or that have no usable title/link.
const isUsable = (a) =>
  a && a.url && a.title && a.title !== "[Removed]" && !a.title.includes("[Removed]");

/**
 * Loads top headlines for a category with "load more" pagination.
 * status: "loading" | "ready" | "error"
 */
export default function useNews(category, { pageSize = PAGE_SIZE } = {}) {
  const [articles, setArticles] = useState([]);
  const [status, setStatus] = useState("loading");
  const [error, setError] = useState("");
  const [loadingMore, setLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [total, setTotal] = useState(0);

  const page = useRef(1);
  const busy = useRef(false);
  const seen = useRef(new Set());
  const controller = useRef(null);

  const fetchPage = useCallback(
    async (pageNumber, signal) => {
      if (!API_KEY) {
        throw new Error(
          "No API key found. Add REACT_APP_API_KEY to a .env file and restart the dev server."
        );
      }
      const url =
        `https://newsapi.org/v2/top-headlines?country=us&category=${category}` +
        `&pageSize=${pageSize}&page=${pageNumber}&apiKey=${API_KEY}`;
      const res = await fetch(url, { signal });
      const data = await res.json();
      if (data.status !== "ok") {
        const err = new Error(data.message || "The news service returned an error.");
        err.code = data.code;
        throw err;
      }
      return data;
    },
    [category, pageSize]
  );

  const load = useCallback(async () => {
    controller.current?.abort();
    controller.current = new AbortController();
    const { signal } = controller.current;

    page.current = 1;
    seen.current = new Set();
    busy.current = true;
    setStatus("loading");
    setError("");
    setHasMore(true);

    try {
      const data = await fetchPage(1, signal);
      const fresh = data.articles.filter(isUsable);
      fresh.forEach((a) => seen.current.add(a.url));
      setArticles(fresh);
      setTotal(data.totalResults);
      setHasMore(data.articles.length === pageSize && data.articles.length < data.totalResults);
      page.current = 2;
      setStatus("ready");
    } catch (e) {
      if (e.name === "AbortError") return;
      setError(e.message);
      setStatus("error");
    } finally {
      busy.current = false;
    }
  }, [fetchPage, pageSize]);

  const loadMore = useCallback(async () => {
    if (busy.current || !hasMore || status !== "ready") return;
    busy.current = true;
    setLoadingMore(true);
    try {
      const data = await fetchPage(page.current, controller.current?.signal);
      const fresh = data.articles.filter((a) => isUsable(a) && !seen.current.has(a.url));
      fresh.forEach((a) => seen.current.add(a.url));
      setArticles((prev) => [...prev, ...fresh]);
      page.current += 1;
      setHasMore(data.articles.length === pageSize);
    } catch (e) {
      if (e.name === "AbortError") return;
      // Free NewsAPI plans cap results (e.g. at 100) — treat any paging error as "no more".
      setHasMore(false);
    } finally {
      busy.current = false;
      setLoadingMore(false);
    }
  }, [fetchPage, hasMore, pageSize, status]);

  useEffect(() => {
    load();
    return () => controller.current?.abort();
  }, [load]);

  return { articles, status, error, loadingMore, hasMore, total, loadMore, retry: load };
}
