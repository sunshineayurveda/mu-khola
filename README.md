# MU-KHOLA & Addict Beat — Landing Page

A fast, mobile-first Hindi landing page for **MU-KHOLA (60 Veg Capsules)** and **Addict Beat Liquid Spray (50ml)** built with pure static HTML, CSS, and vanilla JavaScript.

## Features

- **Scrolling Top Offer Bar**: Sticky news-ticker marquee highlighting the discount offer and all-India Cash on Delivery availability.
- **Auto-Scrolling Hero Banner**: Responsive 1:1 promotional banner carousel with touch swipe support and pagination dots.
- **Customer Video & Photo Reviews**:
  - 4 verified customer video testimonials with lightbox playback modal and mobile back-button history support.
  - 8 customer photo reviews in a smooth, continuous auto-scrolling showcase with click-to-zoom lightbox.
- **Quick WhatsApp Order Form & Offer Timer**: 1-hour auto-resetting countdown timer paired with an instant WhatsApp order builder (Name, Mobile Number, Full Address, and Product Selection).
- **Product Showcase**: Combo Pack, MU-KHOLA Capsules, and Addict Beat Spray cards displaying MRP, Advance Payment discount pricing, and Cash on Delivery pricing.
- **Benefits, How to Use & FAQ**: Clear 4-point benefits grid, 3-step usage guide, and interactive FAQ accordion.
- **Smart Media Loading**: High-priority hero banner preload, deferred background image warming (`requestIdleCallback` with `saveData` support), on-intent video prefetching, and HTTP range (`206 Partial Content`) streaming via `server.js`.

## Tech Stack

- **Frontend**: HTML5, CSS3, Vanilla JavaScript (zero build dependencies)
- **Local Server**: Zero-dependency Node.js static & media-streaming server (`server.js`)
- **Deployment**: GitHub Actions workflow included for GitHub Pages (`.github/workflows/deploy.yml`)

## Project Structure

```text
.
├── index.html                  # Main landing page markup
├── style.css                   # Responsive styling and animations
├── script.js                   # Content data, carousels, order form, modals & preloader
├── server.js                   # Zero-dependency Node.js server with HTTP Range & caching
├── package.json                # Dev, start, build, and lint scripts
├── assets/                     # Optimized review videos, thumbnails & banners
├── images/                     # Product studio photography
├── .nojekyll                   # Bypass Jekyll processing on GitHub Pages
└── .github/workflows/deploy.yml# Automated GitHub Pages deployment workflow
```

## Running Locally

**Prerequisites:** Node.js 18+

1. Clone the repository:
   ```bash
   git clone <your-repo-url>
   cd <repo-folder>
   ```

2. Start the server (defaults to port `3000`):
   ```bash
   npm start
   ```

3. Open in your browser:
   ```text
   http://localhost:3000
   ```

## Validation

Run syntax checks for `script.js` and `server.js`:

```bash
npm run lint
```

## GitHub Pages Deployment

The repository includes `.github/workflows/deploy.yml` and `.nojekyll`. Pushing to the `main` or `master` branch automatically packages `index.html`, `style.css`, `script.js`, `assets/`, and `images/` and deploys them to GitHub Pages.

1. Go to your GitHub repository **Settings → Pages**.
2. Set **Source** to **GitHub Actions**.
3. Push changes to `main` (or trigger the workflow manually from the **Actions** tab).
