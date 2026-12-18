# Michael Yang — Engineering Portfolio

A single-page portfolio for a mechanical engineering student. It has an interactive hero (particle constellation, cursor spotlight, typewriter tagline), image-card projects that open in a modal carousel, and a light/dark theme toggle. It is plain HTML, CSS, and JavaScript with no build step or dependencies. The only external resource is the Inter font from Google Fonts.

Live site: https://michaelyang-portfolio.github.io

## Files

```
index.html        Page structure and static content (nav, hero, about, contact, modal shell)
css/style.css     All styling: theme variables, layout, animations, responsive rules
js/script.js      Project data, card rendering, hero effects, modal/carousel, theme toggle
assets/           Resume PDF and project images
```

## How the site works

- **Hero:** a canvas particle constellation that connects to the cursor, an orange spotlight that follows the mouse, a parallax name, and a typewriter tagline that cycles through phrases.
- **Projects:** cards are generated from the `projects` array at the top of `js/script.js`. They are not written in the HTML. Clicking a card opens a modal with an image carousel, status badge, full description, and tools list.
- **Theme:** colors are CSS variables. The toggle in the nav sets `data-theme="dark"` on `<html>`.
- **Scroll reveal:** sections with the `.reveal` class fade in via an `IntersectionObserver`.

## Editing content

### Text and links (`index.html`)
Lines marked `<!-- EDIT -->` are the ones to change:
- Page title, nav brand, and hero name
- About bio
- Email, LinkedIn, and GitHub links in the Contact section
- Footer name

### Rotating tagline (`js/script.js`)
Edit the `phrases` array under "Rotating tagline".

### Projects (`js/script.js`)
Each project is one object in the `projects` array:

```js
{
  title: "Project Name",
  desc: "One-line summary shown on the card.",
  status: "completed",          // "completed" | "ongoing" | "planned"
  tools: "SolidWorks, ANSYS, Python",
  full: "Longer description shown in the modal.",
  images: ["assets/my-project-1.jpg", "assets/my-project-2.jpg"]
}
```

- The **first image** is used as the card background, and all images appear in the modal carousel.
- Each project needs at least one image, or the card and modal will be blank.
- To add a project, copy an object, paste it after a comma, and edit it. The order in the array is the order on the page.
- Badge colors come from `.badge--completed`, `.badge--ongoing`, and `.badge--planned` in `style.css`.

### Resume
Save your resume as `assets/resume.pdf`. It is linked from the nav and from the About section.

### Colors and theme (`css/style.css`)
All colors are variables at the top of the file:
- `:root` holds the light theme and `[data-theme="dark"]` holds the dark theme.
- Change `--accent`, `--accent-soft`, and `--accent-rgb` together to re-color the site. `--accent-rgb` must match `--accent`, because the spotlight glow uses it.
- `--particle` controls the constellation color.

## Before publishing — checklist

- [ ] Replace the placeholder projects (Robotic Gripper, Thermal Test Rig, Foldable Drone Frame) with real ones
- [ ] Add the project images referenced in `images` to `assets/`
- [ ] Update the LinkedIn and GitHub URLs in `index.html` (they currently point to `/username`)
- [ ] Add `assets/resume.pdf`
- [ ] Update the bio and tagline phrases
- [ ] Check the site on a phone-width screen (the nav is tight below ~400px)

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
4. The site updates within a minute or two of pushing.

## Preview locally

Opening `index.html` directly works for most things, but root-relative paths like `/assets/resume.pdf` won't resolve from a `file://` URL. Run a local server from the project folder instead:

```
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.