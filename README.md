# Shuuchuu marketing site

The landing page for [Shuuchuu](https://github.com/Thamaraiselvan10), a calm, offline-first productivity app for Windows.
Built with Astro 5 and plain CSS. The product visuals are code-drawn mockups (no screenshots), so they follow the light/dark theme and the accent picker.

## Develop

```sh
npm install
npm run dev       # http://localhost:4321
npm run build     # production build to ./dist
npm run preview   # serve the production build
```

## Project layout

- `src/pages/index.astro`: the page, one component per section
- `src/components/`: sections; `mockups/` holds the code-drawn app screens
- `src/data/site.ts`: version, installer size, download URL (single source of truth)
- `src/data/themes.ts`: the 10 accent themes; `src/data/features.ts`: feature copy
- `src/styles/global.css`: design tokens; `mockups.css`: shared mockup styles

## Updating the installer

The installer is served from `public/Shuuchuu-Setup.exe` (tracked with Git LFS) at the stable URL `/Shuuchuu-Setup.exe`.

1. Copy the new build over `public/Shuuchuu-Setup.exe`.
2. Update `version`, `versionShort` and `sizeMB` in `src/data/site.ts`.
3. Build and deploy.
