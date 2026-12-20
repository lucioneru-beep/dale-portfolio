# Dale — Portfolio Website

A responsive personal portfolio for Dale (BSIT), showcasing graphic design, front-end web development, and digital illustration work.

## Tech
- React + TypeScript + Vite
- Tailwind CSS
- Modular components and easy-to-edit project data

## Run locally
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
npm run preview
```

## Customize
- **Project content:** `src/data/projects.ts` (titles, summaries, roles, tools, highlights, gallery items, and image paths)
- **Contact links:** `src/components/Contact.tsx` (email, GitHub, LinkedIn)
- **About copy & quick facts:** `src/components/About.tsx`
- **Hero intro:** `src/components/Hero.tsx`

### Adding real images
Each project has a `thumbnail` (and optional `gallery` items) with a `gradient` placeholder. To use a real image:
1. Add the image file to `public/images/` (create the folder).
2. Set `image: '/images/your-file.jpg'` on the thumbnail/gallery item in `src/data/projects.ts`.

The placeholder gradient will remain as a fallback/background.