# SHRAA — Rooted in Nature.
### Organic & Botanical Skincare E-Commerce Web Application

A premium, SEO-optimized, full-stack organic skincare e-commerce platform built with **HTML, Tailwind CSS, Vanilla JS, Node.js, Express, and SQLite**.

---

## Brand Identity
- **Brand Name:** SHRAA
- **Tagline:** *Rooted in Nature.*
- **Palette:** Forest Green (`#1B3B2B`), Warm Ivory (`#FAF6EE`), Muted Gold (`#C4A46B`)
- **Logo:** Custom Sanskrit/Devanagari-inspired wordmark + botanical lotus emblem stored in [`public/assets/shraa-logo.svg`](public/assets/shraa-logo.svg) and [`public/assets/shraa-logo-light.svg`](public/assets/shraa-logo-light.svg)

---

## Default Credentials
- **Admin:** `admin@gmail.com` / `admin@123` (Access: `/admin`)
- **Demo Customer:** `priya@shraa.in` / `Nature@123` (Access: `/account`)
- **Promo Codes:** `NATURE10` or `SHRAA10` (10% off at checkout)

---

## Features
- **E-Commerce Storefront:** 7 categories (Natural Face Wash, Organic Moisturisers, Face Serums & Oils, Natural Soaps, Body Care Products, Herbal Skincare Products, Skincare Gift Sets), 16 richly seeded botanical formulations, live search modal, filtering (category, skin type, max price, sort), quick-view modal, slide-over shopping bag drawer, full cart & checkout with order confirmation, customer reviews.
- **Auth & Security:** User registration (Name, Email, Contact, Address, Password securely hashed with `bcryptjs`), login, profile management, order history, HTTP-only sessions, Helmet security headers, parameterised SQLite queries.
- **Admin Dashboard (`/admin`):** KPI overview, order management & status updates, product CRUD, SEO blog publishing & deletion, customer list, contact messages & newsletter subscribers.
- **SEO & Compliance:**
  - Server-side rendered meta title, description, keywords, canonical URLs, Open Graph, Twitter Cards, and JSON-LD structured data (`Organization`, `WebSite`, `BreadcrumbList`, `Product`, `BlogPosting`, `FAQPage`).
  - Dynamic `/sitemap.xml` and `/robots.txt` allowing legitimate search bots (`Googlebot`, `Bingbot`).
  - 5 original SEO-optimized journal articles covering all requested topics.
  - Legal & GDPR pages: `/terms-and-conditions`, `/privacy-policy`, `/cookie-policy`, `/gdpr-compliance`.
  - GDPR Cookie Consent Banner + granular Preferences Modal with backend consent audit logging.

---

## Local Setup

```bash
npm install
npm run build
npm start
```

Open `http://localhost:3000`.

---

## Deploy on Render

This project is pre-configured for **Render** with `render.yaml`, `Procfile`, `/health` check endpoint, `PORT` binding on `0.0.0.0`, and zero-native-compilation SQLite (`sql.js`).

1. Push this repository to GitHub/GitLab.
2. On [Render](https://render.com), click **New → Blueprint** (or **New → Web Service**).
3. Connect the repository. Render will automatically detect `render.yaml` with:
   - **Build Command:** `npm install && npm run build`
   - **Start Command:** `npm start`
   - **Health Check Path:** `/health`
   - **Environment Variables:** `NODE_ENV=production`, `SESSION_SECRET` (auto-generated), `DB_PATH=./data/shraa.sqlite`
4. Click **Apply / Deploy**. Your database auto-initializes and seeds idempotently on first boot.
