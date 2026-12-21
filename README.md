# Amrutha Muralidhar · Product design portfolio

Plain HTML, CSS and JavaScript. No build step or external runtime dependencies. Six case studies, a skills section and a clickable Slide In prototype. Slide In, Waypoint Fleet and Mended use illustrative data; they do not access real location, rides, fleet records, bookings or payments. The other three projects are presented as private Android previews or beta work, not public app releases.

## Preview

Unzip and open `index.html` in a browser. To use a local server instead, open a terminal in the extracted folder, run `python3 -m http.server 8000`, and visit `http://localhost:8000/`.

## Publish on GitHub Pages

1. Create or open a GitHub repository. A project site can use any repo name. For a root user site, use `<your-username>.github.io`, substituting your exact username.
2. Upload the **contents** of the ZIP to the root of the repo. `index.html` and `assets/` must be at the top level, not inside an extra folder. If your upload skipped the hidden `.nojekyll` file, create it as an empty file at the root.
3. Open **Settings → Pages**. Choose **Deploy from a branch**, then **main** (or the branch you uploaded to), **/ (root)** and **Save**. If you cannot see those settings, check your admin access and whether your plan and repository visibility support Pages.
4. After deployment, use **Visit site** in **Settings → Pages**. Confirm the homepage, six cases and the Slide In demo open on your phone.

Review the copy, skills and portrait before enabling Pages; a standard Pages site may be visible to anyone. This ZIP does not publish anything.

[Official GitHub Pages publishing instructions](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Edit the site

- `index.html`: Work, About and Skills.
- `slide.html`, `mochi.html`, `fleet.html`, `atlas.html`, `cyrus.html`, `mended.html`: Case-study copy, figures and chapter navigation.
- `slide-demo.html`, `assets/ride.css`, `assets/ride.js`: Sample ride interaction with Standard/XL selection, driver match, trip and reset.
- `assets/style.css`, `assets/site.js`: Page layouts, case contents indicator and image viewer. Left/right arrows change images; Escape closes the viewer. Without scripting, image links open the original files.
- `assets/images/`: Case-study art and metadata-stripped portrait. All local asset and navigation paths are relative.
- `assets/fonts/`: Bundled Inter, Space Grotesk and IBM Plex Mono, with their SIL Open Font Licence notices.
