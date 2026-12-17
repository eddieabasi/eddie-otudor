# Eddie Otudor

A single-page portfolio for Eddie Otudor, an LLM research engineer and PyTorch developer. The site is static. `npm run build` writes a `dist/` folder that Vercel or GitHub Pages can serve with no Node server.

**Live:** [https://eddieotudor.com](https://eddieotudor.com) (`www` redirects there). Hosted on Vercel.

## Edit the copy

All of the name, links, about text, work cards, and stack live in [`src/data/site.ts`](src/data/site.ts). The components only render that file.

At the top of the file, change the constants for identity and links:

- `name`, `title`
- `email`
- `phoneDisplay` (what people see) and `phoneTel` (the `tel:` value, digits only)
- `github`, `linkedin`, `x` — these are separate handles. GitHub is `eddieabasi`. LinkedIn and X are `realeddiebee`.
- `share.siteUrl` — the live Pages origin with no trailing slash. WhatsApp, X, LinkedIn, Facebook, and similar apps need this absolute URL for the preview card. Use `https://eddieabasi.github.io` for a user site, or `https://eddieabasi.github.io/<repo>` for a project site.

Below that:

- `tagline` and `about.paragraphs` are the draft in his voice. Rewrite them in this file. The page does not label them as a draft.
- `about.focus` is the short list of focus lines.
- `work` is the card grid. Each card has a `title`, `summary`, `tags`, a `github` URL, `writeup`, and `placeholder`.
- `stack` is the whole list: training tools, research interests, and tools in use. Interests are not styled like libraries.

Work cards ship as placeholders. Leave `writeup` as `null` until a note exists — the card shows a dashed **Write-up** chip, not a link. When a note is real, set `writeup` to a full `http://` or `https://` URL and the chip becomes a link. Set `placeholder` to `false` when the card is no longer a stand-in.

The fine-tune card is named supervised fine-tuning. Change that title and summary if the method is preference tuning instead.

Do not add papers, employers, scores, token counts, or other measurements that are not real.

### Link previews (WhatsApp, X, LinkedIn, Facebook)

Sharing metadata is built from `share` in `src/data/site.ts` into `index.html` at build time:

- Open Graph tags for WhatsApp, LinkedIn, Facebook, iMessage, Slack, and Discord
- Twitter Card tags (`summary_large_image`) for X
- A 1200×630 image at [`public/og.png`](public/og.png)
- JSON-LD `Person` markup with the same name, title, and profile links

After you know the live Pages URL, set `share.siteUrl` to that origin, rebuild, and redeploy. Until that URL is correct, crawlers may fetch a missing preview image. After a deploy, refresh caches with:

- [Facebook Sharing Debugger](https://developers.facebook.com/tools/debug/)
- [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/)
- [X Card Validator](https://cards-dev.x.com/validator)

WhatsApp reuses Open Graph; open the link in a chat after Facebook’s debugger has scraped the page if the old card sticks.

## Run it locally

Node 22.

```bash
npm install
npm run dev
```

The dev server is at [http://127.0.0.1:4731](http://127.0.0.1:4731).

To build the static site and open that build:

```bash
npm run build
npm run preview
```

`npm run build` typechecks, then writes `dist/`. Asset paths are relative (`base: './'` in `vite.config.ts`), so the same folder works at `username.github.io` and at `username.github.io/<repo>/`. Do not set `base` to a repository name.

## Deploy on GitHub Pages

The workflow in [`.github/workflows/pages.yml`](.github/workflows/pages.yml) builds `dist/` and deploys it with GitHub Actions.

1. Push the project to GitHub, on the `main` branch.
2. In the repository: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Push to `main`, or run the **Deploy GitHub Pages** workflow by hand (**Actions → Deploy GitHub Pages → Run workflow**).

The first successful run prints the Pages URL. After that, every push to `main` publishes the static build.
