# Shubhangam Shukla — Personal Website

A dark, editorial personal academic website with restrained yellow and green accents. Built with plain HTML, CSS and JavaScript, so it can be opened and published without installing a framework.

## Files

- `index.html` — all text, sections, project details, CV links and figure captions.
- `styles.css` — responsive layout, colours, typography and visual effects.
- `app.js` — scroll reveals, active navigation, mobile menu and quick navigation.
- `assets/Shubhangam_Shukla_General_CV.pdf` — public general CV copy. The referee section has been removed from this website copy.
- `assets/profile-photo.jpg` — add your portrait here (not included yet).

## Open locally

1. Extract the ZIP archive.
2. Open the `computational-observatory` folder.
3. Double-click `index.html` to open the website in Edge or Chrome.

For a local server, open Command Prompt in this folder and run:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Add your portrait

1. Choose a clear, professional portrait photograph.
2. Make a copy and name the copy exactly `profile-photo.jpg`.
3. Put it inside the `assets` folder, next to `Shubhangam_Shukla_General_CV.pdf`.
4. Refresh the website. The photo will replace the initials placeholder automatically.

A vertical portrait works best. Use a photograph you are comfortable making public.

## Update your website on GitHub Pages

1. Open your local `computational-observatory` folder.
2. Go to the GitHub repository `Shubhangam01/shubhangam01.github.io`.
3. Choose **Add file → Upload files**.
4. Upload the updated `index.html`, `styles.css`, and `app.js` files, and upload the entire `assets` folder with its contents. If GitHub does not accept a folder drag-and-drop, open `assets` locally and upload the files in it after creating an `assets` folder in the repository using **Add file → Create new file** and naming the file `assets/.gitkeep`.
5. Commit the changes directly to `main`.
6. Refresh `https://shubhangam01.github.io` after GitHub Pages finishes deploying.

Do not delete the repository's existing Pages settings. They are already configured to deploy from `main / (root)`.

## Project reports that are not for open publication

The project reports are not bundled with this site. The research-experience entries have **Request project report** email links instead. This avoids making unpublished or restricted reports publicly downloadable by accident. Later, if you decide to share a specific report, you can provide a link to a permission-controlled Drive/OneDrive file and the corresponding card can be updated. A GitHub Pages file is public to anyone who visits the site.

## Research paper figures

Figures 3, 4 and 5 are displayed from the paper's arXiv HTML page:

- https://arxiv.org/html/2606.25466v3/Fig3.png
- https://arxiv.org/html/2606.25466v3/Fig4.png
- https://arxiv.org/html/2606.25466v3/Fig5.png

The paper page lists a CC BY 4.0 licence. The website attributes the figures to the paper and links back to the source. These images are remotely hosted by arXiv; the captions remain visible if the source image cannot load.

## CVs

- General CV: a public copy of the supplied PDF with the referee section removed.
- Europass CV: not supplied yet, so the website shows a clearly labelled placeholder rather than a broken link. Add the final PDF to `assets/` and update its link in `index.html` when ready.

## Project reports and presentations

The CV lists reports, certificates and a poster, but those files were not included with the materials supplied for this update. Do not add any file until you are comfortable sharing it publicly or have configured access permissions outside GitHub Pages.

## Personal details to update later

- Replace the portrait placeholder with `assets/profile-photo.jpg`.
- Add any additional hobbies you would like to mention.
- Add the Europass CV PDF when ready.
- Add direct report links only after deciding who should be able to access them.
- Add poster/certificate links when you provide those files.
- Expand the future `Ideas & possible collaborations` section when you want to publish research directions.

## Important accuracy notes

- The research paper section says **accepted for publication (2026)**, matching the supplied CV.
- The three figures are from arXiv:2606.25466v3 and have individual figure numbers/captions.
- The CV footer contains the GitHub profile and institutional email; referee information has been removed from the public copy.
- The website does not claim that the project reports are publicly available.
