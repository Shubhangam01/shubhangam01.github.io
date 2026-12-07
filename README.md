# Shubhangam Shukla — personal academic website

This is a lightweight, static website built with HTML, CSS and vanilla JavaScript. It is designed to be hosted directly from the root of the GitHub Pages repository `Shubhangam01/shubhangam01.github.io`.

## Files

- `index.html` — all page content and sections
- `styles.css` — responsive dark visual design, typography, spacing and colour system
- `app.js` — mobile navigation, reading progress and project-report request behaviour
- `assets/profile-photo.jpg` — the supplied profile photograph used in the homepage

## Preview locally

You can open `index.html` directly in a browser. For a more reliable local preview, open a terminal in this folder and run:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Publish on GitHub Pages

1. Open the repository `https://github.com/Shubhangam01/shubhangam01.github.io`.
2. Upload the new `index.html`, `styles.css`, and `app.js` to the repository root, replacing the older versions.
3. Upload `assets/profile-photo.jpg` while preserving the `assets` folder path.
4. Commit the changes to the `main` branch.
5. Check the latest run under the repository's **Actions** tab. Wait for the Pages deployment to complete successfully.
6. Open `https://shubhangam01.github.io/` and hard-refresh with `Ctrl + Shift + R`.

Do not upload the enclosing ZIP file or place these files inside another `computational-observatory` folder. `index.html` must be visible at the top level of the GitHub repository.

## Privacy

The complete academic profile is presented as readable HTML on the website. Project reports are not included in this package; their request links lead to the contact section and prepare an email. Do not upload private project reports to a public GitHub repository.

If an older version of the repository contains `assets/Shubhangam_Shukla_General_CV.pdf`, delete that file from GitHub if you do not want the old downloadable CV to remain publicly accessible. This package intentionally does not include that PDF.

## Editing later

- Update text in `index.html`.
- Update colours, font sizes, spacing and layout in `styles.css`.
- Update navigation and report-request behaviour in `app.js`.
- Replace the portrait by replacing `assets/profile-photo.jpg` with another JPEG of the same filename.

External paper figures are displayed from the arXiv HTML version and link back to the source paper. The website uses Google Fonts when internet access is available and has system-font fallbacks.
