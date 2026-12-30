# CtrlDone Motion

Astro source for the personal preview of the CtrlDone website.

- [Home](https://ctrldone-focus-motion.bedtime-3090.chatgpt.site/)
- [Websites & software](https://ctrldone-focus-motion.bedtime-3090.chatgpt.site/services/web-development/)
- [Focus collection](https://ctrldone-focus-motion.bedtime-3090.chatgpt.site/work/#begood)

## Development

Use Node.js 24 and run `npm ci`, then `npm run dev`.

## Production build

Run `npm run build` and `npm run preview`. The static output is in `dist/`. The Cloudflare Pages functions are in `functions/` and require separate deployment configuration. Keep environment variables and private credentials out of Git.

## Product scenes

The coffee model in `src/scripts/coffee-model.js` uses the original pouch photograph in `public/cases/`. The Home and Websites & software scenes share the same renderer. The Focus packaging selector uses `src/data/work.js` and `src/scripts/folio.js`.

## Checks

Run `npm run check:seo` after building. The supplied icon files have different pixel dimensions from the manifest. This check reports the size mismatch until those assets are replaced.
