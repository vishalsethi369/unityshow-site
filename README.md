# Global Unity Movement — Next.js

> **One World. One Heart.**  
> A premium single-page landing site for the Global Unity Movement.

---

## Tech Stack

| Layer      | Choice                     |
|------------|----------------------------|
| Framework  | Next.js 14 (App Router)    |
| Styling    | Tailwind CSS v3            |
| Language   | TypeScript                 |
| Animations | CSS keyframes + transitions|
| Fonts      | System serif + sans stack  |

---

## Project Structure

```
/app
  layout.tsx          ← Root layout + metadata
  page.tsx            ← Assembles all section components

/components
  Nav.tsx             ← Sticky glassmorphism navigation
  Hero.tsx            ← Full-screen hero with animated world map
  LightTheWorld.tsx   ← Interactive map with live counter
  WhyUnity.tsx        ← Movement philosophy section
  Experience.tsx      ← Event experience cards
  UnityMessage.tsx    ← AI-style personal message generator
  Speakers.tsx        ← Speaker / voices grid
  Mosaic.tsx          ← 96-tile culture mosaic
  Partners.tsx        ← Partner logos + intake form
  Vision.tsx          ← Global expansion roadmap
  CTA.tsx             ← Final call-to-action with signup
  Footer.tsx          ← Minimal footer

  /ui
    SectionLabel.tsx  ← Reusable gold label
    GoldRule.tsx      ← Decorative gold divider line
    GumInput.tsx      ← Styled form input

  WorldMapSVG.tsx     ← Shared animated SVG world map

/hooks
  useScrollReveal.ts  ← IntersectionObserver reveal hook
  useCounter.ts       ← Shared live counter (module-level state)

/styles
  globals.css         ← Tailwind directives + custom CSS

/public
  (place hero-background.jpg here if using static image)
```

---

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Open in browser
open http://localhost:3000
```

---

## Production Build

```bash
npm run build
npm start
```

---

## Deploy

### Vercel (recommended — zero config)
```bash
npm i -g vercel
vercel
```

### Netlify
```bash
npm run build
# Upload the .next folder or connect your Git repo
```

### Cloudflare Pages
```bash
# Build command:   npm run build
# Output dir:      .next
# Framework:       Next.js
```

---

## Customisation Guide

| What                   | Where                              |
|------------------------|------------------------------------|
| Movement name / copy   | Each component's constant array    |
| Color palette          | `tailwind.config.ts` → `colors`    |
| Animations             | `styles/globals.css` → `@keyframes`|
| Speaker data           | `components/Speakers.tsx` → `SPEAKERS` |
| Experience cards       | `components/Experience.tsx` → `CARDS`  |
| Roadmap cities         | `components/Vision.tsx` → `STEPS`      |
| Counter start value    | `hooks/useCounter.ts` → `INITIAL`      |
| AI message templates   | `components/UnityMessage.tsx` → `TEMPLATES` |

---

## Environment Variables

No environment variables are required for the base site.

To connect a real backend (email signup, CRM, etc.), add to `.env.local`:

```env
NEXT_PUBLIC_API_URL=https://your-api.com
```

---

## Credits

Founded by **Vishal Sethi**  
Built with Next.js · Tailwind CSS · TypeScript
