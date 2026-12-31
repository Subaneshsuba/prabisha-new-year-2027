# PRABISHA — A Grand New Year 2027 Experience ❤️

A luxury, cinematic, multi-page romantic New Year 2027 surprise website dedicated to **PRABISHA**, created with love by **SUBANESH**.

Built with **React**, **Vite**, **React Router DOM**, **Framer Motion**, **Lucide React**, **canvas-confetti**, and bespoke **Canvas / CSS 3D** motion graphics.

---

## Chapters (8 Cinematic Pages)

| # | Route | Experience |
|---|-------|-----------|
| I | `/` | **The Secret Invitation** — glowing golden star, 3D animated gift box, golden light burst & music trigger |
| II | `/countdown` | **The Cinematic Countdown** — live real-time countdown to Jan 1, 2027 (auto-switches to the grand 2027 celebration at midnight or after New Year, plus a preview toggle) |
| III | `/celebration` | **A Grand Celebration** — midnight sky with realistic Canvas fireworks, drifting rose petals, and interactive bursts |
| IV | `/message` | **A Little Message For You** — 3D golden wax-sealed envelope revealing the Tanglish letter with typewriter animation |
| V | `/special` | **Things That Make You Special** — 5 luxury gold-bordered glassmorphism cards with scroll reveals |
| VI | `/wishes` | **My 2027 Wishes For You** — 6 animated golden wish cards |
| VII | `/promise` | **A Special Promise For 2027** — emotional sanctuary with a luminous golden star and drifting heart particles |
| VIII | `/finale` | **The Grand Finale** — staged dark-to-gold reveal, golden heart, grand fireworks, confetti, petals, signature & replay |

---

## Personalization

All names, dates, music configuration, Tanglish messages, cards, wishes, and finale copy live in a single file:

```
src/config/siteConfig.js
```

### Custom Background Music
By default, the site includes a warm, lush **Web Audio API cinematic ambient piano & string pad synthesizer** (`src/utils/romanticAudio.js`) so there are zero missing assets. It starts **only** after the visitor interacts (clicks *Unwrap Your Surprise* or the Music Player).

To use your own royalty-free `.mp3` track:
1. Drop the file into `src/assets/music/romantic-theme.mp3`.
2. In `src/config/siteConfig.js`, uncomment the import and assign it to `audio.customTrackUrl`.

---

## Installation & Commands

```bash
# Install dependencies
npm install

# Start local development server
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview
```

---

## Deploy to Vercel

1. Push this project to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import your repository.
3. Vercel automatically detects **Vite**:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Click **Deploy**.

`vercel.json` is already included with SPA rewrite rules so all 8 React Router paths work seamlessly on direct visits and refreshes.

---

**With Love, SUBANESH ❤️**
