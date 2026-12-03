# HackAstra

HackAstra is a Next.js portal for the **HACKASTRA VibeCoding Hackathon** — a student technology festival for Classes 6–12 (ages 12–18). The site covers hackathon details, eligibility, bootcamp, volunteer opportunities, rules, FAQ, judging, builder guide, resources, sponsors/partners, team, and contact.

## Tech Stack

- **Next.js 16** (App Router)
- **React 19**
- **TypeScript**
- **Tailwind CSS 4**
- **Lucide React** icons

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint |

## Project Structure

```
src/
  app/               # App Router pages and layouts
    (portal)/        # Portal route group (shared Navbar + Footer)
  components/
    portal/          # Page sections (Hero, About, Hackathon, etc.)
    shared/          # Reusable UI components
  lib/               # Site configuration and utilities
public/
  brand/             # Brand assets and sponsor logos
```

## Configuration

Key site settings (navigation links, registration, survey, and contact info) live in `src/lib/site-config.ts`.

- Survey CTA: `https://forms.gle/PXZHoJQvY3HaHpRa8`
- Contact: `baibhavdas14@gmail.com` / `9007592583`

## Deployment

This project is deployed with **Cloudflare Pages**.

Build settings:

- **Framework preset:** Next.js
- **Build command:** `npm run build`
- **Build output directory:** `.next`
- **Node version:** 20+

Connect the GitHub repository (`Baibhav-py/HackAstra`) to Cloudflare Pages and Cloudflare will build and deploy on every push to `main`. See the [Cloudflare Pages docs](https://developers.cloudflare.com/pages/) for more details.
