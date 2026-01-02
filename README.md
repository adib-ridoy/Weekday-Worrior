# EJS Day Type Demo

A tiny Express + EJS app that renders a different message depending on whether today is a weekday or the weekend.

## What it does
- Uses a middleware to classify the current day as weekend vs weekday.
- Renders an EJS view showing the day type and a matching message.

## Tech stack
- Node.js + Express (ES modules)
- EJS templating
- URL-encoded parser via `express.urlencoded` (currently unused but ready for form posts)

## Setup
1. Install dependencies
   ```bash
   npm install
   ```
2. Run the app
   ```bash
   node index.js   # or nodemon index.js
   ```
3. Visit http://localhost:3000

## How it works
- Middleware `getDayMessage` runs before routes, checks `new Date().getDay()`, and sets `day`/`message` for the request.
- `GET /` renders `views/index.ejs` using those values (`dayType`, `advice`).

## Files
- `index.js` – main implementation with middleware and `index.ejs` rendering.
- `solution.js` – alternate reference that renders 
- `views/index.ejs` – template showing the day type and advice.

## Notes
- Default port is `3000`; change the `port` constant in `index.js` if needed.
- The provided middleware stores `day`/`message` in module-level variables; for concurrent safety you could store them on `res.locals` instead.
