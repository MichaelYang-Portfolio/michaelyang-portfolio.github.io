# Michael Yang — Engineering Portfolio

A single-page portfolio site styled around a technical/blueprint drawing aesthetic — grid background, a title-block footer, and project cards laid out like spec sheets.

## Files

```
index.html        Page structure and content
css/style.css     All styling (colors, layout, responsive rules)
js/script.js      Mobile nav toggle + footer year
assets/           Put your resume PDF and any images here
```

## Customize before publishing

1. **Text content** — open `index.html` and replace the placeholder name, bio, project descriptions, and contact details (email, LinkedIn, GitHub) with your own.
2. **Resume** — add your resume as `assets/resume.pdf`. The "Resume" button in the nav already links to `assets/resume.pdf`.
3. **Project images** — each project card currently uses a plain color tint (`.project-media`) instead of a photo. To use a real image, replace the `<div class="project-media">` block with an `<img>` tag pointing to a file in `assets/`, e.g.:
   ```html
   <div class="project-media">
     <img src="assets/suspension-project.jpg" alt="Formula SAE suspension assembly" style="width:100%;height:100%;object-fit:cover;">
   </div>
   ```
4. **Colors** — all colors are defined as CSS variables at the top of `css/style.css` under `:root`. Change `--color-accent` or `--color-line` to shift the palette without touching anything else.
5. **Photo in the About section** — the dashed-line frame is a placeholder. Swap the `<svg class="about-svg">` block for an `<img>` tag once you have a headshot.

## Publish to GitHub Pages

Since your repository is named `michaelyang-portfolio.github.io`, GitHub Pages will publish automatically from the root of the `main` branch.

1. Copy these files (`index.html`, `css/`, `js/`, `assets/`) into your repo.
2. Commit and push to `main`:
   ```
   git add .
   git commit -m "Add portfolio site"
   git push origin main
   ```
3. Go to the repo's **Settings → Pages** and confirm the source is set to the `main` branch, root folder.
4. Your site will be live at `https://michaelyang-portfolio.github.io` within a minute or two of pushing.

## Preview locally before pushing

Open `index.html` directly in a browser, or run a local server from this folder so relative paths resolve exactly as they will on GitHub Pages:

```
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.
