# Michael Yang — Engineering Portfolio
 
A single-page portfolio for a mechanical engineering student. It has an interactive hero (particle constellation, cursor spotlight, typewriter tagline), image-card projects that open in a side-by-side modal gallery, and a light/dark theme toggle. It is plain HTML, CSS, and JavaScript with no build step or dependencies. The only external resource is the Inter font from Google Fonts.
 
Live site: https://michaelyang-portfolio.github.io/
 
## Files
 
```
index.html        Page structure and static content (nav, hero, about, contact, modal shell)
css/style.css     All styling: theme variables, layout, animations, responsive rules
js/script.js      Project data, card rendering, hero effects, modal/gallery, theme toggle
assets/           Resume PDF and project images
```
 
## How the site works
 
- **Hero:** a canvas particle constellation that connects to the cursor, an orange spotlight that follows the mouse, and a typewriter tagline that cycles through phrases.
- **Projects and skills:** cards are generated from the `projects` and `skills` arrays at the top of `js/script.js`. They are not written in the HTML. Clicking a card (or pressing Enter/Space on it) opens a modal.
- **Project modal:** the gallery is on the left (main image, caption, counter, thumbnail strip) and the text is on the right (status, title, summary, tool tags, intro paragraph, bullet highlights). On phones the gallery sits on top and the text scrolls below it. Arrow keys, the arrow buttons, thumbnails, and swipe all change images. Esc closes the modal.
- **Theme:** colors are CSS variables. The toggle in the nav sets `data-theme` on `<html>`. The choice is saved in `localStorage`, and the first visit follows the system light/dark setting.
- **Scroll reveal:** sections with the `.reveal` class fade in via an `IntersectionObserver`. They are only hidden when JavaScript is running.
- **Accessibility:** visible focus outlines, keyboard-operable cards, a focus-trapped modal, and `prefers-reduced-motion` support (static tagline and constellation, minimal animation).
 
## Editing content
 
### Text and links (`index.html`)
- Page title, meta description, and Open Graph tags (in `<head>`)
- Nav brand and hero name
- About text (two paragraphs)
- Email and LinkedIn links in the Contact section
- Footer name
 
### Rotating tagline (`js/script.js`)
Edit the `phrases` array under "Rotating tagline".
 
### Projects (`js/script.js`)
Each project is one object in the `projects` array:
 
```js
{
  title: "Project Name",
  desc: "One-sentence summary. Shown on the card and at the top of the modal.",
  status: "completed",          // "completed" | "ongoing" | "planned"
  tools: "SolidWorks, ANSYS, Python",   // comma-separated; shown as tags
  full: "Short intro paragraph shown in the modal.",
  highlights: [                 // optional; shown as bullets
    "Result or detail one",
    "Result or detail two"
  ],
  images: [
    { src: "assets/my-project-1.jpg", caption: "What this image shows" },
    { src: "assets/my-project-2.jpg", caption: "Another caption" }
  ]
}
```
 
- `images` can also be plain strings (`"assets/a.jpg"`), which gives an image with no caption.
- **Videos:** an `images` entry can be a video: `{ video: "assets/demo.mp4", caption: "..." }`. Videos autoplay muted on a loop. Clicking (or pressing Enter/Space) pauses and plays, and a ▶ shows while paused. The card and the thumbnail strip show the video's first frame (the thumbnail gets a small ▶ so visitors can tell it's a video), so pick a clip whose first frame looks good. Visitors with reduced-motion turned on start paused on the first frame and can click to play.
- Keep each video small (aim for under about 5–10 MB). GitHub rejects files over 100 MB, and a large repo slows the site. Compress with ffmpeg: `ffmpeg -i in.mov -vf "scale=1280:-2" -c:v libx264 -crf 28 -preset slow -an -movflags +faststart out.mp4`.
- The **first image** is used as the card background, and all images appear in the modal gallery.
- Each project needs at least one image, or the card and modal will be blank.
- Projects with a single image hide the arrows, counter, and thumbnail strip automatically.
- To add a project, copy an object, paste it after a comma, and edit it. The order in the array is the order on the page.
- Badge colors come from `.badge--completed`, `.badge--ongoing`, and `.badge--planned` in `style.css`.
- Modal images keep their natural size (they are never stretched past it), so use sharp source images, ideally about 1600px wide.
 
### Skills (`js/script.js`)
Skills live in the `skills` array right below `projects`. They use exactly the same format (title, desc, tools, full, highlights, images with optional captions and videos). The only difference is that `status` is optional, and the badge is hidden when it is left out. For skills, `tools` is a good place for the specific techniques covered, since it shows as tags. Skill cards open in the same modal as projects.
 
### Resume
Save your resume as `assets/resume.pdf`. It is linked from the nav and from the About section.
 
### Colors and theme (`css/style.css`)
All colors are variables at the top of the file:
- `:root` holds the light theme and `[data-theme="dark"]` holds the dark theme.
- Change `--accent`, `--accent-soft`, and `--accent-rgb` together to re-color the site. `--accent-rgb` must match `--accent`, because the spotlight glow uses it.
- `--particle` controls the constellation color.
 
## Before publishing — checklist
 
- [ ] Add the project images referenced in `images` to `assets/`
- [ ] Add `assets/resume.pdf` (lowercase, exact name)
- [ ] Add the rest of your projects
- [ ] Update the tagline phrases
- [ ] Check the site at phone width (about 375px) and in both themes
 
## Publish to GitHub Pages
 
The repository is named `michaelyang-portfolio.github.io`, so GitHub Pages publishes it from the root of the `main` branch.
 
1. Make sure `index.html`, `css/`, `js/`, and `assets/` are at the root of the repo.
2. Commit and push:
   ```
   git add .
   git commit -m "Update portfolio"
   git push origin main
   ```
3. In the repo, go to **Settings → Pages** and confirm the source is the `main` branch, `/ (root)` folder.
4. The site updates within a minute or two of pushing. Hard-refresh (Ctrl/Cmd+Shift+R) to bypass cached files.
 
File names on GitHub Pages are case-sensitive, so `assets/resume.pdf` and `Assets/Resume.pdf` are different paths.
 
## Preview locally
 
All paths are relative, so you can open `index.html` directly in a browser. To mimic GitHub Pages more closely, run a local server from the project folder:
 
```
python3 -m http.server 8000
```
 
Then visit `http://localhost:8000`.
 