# hoffLyn — Base Chat Motion

A motion-themed AI chat interface with elephant video backgrounds and glass controls.

**Live app:** https://aigobuild.github.io/hofflyn4/

![hoffLyn Base Chat screenshot](./screenshot.png)

## Features

- Rotating elephant herd backgrounds (waterhole, river, savanna)
- Translucent glass sidebar and composer over the motion scene
- Multiple layout demos (`/base`, `/claude`, `/gemini`, `/grok`, `/perplexity`)
- Markdown messages, attachments, model picker, and suggestion chips
- Pause/play control for the background motion

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Production

```bash
npm run build
npm start
```

## Deployment

Deployments are handled by the GitHub Actions workflow in `.github/workflows/deploy-pages.yml`, which builds a static export and publishes it to GitHub Pages.
