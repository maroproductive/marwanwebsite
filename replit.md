# Marwan Web Dev

A personal freelance web-development portfolio / landing page.

## Stack
- React 18 + TypeScript
- Vite 5
- Tailwind CSS 3
- Framer Motion (lazy-loaded below the fold)

## Running locally
```bash
npm install
npm run dev        # dev server on port 5000
npm run build      # production build
npm run preview    # preview production build
```

The workflow **Start application** runs `npm run dev` automatically in Replit.

## Project structure
```
src/
  App.tsx          # Navbar, Hero, and top-level layout
  main.tsx         # React entry point
  index.css        # Global styles + CSS keyframe animations
  lib/shared.tsx   # Shared constants (ACCENT colour, GlowButton, etc.)
  sections/
    BelowFold.tsx  # All sections below the hero (lazy-loaded)
```

## User preferences
