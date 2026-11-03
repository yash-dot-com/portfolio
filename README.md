# Yash Sonalekar — Portfolio

Next.js 16 App Router, React 19, TypeScript, Tailwind CSS and the existing shadcn/ui components.

## Local development

```sh
npm ci
npm run dev
```

Run `npm run build` to verify the production build.

## Content

- Home: `src/app/page.tsx`
- Projects and links: `src/lib/projects.ts`
- Hackathons and events: `src/lib/participation.ts`
- Shared design and light/dark palettes: `src/app/globals.css`

The landing page links into `/work`, `/lab`, notes, events and individual projects. `/projects` keeps the same work index for existing links. Pramanik and Socratica lead the project list. Each project has a detail route at `/projects/[slug]`, a GitHub link, and an optional `liveUrl`.

The current text-led design lives in `src/app/notebook.css`. Desktop dimensions use a compact scale to match the requested 75% browser-zoom appearance at 100%; mobile typography and targets retain their readable sizes. Light and dark modes remember the visitor's selection.

The lab's cache, cron and QA walkthroughs are local interactive concept models, built with the existing shadcn Button, Badge and Accordion components. They do not invoke external services. Project and award context is recorded in `docs/linked-notebook-design.md`.

Pramanik and Socratica have YouTube demos on their detail pages. Edit `youtubeVideos` in `src/lib/projects.ts` to change or add a demo (use the 11-character video ID and a descriptive title). Players are responsive, lazy-loaded, and do not autoplay; each includes a direct YouTube link.

`PreviewLink` uses the existing shadcn HoverCard for hover and keyboard-focus previews. Destination copy lives in `src/lib/link-previews.ts`; project cards pick up YouTube thumbnails or an image cover from project data. Touch taps continue to navigate directly. Add future screenshots to each project's existing `media` array.

Preview cards are clickable and keep the trigger's destination and target. They mark links to the current page with “this page”; work-row cards prefer side gutters and use a compact card above the row when space is limited. Pass `preview={false}` for plain links such as the homepage's cloud and DevOps link.

The homepage's Recent list lives in `src/lib/recent.ts`. Each item has a title, type label, short description, and real destination URL; it can point to a project, repository, release, LinkedIn post, or X post. Current entries use verified project links rather than invented social posts.

Project screenshot narratives live in `src/lib/project-stories.ts`, with optimized static assets in `public/projects/pramanik/` and `public/projects/socratica/`. Each screenshot has descriptive alt text, a caption, and a full-size link. `previewImage` in project data selects the local image used by link previews before any YouTube thumbnail fallback. Preview placement uses the reading-column gutter where available.

Summer 2027 role preferences are shared between the work page and internship preview in `src/lib/opportunities.ts`. YouTube embeds keep supported native controls, disable fullscreen in the embed, and restrict related videos to the same channel with `rel=0`; YouTube does not support fully removing related videos or selecting only a subset of native controls.

Place project assets under `public/projects/<slug>/`. Add a `cover` and/or entries to the project's `media` array:

```ts
cover: {
  type: "image",
  src: "/projects/kickoff/cover.png",
  alt: "Kickoff project screenshot",
},
media: [
  {
    type: "video",
    src: "/projects/kickoff/demo.mp4",
    poster: "/projects/kickoff/cover.png",
    alt: "Kickoff walkthrough",
    caption: "A walkthrough of the project.",
    // captionsSrc: "/projects/kickoff/captions.vtt",
  },
],
```

The example paths require the corresponding files. Media entries support images or videos, descriptive alt text, captions, and optional video subtitles. Detail videos have playback controls; cover videos are muted and respect reduced motion. The work index and lab adapt to a vertical layout on mobile.

Theme follows the visitor's system preference until they choose a mode, then remembers their choice. Calendar functionality is deferred.
