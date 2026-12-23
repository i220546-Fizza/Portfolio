# Fizza Sarfraz portfolio

React, TypeScript, Tailwind CSS and Vite.

## Run locally
1. Install Node.js 22 or newer.
2. `npm install`
3. `npm run dev`, then open the address it prints (usually http://localhost:5173).
4. `npm run build` and `npm run preview` to check the production version.

## Deploy to Vercel
1. Create an empty GitHub repository, then in this folder:
   `git init && git add . && git commit -m "Portfolio" && git branch -M main && git remote add origin <repo-url> && git push -u origin main`
2. Sign in at https://vercel.com with GitHub, choose **Add New > Project** and import the repository.
3. Keep the detected settings (Vite, build command `npm run build`, output `dist`) and press **Deploy**. Vercel shows your public URL.
4. In Settings > Environment Variables add `SITE_URL` (that URL) and, optionally, `VITE_FORM_ENDPOINT`. Redeploy.

Your work samples page is at `<your-url>/work`.

## Before sharing: fill in
Everything is in `src/data/content.ts`:
- Challenge and outcome for each project
- Repository links for LUMOS, UNSW-NB15, face pipeline, flight delay and Story2Audio
- Research papers, freelance work and Fiverr link
- CV: put `cv.pdf` in `public/` and set `cvUrl: "/cv.pdf"`

## Folders
    public/           static files
    scripts/          prerendering for SEO
    src/components/   layout, cards, contact form
    src/data/         all site content
    src/pages/        home, work samples, project detail
    src/styles/       colours and fonts
