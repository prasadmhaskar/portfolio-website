# Prasad Mhaskar · Developer portfolio

A static React portfolio for a Java full stack developer in Mumbai. The three project case studies include expandable architecture notes, engineering challenges and local SVG diagrams. The AI assistant opens the existing DocMind application.

## Run locally

Use Node.js 24 LTS and npm. From the repository root, run:

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. Use `npm ci` for a clean install matching the committed lockfile.

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server with hot updates |
| `npm run lint` | Check the JSX, application modules and build configuration |
| `npm run build` | Generate the production site in `dist/` |
| `npm run preview` | Serve the latest production build locally |

## Content and assets

| Location | What to change |
| --- | --- |
| `src/data/portfolio.js` | Name, role, location, email, social URLs, assistant address, asset paths, timeline, suggested questions and certifications. Set a certification’s optional `url` to its real credential link. |
| `src/data/projects.js` | Case study text, features, technologies, verified repository links and optional live URLs |
| `src/data/skills.js` | Skill categories and technologies |
| `src/components/Sections.jsx` | About narrative and section presentation |
| `src/index.css` | Typography, colors, breakpoints and motion |
| `index.html` and `vite.config.js` | Search and social metadata, build-time structured data and domain handling |

The header, hero and contact résumé links open the Google Drive viewer. Update `person.resume` in `src/data/portfolio.js` when the sharing URL changes.

The About portrait uses `public/images/profile.webp`, optimized from `profile.jpg`. The DocMind gallery opens on the PDF chat and also includes the dashboard and portfolio chatbot. The two landscape captures have 960-pixel variants and full-resolution 1920-pixel WebPs. The assistant section and gallery share the original-size 793 × 811 lossless portfolio chatbot WebP. The original PNG and JPG files are preserved in `public/images/`. When replacing a screenshot, update both WebP sizes and its description in `src/data/projects.js`. For a screenshot with a single size, omit its optional small variant. Restart Vite or rebuild after adding assets.

The hero illustration lives at `public/images/system-core.svg`. The project diagrams are `public/images/docmind.svg`, `public/images/orders.svg` and `public/images/identity.svg`. Replace the social card at `public/images/social-preview.png` (1200 × 630) and the favicon at `public/favicon.svg`. Fonts are bundled locally.

## Production domain

After Vercel assigns the production URL, set `VITE_SITE_URL` to the final HTTPS origin in your hosting provider’s build environment, or in an untracked local `.env.production.local`. Build again. Vite adds the canonical URL, absolute social image URLs, a single-page sitemap and a sitemap reference in robots.txt. Leave this variable empty while the production domain is undecided. Only public values belong in Vite environment variables.

## Static hosting

Commit the source and lockfile to your repository, then connect that repository to your chosen host. Set Node.js to 24, the project root to the repository root, the build command to `npm run build` and the output directory to `dist`.

- **Vercel** — Import the repository as a new project, select the Vite framework preset, set the production domain variable and deploy.
- **Netlify** — Import an existing project from Git, enter the build and publish settings above and deploy. A local production build can also be uploaded as a static folder.
- **Cloudflare Pages** — Create a Pages project, connect the repository, choose the React (Vite) preset and use the same build settings.

All navigation uses same-page anchors. The host only needs to serve static files from the domain root. The contact section uses mailto and the Clipboard API, which requires HTTPS or localhost. Credential links are optional.
