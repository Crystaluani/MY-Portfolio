# Chinecherem "Crystal" Chukwuani — Portfolio

Static site, no build step. Two sections: **On Air** (Vybz 94.5FM media work —
photo gallery + video reel) and **The Data** (data analyst skills, projects,
timeline), plus a combined career timeline and contact section.

## How to publish this to your existing GitHub Pages repo

Your repo `Crystaluani/Portfolio.github.io` already exists, so:

1. On your computer, delete the current contents of the repo (or start a fresh
   clone) and copy in every file/folder from this package:
   - `index.html`
   - `style.css`
   - `script.js`
   - `assets/` (images, video, posters — keep the folder structure exactly as is)
2. Commit and push:
   ```
   git add .
   git commit -m "Redesign portfolio: media + data sections"
   git push
   ```
3. GitHub Pages will rebuild automatically. Give it 1–3 minutes, then check
   `https://crystaluani.github.io/Portfolio.github.io/`.

No npm install, no build tool — it's plain HTML/CSS/JS so it works straight
out of the box on GitHub Pages.

## Editing later

- **Swap or add photos:** drop new files into `assets/img/`, then add a
  matching `<figure class="g-item">…</figure>` block in the `#onair` gallery
  section of `index.html`.
- **Swap or add videos:** add the `.mp4` to `assets/video/`, generate a poster
  frame (first-frame thumbnail) into `assets/posters/`, then add a
  `<figure class="reel-item">…</figure>` block.
- **Update CV info:** the skills, projects, timeline and contact details are
  plain text inside `index.html` — search for the section (`id="data"`,
  `id="timeline"`, `id="contact"`) and edit directly.
- **Colors/fonts:** all defined as CSS variables at the top of `style.css`
  (`--gold`, `--blue`, `--bg`, etc.) — change once, it updates everywhere.

## Notes

- Images were resized/compressed for fast loading (~9MB total for the whole
  site). If you add new photos, keep them under ~300KB each for the same
  reason — export at roughly 1400px on the long edge, JPEG quality ~80.
- Videos are compressed H.264 MP4s. Same rule applies if you add clips: keep
  each under a few MB where you can.
