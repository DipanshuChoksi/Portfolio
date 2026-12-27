# Portfolio — OpenCode Agent Guide

Personal portfolio website for Dipanshu Choksi (Backend & AI Software Engineer), built with Next.js App Router, TypeScript, and Tailwind CSS v4.

## Developer Commands (root)

| Command | Does |
|---------|------|
| `npm run dev` | Start Next.js dev server at http://localhost:3000 |
| `npm run build` | Run Next.js production build |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run format:check` | Check Prettier formatting |
| `npm run format:write` | Auto-format with Prettier |


## Architecture Overview

- **Entry point**: `app/layout.tsx` (Next.js App Router root). Sets `metadataBase` and SEO metadata, wraps with `ThemeProvider` (`next-themes`), and renders `Toaster` (`sonner`) and Vercel `Analytics`.
- **Social & Favicon Assets**: `app/opengraph-image.png` (1200×630) and `app/icon.png` (64×64) are served automatically by Next.js App Router.
- **Public Pages** (`app/(main)/`):
  - `page.tsx` — Homepage rendering `Hero`, `Experience`, `Projects`, `Achievements`, `Skills`, `About`, `Education`, and `Certifications` wrapped in `Reveal` scroll animations.
  - `connect/page.tsx` — Contact form (`POST /api/contact`), direct email card with copy-to-clipboard, and social links.
  - `layout.tsx` — Shared `Header` and `Footer`.
- **API Routes** (`app/api/`):
  - `contact/route.ts` — `POST` handler using `nodemailer` and SMTP env vars to send contact form submissions to `dipanshuchoksi@gmail.com`.
- **Content & Assets**:
  - All portfolio copy, navigation links (`navLinks`), experience, projects, achievements, skills, and education live in `consts/index.ts`.
  - Static assets live under `public/` (`documents/Resume_Dipanshu_Choksi.pdf`, `certificates/`, `icons/`, `images/`, `projects/`).

## High-Signal Conventions

- **Styling**: Tailwind CSS v4 (`styles/globals.css`), `cn()` helper in `lib/utils.ts`.
- **Hover Underlines**: Links use `.nav-link-underline` (defined in `styles/globals.css`) for animated underline transitions; active nav items add `.active`.
- **Empty Links**: Project, achievement, and certification links that are empty, `"#"`, or `"/#"` are hidden.
- **Scroll & Motion**: `Reveal` (`components/shared/reveal.tsx`) handles one-time `IntersectionObserver` entrance animations.

## Directory Ownership

| Directory / File | Purpose |
|------------------|---------|
| `app/layout.tsx` | Root layout, metadata, `ThemeProvider`, `Toaster`, `Analytics` |
| `app/(main)/` | Public pages (`page.tsx`, `connect/page.tsx`, `layout.tsx`) |
| `app/api/contact/` | `POST /api/contact` SMTP email handler (`nodemailer`) |
| `components/sections/` | Homepage sections (`hero`, `about`, `experience`, `projects`, `achievements`, `skills`, `education`, `certifications`) and their exported TypeScript interfaces |
| `components/layout/` | `header.tsx`, `footer.tsx`, `mobile-nav.tsx`, `settings-menu.tsx` |
| `components/shared/` | `reveal.tsx`, `hero-spotlight.tsx`, `theme-provider.tsx`, `typewriter-role.tsx` |
| `components/ui/` | Reusable UI primitives (`button.tsx`, `navigation-menu.tsx`, `sheet.tsx`) |
| `consts/index.ts` | All static portfolio content & `navLinks` |
| `lib/utils.ts` | `cn()` classname utility |
| `hooks/` | `useIntersectionOberver.tsx` for active section tracking |
| `public/` | Organized assets: `certificates/`, `documents/`, `icons/`, `images/`, `projects/` |
