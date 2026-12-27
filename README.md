Add the Google app password before pushing it.

# Portfolio — Dipanshu Choksi

A clean, fast, single-page developer portfolio built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**.

## Sections

- **Hero** — Introduction, role, resume download (`/Resume_Dipanshu_Choksi.pdf`), and 2025 hackathon podium highlights
- **Experience** — Software Engineering Intern at Amitaujas LLP (Hire Comfort & TinyAdds)
- **Projects** — Featured and secondary engineering projects with tech stack tags and links
- **Achievements** — Hackathon podium finishes with linked certificate previews
- **Skills & Technologies** — Categorized backend, frontend, database, and tooling stack
- **About** — Engineering philosophy and background
- **Education & Certifications** — Academic background and technical certifications

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4, `next-themes` (light/dark mode)
- **UI & Notifications**: Lucide icons, `sonner` toasts

## Getting Started

```bash
# Install dependencies
npm install

# Start development server at http://localhost:3000
npm run dev
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start Next.js development server |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run format:check` | Check Prettier formatting |
| `npm run format:write` | Auto-format with Prettier |

## Project Structure

```
app/
  (main)/
    layout.tsx        # Header & Footer layout
    page.tsx          # Homepage
  layout.tsx          # Root layout, theme provider & toaster
components/           # Section and UI components
consts/index.ts       # Portfolio content & navigation links
interfaces/           # TypeScript interfaces
lib/utils.ts          # Classname utility (cn)
public/               # Static assets, resume PDF & certificate images
styles/globals.css    # Global styles & animations
```
