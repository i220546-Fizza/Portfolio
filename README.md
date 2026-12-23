# Fizza Sarfraz portfolio

Live: https://fizza-sarfraz-portfolio.vercel.app · Work samples: `/work`

React, TypeScript, Tailwind CSS and Vite. Every page is prerendered for search engines.

## Run locally
1. Install Node.js 22 or newer.
2. `npm install`
3. `npm run dev`
4. `npm run build` then `npm run preview` to check the production build.

## Publish
Vercel is connected to this repository: every push to `main` deploys.
To set it up elsewhere, import the repository in Vercel (preset Vite, output `dist`)
and set `SITE_URL`. `VITE_FORM_ENDPOINT` is optional; without it the contact form
opens the visitor's email app. Never commit `.env` files or API keys.

## Add a project
1. Add an entry to `src/data/projects.ts` (unique `slug`, `status`, `categories`).
2. Optional screenshot: save a 1120x700 image in `public/shots/` and set `shot`.
3. To feature it on the homepage, add its slug to `featuredSlugs`.
4. Commit and push.

## Edit other content
- Contact details, skills, experience, education: `src/data/profile.ts`
- CV: replace `public/Fizza-Sarfraz-CV.pdf`

## Folders
    public/           photo, CV, screenshots
    scripts/          prerendering
    src/components/   shared UI
    src/data/         all content
    src/pages/        pages
    src/styles/       colours and fonts
