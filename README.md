# Loomline — From factory paperwork to EU-compliant Digital Product Passports (prototype)

Loomline turns a Bangladeshi garment factory's Bangla and English paperwork into a verified EU Digital Product Passport (DPP), then lists the order's fabric offcuts for recyclers.

This repository is the **static frontend prototype** for AETHERMIND 2026, Round 1. It has no backend, database or AI code: every screen uses the same sample data (order PO-2026-0412, 12,000 cotton T-shirts for a buyer in Germany), and all actions are simulated in the browser.

## What's inside

17 screens, linked as a clickable prototype:

| Area | Screens |
| --- | --- |
| Entry | A1 Landing page · A2 Sign in and choose role |
| Exporter (desktop-first) | E1 Orders dashboard · E2 New order · E3 Order workspace · E4 Document review · E5 Readiness report · E6 Chemical check · E7 Label check (mobile) · E8 Footprint estimate · E9 Preview and publish · E10 Create waste lot |
| Supplier (mobile-first, Bangla) | S1 Requests · S2 Upload documents · S3 Sharing permissions |
| Public | X1 Public passport (opened from the QR code) |
| Recycler | R1 Offcut marketplace |

**Demo path** (the floating bar at the bottom walks through it): S2 supplier uploads in Bangla → E4 fields extracted and confirmed → E6 restricted chemical flagged and replaced → E5 readiness rises from 72% to 100% → E9 publish → X1 passport opened by QR.

Things that respond: confirming and editing extracted fields, replacing the flagged chemical, requesting a renewed certificate, accepting a warning with a note, the label camera check, the live footprint calculator, per-field public/private toggles, publishing, a real QR code, JSON-LD export, listing a waste lot and sending a purchase request. The readiness score, stepper, order status and flags update everywhere. Progress is kept in `localStorage`; use **Reset demo data** in the landing page footer to start again.

Exporter screens have an EN / বাং toggle for the main navigation; the supplier app is Bangla first with an English toggle.

## Run it locally

No build step and no dependencies. Any static file server works:

```bash
npx serve .            # or: python3 -m http.server 8080
```

Then open the printed address (for example http://localhost:3000). Opening `index.html` directly from disk also works in most browsers.

## Deploy

It is a plain static site, so any static host works.

**GitHub Pages**
1. Push this folder to a public GitHub repository (files at the repository root).
2. Repository → Settings → Pages → Source: *Deploy from a branch* → Branch `main`, folder `/ (root)` → Save.
3. The site appears at `https://<your-user>.github.io/<repo-name>/` after a minute.

**Netlify / Vercel / Cloudflare Pages**: import the repository, leave the build command empty and set the output (publish) directory to `.` (the root). Netlify Drop also accepts the folder or the zip directly.

## Project structure

```
index.html                  entry point, loads fonts and scripts
css/styles.css              design tokens, components, layouts, motion, responsive rules
js/data.js                  sample data (order, suppliers, documents, fields, chemicals, checks, lots)
js/ui.js                    state, icons, shared components (chips, readiness ring, stepper, shells, toasts, modal, QR)
js/screens-exporter.js      E1–E10
js/screens-supplier.js      S1–S3
js/screens-public.js        A1, A2, X1, R1
js/app.js                   hash router (#e4, #x1 …), event handling, animations, demo bar
js/vendor/qrcode.js         qrcode-generator 1.4.4 by Kazuhiko Arase (MIT)
```

Each screen has its own URL hash, so you can link straight to it: `#s2`, `#e4`, `#e6`, `#e5`, `#e9`, `#x1`, and so on.

## Design notes

- One deep "neel" indigo accent (Bengal indigo dye) for actions; green, amber and red only for status.
- A dashed running-stitch line (kantha) is the visual thread: stepper, dividers, passport label, landing illustration.
- Type: Schibsted Grotesk (headings), Inter (body), Noto Sans Bengali (Bangla), Instrument Serif (passport label). Loaded from Google Fonts.
- Motion: page fade-and-rise with staggered cards, animated readiness rings and counters, scanning line while a document is "read", skeleton loaders, stamp on publish, timeline reveal on the passport. All of it switches off under `prefers-reduced-motion`.
- Responsive: desktop sidebar collapses into a drawer below 1024 px; tables stack into labelled rows on phones; supplier and passport screens are phone-width columns that centre on desktop.

## Data and names

All companies, people, certificate numbers and figures are fictional sample data. Footprint factors and prices are illustrative placeholders for the prototype. Regulatory references (EU REACH Annex XVII entry 46a on nonylphenol ethoxylates, ZDHC MRSL, EU Textile Labelling Regulation 1007/2011) are real and should be re-checked before any claims are made to users.
