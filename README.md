# David Carreño Portfolio

Professional portfolio for David Carreño, Junior Java Backend Developer.

Built with:

- Astro
- Tailwind CSS
- Markdown content files

## Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

The static output is generated in `dist/`.

## Deploy on Vercel

Import the GitHub repository in Vercel and use:

- Build command: `npm run build`
- Output directory: `dist`

This repository also includes `vercel.json` with the same configuration.

## Deploy on GitHub Pages

Use a GitHub Actions workflow that runs `npm install` and `npm run build`, then publishes the `dist/` folder.
