// Local development only: makes `npm start` serve /api/news the same way Vercel does in production.
// Put NEWS_API_KEY=your_key in a .env file (no REACT_APP_ prefix needed).
module.exports = function setupProxy(app) {
  app.get("/api/news", require("../api/news"));
};
