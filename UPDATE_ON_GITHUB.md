# Update your GitHub Pages website

**This package intentionally has four files at its top level. The photo is not inside an `assets` folder.**

1. Download and extract the ZIP.
2. Open your existing repository: https://github.com/Shubhangam01/shubhangam01.github.io
3. Make sure you are on **Code** and the repository's main page (root), not inside a folder.
4. Choose **Add file → Upload files**.
5. In the extracted folder, select all four files together: `index.html`, `styles.css`, `app.js`, and `profile-photo.jpg`.
6. Drag them into GitHub's upload area. Check that GitHub lists all four as root-level files, with no folder name before them.
7. Commit to `main`.
8. In **Actions**, wait for the newest Pages deployment to show a green check.
9. Visit https://shubhangam01.github.io/ and press `Ctrl + Shift + R` (or check in an Incognito window).

If you see `computational-observatory/index.html` in the upload list, stop: that would place the website inside a nested directory. Go back and select the files themselves, not the enclosing folder.

The old `assets/profile-photo.jpg` is no longer used. The new `index.html` points to `./profile-photo.jpg` at the repository root. This is deliberate, so the HTML and image are uploaded together at the same level.

If the old public CV file still exists in the repository, remove it separately if you do not want the downloadable PDF to remain public.
