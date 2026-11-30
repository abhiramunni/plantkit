# PlantKit — Your Indoor Jungle, Watered on Time

**Live:** https://abhiramunni.github.io/plantkit/

Plants don't need a green thumb. They need a reminder. PlantKit tracks watering for your indoor plants, tells you what each plant actually wants, and spots trouble before the leaves do — all on your device, no account, no server.

## What it does

- **Needs water today** — a daily strip of thirsty plants with a one-tap "Watered" button that restarts each plant's clock.
- **My Shelf** — plant cards on a wooden shelf with a thirst progress ring, next-watering date and overdue flags. Tap any card for its full care card.
- **Add a plant** — name it, pick its type (the usual watering rhythm fills in automatically), room, and last-watered date.
- **Plant Library** — 12 beginner-friendly plants for Indian homes (Money Plant, Snake Plant, Tulsi, Aloe Vera, Monstera, Jade and more) with light, watering rhythm, pet safety, difficulty and typical Bengaluru nursery prices. Filters: low light, pet safe, easiest, loves sun.
- **Plant Doctor** — pick a symptom (yellow leaves, brown tips, drooping, leggy stems, spots, no growth) and get the most likely cause first, with step-by-step fixes.
- **Light Finder** — pick your window direction (north / east / south / west) and see which plants are happy there.
- **Care Log** — a 7-day watering strip plus a recent-waterings list, logged automatically.
- **Care Guides** — six plain-language guides: the finger test, repotting, monsoon care, fertiliser, mealybugs, and moving house with plants.
- **Stats** — plants on the shelf, thirsty today, watering streak, waterings this week.
- **Settings** — copy a plain-text plant summary, remove sample plants, or erase everything.

## Design

Warm editorial palette (ivory paper, espresso ink, bronze, amber, terracotta) with Fraunces + Inter. Full-screen cinematic intro (animated leaf, staggered title, progress bar, tap-to-skip; quick version on return visits), a 3-step onboarding tour, Ken Burns drift on both AI-generated photos, and inline SVG icons throughout — no emoji.

## Tech

One single self-contained `index.html` — no backend, no signup. All data lives in `localStorage` (`plantkit-v1`). The published repo keeps the two photos as `plantkit-hero.webp` and `plantkit-flatlay.webp` at the root; `index.html` in this repo is the assembled file with the photos embedded.

## QA

- 53/53 headless jsdom assertions pass (`qa-test.js`), `node --check` clean, zero uncaught JS errors.
- Hand-verified seed numbers (30 Nov 2026): 6 plants; Goldie (Money Plant, every 7 days, last watered 23 Nov) due today; Tulsi due tomorrow; Lily and Vera due 2 Dec; Saanp due 4 Dec; Spidey due 5 Dec. Watering streak 4 days, 5 waterings this week. Library filters: pet-safe 3, low light 3, easiest 7, loves sun 3.

## Notes

Care notes are general guidance for common houseplants, not a substitute for a nursery's advice. Prices are typical Bengaluru nursery ranges, November 2026.
Verified live 2026-11-30: https://abhiramunni.github.io/plantkit/ renders (intro, hero, shelf, library, doctor, guides).
