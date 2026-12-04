# Chalaka Perera · Personal site

Source for [chalaka.online](https://chalaka.online). A single page built with React and Vite. No backend.

**Stack:** React 18 · Vite · Framer Motion · plain CSS (custom properties, light and dark themes)

## Run locally

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production bundle in /dist
npm run preview   # serve /dist
```

## Content

All content lives in [`src/data/profile.js`](src/data/profile.js). See [UPDATING-CONTENT.md](UPDATING-CONTENT.md) for what each list controls.

## Deploy

Vercel builds and deploys every push to `main`. See [DEPLOYMENT.md](DEPLOYMENT.md).

## Structure

```
index.html              meta tags, fonts
public/                 favicon, og.png, CV
src/
  data/profile.js       all content
  index.css             design tokens, both themes
  App.css               layout and component styles
  context/ThemeContext  light/dark toggle
  components/           Navbar, Hero, Experience, OpenSource, Writing,
                        Projects, Toolkit, Contact, Footer, Section, Reveal,
                        CommandPalette (Ctrl K), Effects (spotlight, progress, toast)
```
