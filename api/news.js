// Vercel serverless function: GET /api/news?category=technology&page=1&pageSize=20
//
// The browser calls this endpoint instead of NewsAPI directly. That keeps the API key
// private on the server (NEWS_API_KEY, no REACT_APP_ prefix) and avoids NewsAPI's
// "corsNotAllowed" error, which only affects requests made from a browser.

const CATEGORIES = [
  "general",
  "business",
  "technology",
  "science",
  "health",
  "sports",
  "entertainment",
];

const clampInt = (value, fallback, min, max) => {
  const n = parseInt(value, 10);
  if (Number.isNaN(n)) return fallback;
  return Math.min(Math.max(n, min), max);
};

module.exports = async function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ status: "error", message: "Method not allowed." });
  }

  const key = process.env.NEWS_API_KEY;
  if (!key) {
    return res.status(500).json({
      status: "error",
      message: "The server is missing NEWS_API_KEY. Add it in your environment variables.",
    });
  }

  const category = req.query.category || "general";
  if (!CATEGORIES.includes(category)) {
    return res.status(400).json({ status: "error", message: "Unknown category." });
  }

  const params = new URLSearchParams({
    country: "us",
    category,
    page: String(clampInt(req.query.page, 1, 1, 100)),
    pageSize: String(clampInt(req.query.pageSize, 20, 1, 50)),
  });

  try {
    const upstream = await fetch(`https://newsapi.org/v2/top-headlines?${params}`, {
      headers: { "X-Api-Key": key },
    });
    const data = await upstream.json();

    // Cache good responses at Vercel's edge for 5 minutes so repeat visits don't burn the daily quota.
    if (upstream.ok) {
      res.setHeader("Cache-Control", "s-maxage=300, stale-while-revalidate=600");
    }
    return res.status(upstream.status).json(data);
  } catch (e) {
    return res
      .status(502)
      .json({ status: "error", message: "Couldn't reach the news service. Please try again." });
  }
};
