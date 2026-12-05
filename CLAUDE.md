# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

A small app (target: ~60-minute build, 2+ features) using **Vue 3 + Vite**, deployed to **Cloudflare Pages** (static `dist/` output). Currently the stock `create-vite` Vue template — features not yet built. Keep implementations minimal to fit the time budget; do not add features beyond what is asked.

## Commands

```bash
npm run dev       # local dev server
npm run build     # production build -> dist/
npm run preview   # serve the production build locally
npx wrangler pages deploy dist   # deploy to Cloudflare Pages (requires wrangler login)
```

No test runner or linter is configured.

## Structure

Standard Vite Vue template: `src/main.js` mounts `src/App.vue`; components live in `src/components/`. Vite config is `vite.config.js` (just the Vue plugin).
