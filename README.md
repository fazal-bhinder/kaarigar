# KAARĪGAR — Indian Carpet Heritage

The homepage for **KAARĪGAR**, a luxury Indian handmade carpet heritage brand. Built as an editorial, cinematic web experience inspired by award-winning sites — every section is designed to feel intentional, craft-forward, and immersive.

---

## ✨ Features

### Cinematic Intro Sequence
A fullscreen video plays on load with the KAARĪGAR brand overlay and a saffron progress bar. When the video ends (or the user clicks to skip), the video smoothly shrinks from fullscreen into a portrait box on the left side of the screen, revealing the hero layout with the haveli background, brand tagline, and CTA.

### Interactive Carpet Grid
A 3×3 dynamic frame layout where hovering a cell expands it while others contract — powered by the custom `DynamicFrameLayout` component. Below the grid, an infinite CSS marquee scrolls heritage keywords.

### Hover-Reveal Traditions
Large typography list items ("Mughal Carpets", "Kashmiri Weaves", etc.) that reveal paired carpet photographs on hover with scale and rotation transitions.

### GSAP Horizontal Scroll
A 7-card editorial horizontal scroll track showing the carpet-making process. Each full-bleed card has alternating left/right layouts, animated stat counters, and massive background stage numbers. A centered progress indicator (`01 / 07`) tracks scroll position.

### Heritage Numbers
Monumental section with animated counters (requestAnimationFrame with easeOut), a 22vw watermark, and ornate SVG dividers above and below.

### Commission Teaser
Cinematic split layout — crimson panel with trellis pattern and staggered quote animation, ivory panel with vertical 4-step commission flow and dotted connector line.

---

## 🛠 Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| **Next.js** | 16.2.4 | App Router, SSR, routing |
| **React** | 19.2.4 | UI framework |
| **TypeScript** | ^5 | Type safety |
| **Tailwind CSS** | v4 | Utility-first styling with `@theme inline` |
| **Framer Motion** | ^11.18 | Entrance animations, hover states, layout transitions |
| **GSAP** | ^3.15 | ScrollTrigger horizontal scroll, counter animations |
| **Lenis** | ^1.3 | Smooth scroll with GSAP ticker integration |

---

## 🎨 Design System

### Colors (Mughal jewel-tone palette)
- **Crimson** `#8B1A1A` — primary accent, headlines on light sections
- **Saffron** `#D4890A` — interactive elements, rules, labels
- **Indigo** `#1A1A4E` — deep backgrounds
- **Ivory** `#F5ECD7` — light section backgrounds, body text on dark
- **Obsidian** `#0D0D0D` — primary dark background
- **Gold** `#E8B84B` — highlight accent

### Typography
- **Playfair Display** (400, 700, 900, italic) — all headings
- **Cormorant Garamond** (300, 400, 500, 600) — body text, labels, uppercase tags

### Textures
Every section includes a `<GrainOverlay />` component — SVG feTurbulence noise with mix-blend-mode overlay at 3–5% opacity.

---

## 📁 Project Structure

```
app/
├── globals.css           # Tailwind v4 @theme, marquee animation, utilities
├── layout.tsx            # Root layout — fonts, Lenis provider, metadata
└── page.tsx              # Homepage assembly (7 sections)

components/
├── sections/
│   ├── IntroSequence.tsx     # Fullscreen video → shrink → hero (FLIP pattern)
│   ├── CarpetRevealList.tsx  # Hover-reveal traditions with haveli bg
│   ├── CarpetGrid.tsx        # 3×3 dynamic grid + marquee ticker
│   ├── HowItsMade.tsx        # GSAP horizontal scroll, 7 process cards
│   ├── HeritageNumbers.tsx   # Animated counters, watermark, ornate dividers
│   ├── CustomOrderTeaser.tsx # Cinematic split — quote + commission flow
│   └── Footer.tsx            # Animated SVG border, newsletter, nav
└── ui/
    ├── GrainOverlay.tsx         # Shared grain texture (configurable opacity)
    ├── OrnateButton.tsx         # Corner diamond ornaments on hover
    ├── OrnateDivider.tsx        # SVG diamond chain with pathLength animation
    ├── SectionReveal.tsx        # Scroll-triggered Framer Motion entrance
    ├── dynamic-frame-layout.tsx # Interactive grid with hover-expand
    └── reveal-images.tsx        # Text-hover image reveal component

lib/
├── useLenis.ts        # Lenis smooth scroll + GSAP ScrollTrigger sync
├── useMediaQuery.ts   # Media query hook + useIsMobile
└── utils.ts           # cn() utility (clsx + tailwind-merge)
```

---

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the site.

### Assets Required

Place these in the `/public` directory:

```
public/
├── videos/
│   └── opening_scene.mp4    # Intro video (fullscreen, auto-plays on load)
└── images/
    └── bg-haveli.jpg         # Mughal haveli interior background
```

---

## 📋 Section Order

| # | Section | Background | Key Animation |
|---|---------|-----------|---------------|
| 1 | **IntroSequence** | Fullscreen video → haveli | Video shrink FLIP transition |
| 2 | **CarpetRevealList** | Haveli image | Hover text → image reveals |
| 3 | **CarpetGrid** | Obsidian | Interactive grid expand/contract |
| 4 | **HowItsMade** | Alternating deep tones | GSAP horizontal scroll |
| 5 | **HeritageNumbers** | Ivory | RAF counter animations |
| 6 | **CustomOrderTeaser** | Crimson / Ivory split | Staggered quote lines |
| 7 | **Footer** | Obsidian | SVG diamond border draw-in |

---

## ⚡ Performance Notes

- **Lenis** smooth scroll syncs with GSAP's ticker for jank-free scrolling
- **Video preloading** via `<link rel="preload">` in the root layout
- **`prefers-reduced-motion`** disables all animations and shows content statically
- **Mobile adaptations** — HowItsMade falls back to a drag carousel, grid adjusts responsively

---

## 📄 License

Private project. All rights reserved.
