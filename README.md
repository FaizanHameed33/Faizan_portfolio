# Faizan Hameed — Portfolio

Personal portfolio for Faizan Hameed, Full-Stack Software Engineer (MERN Stack). Built with Next.js (App Router), TypeScript, Tailwind CSS, and Framer Motion.

## Stack

- **Framework:** Next.js 14 (App Router) + TypeScript
- **Styling:** Tailwind CSS
- **Animation:** Framer Motion (scroll reveals, hover/tap states)
- **SEO:** file-based metadata (`layout.tsx`), a generated Open Graph image (`app/opengraph-image.tsx`), and an SVG favicon (`app/icon.svg`)

## Project structure

```
src/
  app/            # routes, layout, global styles, SEO/OG image
  components/     # Navbar, Hero, About, Stack, Experience, Projects, Contact, Footer
  data/           # site.ts, skills.ts, experience.ts, projects.ts — edit content here
  lib/            # small shared helpers
public/
  about/          # hero/profile image
```

Almost all page content lives in `src/data/`, so updates (bio, skills, roles, projects, contact info) don't require touching component code.

## Running locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Editing content

- **Profile photo:** replace `public/about/avatar.svg` with a real photo (e.g. `public/images/faizan.jpg`) and update `photoUrl` in `src/data/site.ts`.
- **Bio, contact links, status line:** `src/data/site.ts`
- **Tech stack:** `src/data/skills.ts`
- **Experience timeline:** `src/data/experience.ts`
- **Projects:** `src/data/projects.ts`

The contact form validates client-side and opens a pre-filled `mailto:` link — no backend or third-party service required. To collect submissions server-side instead, wire the form's `onSubmit` in `src/components/Contact.tsx` to a service like [Formspree](https://formspree.io).

## Deploying to Vercel

1. Push this repository to GitHub (or GitLab/Bitbucket).
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Vercel auto-detects Next.js — no configuration needed. Click **Deploy**.
4. Every push to your main branch redeploys automatically; pull requests get preview deployments.

Or deploy from the CLI:

```bash
npm install -g vercel
vercel
```

### Before going live

- Update `siteUrl` in `src/app/layout.tsx` to your real production domain (used for `metadataBase` and Open Graph URLs).
- Swap the placeholder photo in for the real one (see above).

## Scripts

```bash
npm run dev     # start dev server
npm run build   # production build
npm run start   # run the production build locally
npm run lint    # ESLint
```
