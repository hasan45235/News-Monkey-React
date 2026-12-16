# News Monkey

A clean, ad-free reader for top US headlines. Built with React and NewsAPI.

- Seven sections: Top Stories, Business, Technology, Science, Health, Sports, Entertainment
- Lead story plus card grid, infinite scroll, and keyword/source filtering
- Light and dark themes (remembers your choice)
- Stories open on the publisher's own site

## Run it locally

1. Get a free key from [newsapi.org](https://newsapi.org).
2. Copy `.env.example` to `.env` and put your key in it:
   ```
   NEWS_API_KEY=your_newsapi_key_here
   ```
3. Install and start:
   ```
   npm install
   npm start
   ```

## Scripts

- `npm start` runs the dev server on http://localhost:3000
- `npm run build` creates a production build in `build/`

## How the API key is kept private

The browser never talks to NewsAPI directly. It calls `/api/news` (see `api/news.js`), a small serverless
function that adds the key on the server. This keeps the key out of the site's JavaScript and avoids NewsAPI's
"corsNotAllowed" error, which blocks browser requests on the free Developer plan.

- **Locally:** `npm start` serves `/api/news` through `src/setupProxy.js`, reading `NEWS_API_KEY` from `.env`.
- **On Vercel:** add an environment variable named exactly `NEWS_API_KEY` (no `REACT_APP_` prefix) and redeploy.
