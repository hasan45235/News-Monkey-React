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
   REACT_APP_API_KEY=your_newsapi_key_here
   ```
3. Install and start:
   ```
   npm install
   npm start
   ```

## Scripts

- `npm start` runs the dev server on http://localhost:3000
- `npm run build` creates a production build in `build/`

## Note on NewsAPI

NewsAPI's free Developer plan is meant for development: it generally only answers requests that come from
`localhost`, and it caps how many results you can page through. For a public deployment you'll want a paid
plan, a different news API, or a tiny server-side proxy that keeps your key private.
