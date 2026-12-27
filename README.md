# Fahamu News

Fahamu News is a responsive editorial news website built with Next.js, React, and Keystatic. Its identity follows the supplied brand board: press red (`#97171A`), field sage (`#8FAF72`), ink black (`#171513`), paper (`#E8E1D5`), and signal red (`#C9222B`). The source brand board is in `public/brand/brand-board.svg`.

The site includes a homepage, story archive, individual article pages, About page, and the Keystatic admin at `/keystatic`. The archive includes Africa-focused coverage with source links, plus three clearly labelled fictional sample stories from the original demo.

## Run locally

Requirements: Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open <http://localhost:3000>. Edit articles at <http://localhost:3000/keystatic>. Local development uses Keystatic local storage and needs no GitHub login. Articles are readable Markdoc files in `content/articles/`.

## Deploy to Vercel

1. Import this private GitHub repository into Vercel.
2. The Vercel build uses Keystatic GitHub storage for `patriciandacosta2001-tech/Fahamunews`. Local development stays in local storage.
3. Create a custom GitHub App for Keystatic and install it for this repository. Configure the callback URL shown during Keystatic's setup.
4. Add these values in Vercel Project Settings → Environment Variables. Do not commit them or put them in source files:
   - `KEYSTATIC_GITHUB_CLIENT_ID`
   - `KEYSTATIC_GITHUB_CLIENT_SECRET`
   - `KEYSTATIC_SECRET`
   - `NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG`
5. Redeploy after adding the values. Keystatic GitHub mode allows editing by users with write access to the repository.

Publishing through GitHub updates the content files and triggers a Vercel deployment. Vercel's local filesystem is not persistent, so production editing uses GitHub storage.

## Project structure

- `app/` — pages, layouts, and Keystatic API routes
- `components/` — shared header, footer, and story cards
- `content/articles/` — article files managed by Keystatic
- `public/brand/` — supplied brand assets
- `keystatic.config.tsx` — article schema and local/GitHub storage choice

The three included sample stories and all people, places, events, and quotations in them are fictional. They are demonstration content, not reporting.

New news articles are original summaries and explainers. Each includes links to the reporting or official records used, so readers can check the source material.

## Following Fahamu News

The RSS feed is available at /feed.xml without an account. Temporary manual email requests go to newsfahumu@gmail.com. The email request link is available through 15 January 2027 (Brussels time). Readers send the request using their own mail app. The editor must manage requests, consent and unsubscribes and send issues manually. No addresses are stored by the website.
