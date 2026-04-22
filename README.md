# Aufbau Collaborative Website

Modern, glassmorphism-style construction & architecture website built with Next.js 15, TypeScript, Tailwind CSS, and Framer Motion.

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Animations**: CSS animations + Intersection Observer
- **Icons**: Lucide React
- **Fonts**: Cormorant Garamond (display) + Barlow / Barlow Condensed (body)
- **Images**: All images included in `/public/images/`

## Pages

| Route | Description |
|---|---|
| `/` | Homepage — Hero, stats, services, projects banner, why-us, CTA |
| `/about` | About us, mission/vision, services detail |
| `/projects` | Projects hub — category selection + gallery preview |
| `/projects/design` | Architecture & design projects |
| `/projects/construction` | Construction projects gallery |
| `/contact` | Contact form + email signature |

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Production Build

```bash
npm run build
npm start
```

## Deploy to Vercel

1. Push to GitHub
2. Go to [vercel.com](https://vercel.com) → New Project
3. Import your GitHub repo
4. Click **Deploy** — no config needed, Vercel auto-detects Next.js

OR use Vercel CLI:
```bash
npm i -g vercel
vercel
```

## Contact Info Configured

- **Address**: 3rd Floor, Indigo Mall, 125 Stadium Road, Port Harcourt, Nigeria
- **Phone 1**: +234 814 013 8491
- **Phone 2**: +234 703 492 6494
- **Email**: kelechiokwulehie@aufbaucollaborative.com
- **Website**: aufbaucollaborative.com

## Customization

- **Colors**: Edit CSS variables in `app/globals.css` (`:root` block)
- **Images**: Replace files in `public/images/` — keep same filenames
- **Content**: Update text in each page file under `app/`
- **Contact Form**: Connect to [Formspree](https://formspree.io) or [EmailJS](https://emailjs.com) in `app/contact/page.tsx`

