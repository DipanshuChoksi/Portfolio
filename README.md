Add the Google app password before pushing it.

# Portfolio — Dipanshu Choksi

A clean, fast, single-page developer portfolio built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**.

## Sections

- **Hero** — Introduction, role, resume link (`/documents/Resume_Dipanshu_Choksi.pdf`), and actions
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
    connect/page.tsx  # Contact page (POST /api/contact)
    layout.tsx        # Header & Footer layout
    page.tsx          # Homepage
  api/contact/        # SMTP email handler (nodemailer)
  layout.tsx          # Root layout, theme provider & toaster
components/
  sections/           # Homepage sections & exported TypeScript interfaces
  layout/             # header, footer, mobile-nav, settings-menu
  shared/             # reveal, hero-spotlight, theme-provider, typewriter-role
  ui/                 # Reusable UI primitives (button, navigation-menu, sheet)
consts/index.ts       # Portfolio content & navigation links
hooks/                # useIntersectionOberver for active section tracking
lib/utils.ts          # Classname utility (cn)
public/
  certificates/       # Hackathon & course certificates
  documents/          # Resume PDF
  icons/              # Social SVG icons
  images/             # Portrait & placeholder images
  projects/           # Project screenshots
styles/globals.css    # Global styles, theme tokens & animations
```
