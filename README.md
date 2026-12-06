# Shubhangam Shukla — Computational Observatory

This is a personal website starter customised using the information in Shubhangam's CV. It is built with plain HTML, CSS and JavaScript. **You do not need to install Node.js, React, or any programming framework to open or publish it.**

## 1. Open the website on your computer (no coding required)

1. Download `computational-observatory.zip` from the ChatGPT conversation.
2. In Windows, open your **Downloads** folder.
3. Right-click the ZIP file and choose **Extract All...**. Click **Extract**.
4. Open the extracted `computational-observatory` folder.
5. Double-click `index.html`. It should open in Edge, Chrome or another browser.
6. Click the navigation links and try the interactive Sandbox. The website is running locally on your computer; other people cannot see it yet.

Keep `index.html`, `styles.css` and `app.js` together in the same folder. The website needs all three files.

## 2. Make changes safely

The easiest editor for a beginner is Visual Studio Code (VS Code): https://code.visualstudio.com/

1. Install VS Code using its official website.
2. Open VS Code.
3. Choose **File → Open Folder...**.
4. Select the extracted `computational-observatory` folder (the folder containing `index.html`).
5. In the left sidebar, click `index.html`.
6. Press **Ctrl + F** and search for the text you want to change. For example, search for `fourth-year integrated` or a project title.
7. Change only the words between the HTML tags. Do not delete the `<` or `>` symbols around the tags.
8. Press **Ctrl + S** to save.
9. Return to the browser and press **Ctrl + R** to refresh the page.

Begin by editing text in `index.html`. Avoid editing `styles.css` (the visual design) or `app.js` (the interactive behaviour) until you are comfortable. Before a big edit, make a copy of the whole folder as a backup.

## 3. Where the website content lives

- `index.html` — the words, project descriptions, sections and links.
- `styles.css` — colours, typography, spacing, layout and mobile styling.
- `app.js` — animated network, interactive sandbox, charts, command palette and mobile menu.
- `README.md` — this guide.

## 4. Publish it free using GitHub Pages

Your CV lists the GitHub profile `github.com/Shubhangam01`. GitHub Pages can host a simple HTML/CSS/JavaScript website. Its official quickstart is: https://docs.github.com/en/pages/quickstart

Before publishing, remember that a GitHub Pages website is public. The original CV contains referee contact details; **do not upload that original PDF to the public website repository**. The website currently includes your institutional email and GitHub profile because they appear in the CV. Remove the email from `index.html` if you do not want it publicly visible.

1. Sign in to https://github.com/.
2. Click the **+** menu near the top-right and choose **New repository**.
3. Name the repository exactly `shubhangam01.github.io` (all lowercase).
4. Choose **Public**, turn on **Add a README file**, then click **Create repository**.
5. In your new repository, choose **Add file → Upload files**.
6. Open the local `computational-observatory` folder on your computer. Drag `index.html`, `styles.css` and `app.js` into the GitHub upload area. You can also upload `README.md` if you wish.
7. Scroll down and click **Commit changes**.
8. In the repository, open **Settings** and then **Pages** in the left sidebar.
9. Under **Build and deployment**, set the source to **Deploy from a branch**.
10. Choose branch **main** and folder **/(root)**, then click **Save**.
11. After GitHub finishes publishing, visit `https://shubhangam01.github.io`. The first publication can take several minutes.

When you make later changes, edit the files on your computer, save them, then upload the changed files to the same repository and commit the changes. GitHub Pages will publish the update.

## 5. Important accuracy notes

- The site describes projects and academic activities listed in the supplied CV.
- The cryptocurrency interaction-network paper links to https://arxiv.org/abs/2606.25466.
- The agent-economy Sandbox is an illustrative toy model included with this website. It is **not** an empirical MicroVelocity estimate, a result from the cited paper, or a claim about completed research.
- No referee email addresses or reference details from the CV are included.
- A LinkedIn link and a downloadable CV link are not included because the supplied CV did not provide a LinkedIn URL and the original CV includes referee contact information.

## 6. If something goes wrong

- **The page looks unstyled:** make sure `styles.css` is in the same folder as `index.html`.
- **The animations or Sandbox do not work:** make sure `app.js` is in the same folder as `index.html`.
- **You see code instead of a website:** right-click `index.html`, choose **Open with**, and select Edge or Chrome.
- **The changes do not appear:** save in VS Code (Ctrl + S), then refresh the browser (Ctrl + R).
- **The published site shows a 404:** check that the repository name is `shubhangam01.github.io`, that `index.html` is at the repository root, and that Pages is set to `main` and `/(root)`.

You can safely experiment: keep one untouched backup copy of the folder so you can restore the original files at any time.
