# Musée de l'Humanité

A dual-interface museum experience that presents humanity's achievements from **2006 to 2046**. Visitors can explore the collection in a modern browser UI, or browse the same content as plain text from a terminal with `curl`.

Browsers receive the normal website. Terminal clients (`curl`, `wget`, `HTTPie`, and similar requests) receive plain-text responses instead of HTML.

## Project Overview

Musée de l'Humanité is a conceptual museum dedicated to major human achievements across four decades. The experience spans past and present milestones as well as imagined future possibilities, framed between **2006** and **2046**.

The project ships two presentation layers over shared content:

- A **web interface** for interactive browsing in the browser
- A **terminal interface** that returns formatted plain text for command-line clients

## Features

### Browser interface

A dark-themed Next.js site with:

- A home page introducing the museum and the 2006–2046 span
- Navigation to rooms and the chronological timeline
- Dedicated pages for each thematic room and the frise

### Thematic rooms (`/salles`)

Four exhibition rooms are available:

| Slug | Room | Theme |
|------|------|-------|
| `sante` | Santé | Medical and scientific advances |
| `technologie` | Technologie | Everyday-transforming innovations |
| `environnement` | Environnement | Efforts to protect the planet |
| `exploration-spatiale` | Exploration spatiale | Discoveries beyond Earth |

Each room page lists a short description and a set of featured achievements.

### Chronological timeline (`/frise`)

A timeline of events from 2006 to 2046. Past and present entries are labeled as such; later entries are marked as imagined future milestones.

### Terminal interface

When a request is identified as a terminal client, the same paths are rewritten to terminal routes that return plain text instead of HTML. Output is structured with ASCII banners and separators for terminal readability.

All seven currently tested terminal routes (`/`, `/salles`, `/salles/sante`, `/salles/technologie`, `/salles/environnement`, `/salles/exploration-spatiale`, and `/frise`) produced output with a maximum line length below 80 columns. Automatic line wrapping is not implemented; future content should also be checked so that this limit is preserved.

## Technologies Used

From `package.json`:

| Technology | Version |
|------------|---------|
| [Next.js](https://nextjs.org) | 16.5.0 |
| [React](https://react.dev) | 19.3.1 |
| [React DOM](https://react.dev) | 19.3.1 |
| [Tailwind CSS](https://tailwindcss.com) | 4.3.3 |
| [@tailwindcss/turbopack](https://tailwindcss.com) | 4.3.3 |
| [TypeScript](https://www.typescriptlang.org) | ^5 |
| [ESLint](https://eslint.org) | ^10 |
| eslint-config-next | 16.5.0 |

## Installation and Local Development

Requirements: Node.js and npm.

```bash
# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in a browser for the website.

Other available scripts:

```bash
npm run build   # Production build
npm run start   # Serve the production build
npm run lint    # Run ESLint
```

## Terminal Mode

Terminal mode is handled in `proxy.ts`.

### Client detection

A request is treated as a terminal client when **either** condition is true:

1. The `User-Agent` header matches `curl`, `wget`, or `httpie` (case-insensitive)
2. The `Accept` header does **not** include `text/html`, and does include `*/*` or `text/plain`

Otherwise the request continues to the normal browser pages.

### Path rewriting

Detected terminal requests are rewritten (internally) to the terminal route handler:

| Original path | Rewritten path |
|---------------|----------------|
| `/` | `/terminal` |
| `/salles` | `/terminal/salles` |
| `/salles/sante` | `/terminal/salles/sante` |
| `/frise` | `/terminal/frise` |
| any other path | `/terminal` + original path |

The browser URL stays the same; only the handled route changes.

Static assets (`_next/static`, `_next/image`), `api` routes, and `favicon.ico` are excluded from this matcher.

## Usage Examples

With the development server running on port 3000:

```bash
# Home
curl http://localhost:3000/

# List of rooms
curl http://localhost:3000/salles

# Individual rooms
curl http://localhost:3000/salles/sante
curl http://localhost:3000/salles/technologie
curl http://localhost:3000/salles/environnement
curl http://localhost:3000/salles/exploration-spatiale

# Chronological timeline
curl http://localhost:3000/frise
```

Example home response shape:

```text
========================================
         MUSEE DE L'HUMANITE
========================================

Bienvenue dans notre musee !

Decouvrez les grandes realisations
de l'humanite a travers nos salles.

Commandes disponibles :
- /salles
- /frise

========================================
```

Unknown terminal paths return a plain-text 404. Unknown room slugs under `/salles/...` return `Salle introuvable.` with status `404`.

## Architecture

```text
proxy.ts                        Detect terminal clients; rewrite to /terminal/*
app/terminal/[[...path]]/route.ts   Plain-text responses for terminal clients
lib/content/salles.ts           Shared room content (slug, title, achievements)
lib/content/frise.ts            Shared timeline events (year, title, future flag)
app/page.tsx                    Browser home page
app/salles/                     Browser room list and detail pages
app/frise/page.tsx              Browser timeline page
components/Header.tsx           Site navigation
```

### `proxy.ts`

Intercepts matching requests, inspects `User-Agent` and `Accept`, and rewrites terminal traffic to `/terminal` (or `/terminal` + original pathname). Browser traffic passes through unchanged.

### `app/terminal/[[...path]]/route.ts`

Catch-all `GET` route that maps the rewritten path to plain-text content:

- `""` → home welcome text
- `"salles"` → list of rooms from `lib/content/salles.ts`
- `"salles/<slug>"` → room detail and achievements
- `"frise"` → chronological events from `lib/content/frise.ts`
- anything else → plain-text 404

### `lib/content/salles.ts`

Source of truth for the four rooms: slug, number, title, description, and achievements. Used by both the browser room detail page and the terminal handler.

### `lib/content/frise.ts`

Source of truth for timeline events: year, title, description, and a `future` flag. Used by both the browser frise page and the terminal handler.

## HTTP Response (Terminal)

Terminal responses set:

| Header | Notes |
|--------|--------|
| `Content-Type` | `text/plain; charset=utf-8` |
| `Vary` | Includes `User-Agent` and `Accept`, along with additional Next.js-related `Vary` values observed in the response |

The route handler sets `User-Agent` and `Accept` on `Vary` so caches can distinguish browser HTML from terminal plain text. The complete observed header value also includes Next.js-related entries and should not be treated as only `User-Agent, Accept`.

## Deployment

This is a standard Next.js application.

1. Build the production bundle:

   ```bash
   npm run build
   ```

2. Start the production server:

   ```bash
   npm run start
   ```

You can also deploy to platforms that support Next.js (for example [Vercel](https://vercel.com)), which will run the build and serve the app for you. Ensure the deployment runtime supports the App Router and the project’s `proxy.ts` request handling so terminal rewriting works in production.
