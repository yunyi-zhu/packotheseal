# The Tome of Packo 🦭

A mythical D&D-style personal website for Packo the harbor seal. All the
content lives in plain Markdown files that you edit by hand; the site
rebuilds itself around your words.

## Editing content (the part you'll do most)

Everything you'd want to change lives in `src/content/`:

- [src/content/character.md](src/content/character.md): the Character Sheet (home page). Name, epithet, class, ability scores, traits, inventory. Every field is labeled, and `TODO` marks the blanks.
- [src/content/story.md](src/content/story.md): The Chronicle, Packo's life story. Each `##` heading becomes a chapter.
- [src/content/adventures/](src/content/adventures/): the Quest Log. One file per adventure.

To edit: open the file, change the text, save. If the preview server is
running (see below), the browser refreshes on its own.

## Adding an adventure

- Copy `src/content/adventures/_template.md` into the same folder
- Rename it, e.g. `beach-day.md` (no spaces; the name becomes the address `/adventures/beach-day`)
- Fill in the fields at the top and write the tale below the `---`
- Change `draft: true` to `draft: false` to publish
- `first-voyage.md` is a worked example; edit or delete it freely

## Adding photos of Packo

Until a slot has a photo, the site shows an ink-sketch seal placeholder,
so nothing ever looks broken.

- **Portrait on the character sheet**: save a photo as `public/images/packo/portrait.jpg`, then in `character.md` remove the `#` before the `portrait:` line
- **Photo on an adventure**: put the photo in `public/images/packo/`, then in that adventure's file remove the `#` before `image:` and set the filename
- **Portrait Hall gallery**: just drop photos into `public/images/gallery/`. That's it, they appear automatically. The caption comes from the filename: `packo-at-the-beach.jpg` shows as "Packo at the beach"

## Previewing on your computer

```sh
npm install        # first time only
npm run dev        # then open the printed address, usually http://localhost:4321
```

Leave `npm run dev` running while you edit; the browser updates live.
Press `Ctrl+C` in the terminal to stop it.

## Publishing

```sh
npm run build      # writes the finished site into dist/
```

### Connecting your Cloudflare domain

Two options, either is fine:

- **Cloudflare Pages, git-connected (recommended)**: push this folder to a GitHub repo, then in the Cloudflare dashboard create a Pages project from that repo. Build command: `npm run build`, output directory: `dist`. Every push republishes the site. Attach your domain under the project's Custom Domains tab.
- **Direct upload**: `npx wrangler pages deploy dist` after running a build.

Once the domain is live, open `astro.config.mjs` and set the `site:` line
to your address (this makes links and metadata fully correct).

## How it's built (for the curious)

- [Astro](https://astro.build) static site, no client-side JavaScript
- Theme: "Mariner's Tome" in [src/styles/theme.css](src/styles/theme.css); parchment, ink, and wax are all generated CSS, no image assets
- Content schemas in [src/content.config.ts](src/content.config.ts): a typo in a frontmatter field gives a clear build error instead of a broken page
- Layout and decorative pieces in [src/layouts/](src/layouts/) and [src/components/](src/components/)
