# Decennial Group website

The public site for Decennial Group: Vite, React 19, TypeScript and plain CSS (tokens in `src/styles`, one folder per section in `src/sections`, copy in `src/data`).

- `npm install`, then `npm run dev` serves it at http://localhost:5199 (in dev, `?only=journey` shows one section alone).
- `npm run build` typechecks and builds to `dist/`; `npm run typecheck` and `npm run lint` run the checks alone.
- `python scripts/optimize-images.py` rebuilds `src/assets/img` from the originals in `src/assets` (needs Pillow and numpy).
