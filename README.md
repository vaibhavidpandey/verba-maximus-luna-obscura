# Verba Maximus 2026 — Luna Obscura (Next.js)

A dark, gothic, gold-on-ink website with:
- **Verble** (Wordle-style daily)  
- **Moonlit Sorting** quiz (Pottermore-ish flow)  
- Events page + passes + downloads
- Gallery scaffolding + lightbox

## Stage 0 — What you install (one time)

1. **Node.js (LTS)**  
   Download & install from the official Node site (LTS).

2. **VS Code** (recommended)  
   Install VS Code so you can edit the project comfortably.

3. **Git**  
   Install Git so you can push this to GitHub.

## Stage 1 — Run locally (on your laptop)

Open a terminal in the project folder and run:

```bash
npm install
npm run dev
```

Now open: http://localhost:3000

## Stage 2 — Where to change content (easy mode)

All the fest text lives here:

- `lib/content.ts`  
  Update: dates, venue, passes, sponsors, partners, downloads links, contact info.
- `lib/quiz.ts`  
  Update: quiz questions + how results map to events.
- `lib/gallery.ts`  
  Add your gallery image paths.

### Verble word list
- `lib/content.ts` → `VERBLE_WORDS`
- Verble uses **5-letter** words only (Wordle rules).

If you want Verble to start from a different date:
- `lib/verble.ts` → `VERBLE_START_DATE`

## Stage 3 — Add gallery photos

1. Create a folder: `public/gallery`
2. Put your images there (jpg/png)
3. Add paths to `lib/gallery.ts`, like:
   `"/gallery/vm_2024_01.jpg"`

## Stage 4 — Replace the merch image
Current merch image is:
- `public/merch.jpg`

Replace it with your new file (same name) to auto-update the site.

## Stage 5 — Deploy (so people can access it)

### Option A: Vercel (easiest)
1. Push this repo to GitHub
2. Go to Vercel → “New Project”
3. Import the repo → Deploy

### Option B: Netlify
1. Push to GitHub
2. Netlify → “Add new site”
3. Build command: `npm run build`
4. Publish directory: `.next`

(If Netlify asks for Next.js settings, pick “Next.js”.)

## Stage 6 — Put on GitHub (so it looks impressive)

```bash
git init
git add .
git commit -m "Luna Obscura site: Verble + quiz + events"
git branch -M main
git remote add origin <your-repo-url>
git push -u origin main
```

## Notes
- PDFs are served from `/public` (already copied in).
- If you change file names, update links in `lib/content.ts` → `DOWNLOADS`.
