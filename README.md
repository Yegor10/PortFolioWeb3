# Yegor Khokhlov, portfolio

Python and web developer portfolio in black and red: a Three.js robot whose visor becomes the page on scroll, project previews that turn from red to full colour, and an order composer that opens WhatsApp, Telegram or email with the message already written.

Languages: English (`/`), Ukrainian (`/uk/`), Russian (`/ru/`), Dutch (`/nl/`).

```bash
npm install
npm run dev
npm test          # order message builder
npm run build
npm run verify    # browser checks of the build: four languages, 1440px and 390px
npm run sync
npm run capture   # all previews, or: npm run capture -- clientparser zonnevliet
```

`sync` refreshes project data from GitHub. `capture` retakes the project previews. Text lives in `src/i18n`. Design rules are in `CLAUDE.md`, subagents in `.claude/agents`. Pushes to `main` deploy through GitHub Actions.
