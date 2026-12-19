# Himanshu Roy — 3D Photography Portfolio

Built with plain **HTML, CSS, JavaScript**, **Three.js** (3D darkroom scene + interactive 3D coverflow galleries), and **GSAP** (smooth transitions & ScrollTrigger reveals), following your 5-part sketch layout:

1. **Hero** — `Himanshu Roy / Photographer`, welcome box, and 3D-tilting portrait flanked by caption text.
2. **Travel Photos** — Interactive 3D coverflow stage with drag, side-card click, curved arrows, place caption, and fullscreen lightbox.
3. **Events Photos** — Second interactive 3D coverflow stage with lightbox.
4. **My Insta ID** — 3D-tilting Instagram showcase box with preview grid, copy-ID button, and profile link.
5. **Contact Details** — Direct email, phone, location, and validated inquiry form (hands off to your mail app).

## Run locally (recommended for full WebGL Three.js mode)

```bash
cd himanshu-roy-portfolio
npx serve .
```
Or open with VS Code **Live Server** (or `python -m http.server 8000`).

> Opening `index.html` directly via `file://` still works using the built-in CSS 3D fallback, so every photo stays visible even without a local server.

## Customize with your real photos & details

1. Drop your real `.jpg` / `.png` photos inside `assets/`.
2. Open `script.js` and edit the `SITE_DATA` object at the top (Instagram handle, email, phone, location, Travel & Events titles/captions/`src` paths).
3. Replace `assets/portrait.svg` reference in `index.html` (2 spots: hero portrait & Instagram avatar) with your real portrait filename.
