# Update the live website on GitHub Pages

You do **not** need to create a new repository or change GitHub Pages settings.

## Before uploading

1. Download and extract `computational-observatory-redesign.zip`.
2. Open the extracted `computational-observatory` folder.
3. Inside it, you should see `index.html`, `styles.css`, `app.js`, and an `assets` folder containing `profile-photo.jpg`.

## Upload the replacement files

1. Open your repository: <https://github.com/Shubhangam01/shubhangam01.github.io>.
2. Make sure you are on the **Code** tab and the `main` branch.
3. Click **Add file → Upload files**.
4. Open the extracted folder on your computer.
5. Select `index.html`, `styles.css`, and `app.js` and drag them into GitHub's upload area. They must be uploaded to the repository's top level (the same level where the old `index.html` is located).
6. Open the local `assets` folder and upload `profile-photo.jpg` into the existing GitHub `assets` folder. If GitHub does not allow you to select the destination folder in the upload flow, open the repository's `assets` folder first and then choose **Add file → Upload files**.
7. Scroll down and click **Commit changes**. Commit directly to `main`.

**Important:** Do not upload the ZIP itself. Do not upload the whole enclosing folder as a nested folder. The final GitHub repository should look like this:

```text
shubhangam01.github.io/
├── index.html
├── styles.css
├── app.js
└── assets/
    └── profile-photo.jpg
```

## Remove the old downloadable CV (if it is still in GitHub)

If your repository still contains `assets/Shubhangam_Shukla_General_CV.pdf`, open that file in GitHub, click the delete/trash icon, and commit the deletion. The updated website does not link to or include a downloadable CV.

## Confirm deployment

1. In GitHub, open **Actions**.
2. Open the newest **pages build and deployment** run. Wait until it shows a green check mark.
3. Visit <https://shubhangam01.github.io/>.
4. Press `Ctrl + Shift + R` to force-refresh. You can also test in an Incognito window.

If the portrait does not show, check that the path is exactly `assets/profile-photo.jpg` (lowercase) and that the image is inside the `assets` folder at the repository root.
