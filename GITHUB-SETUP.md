# GitHub and Pages CMS setup

This guide is for a first-time GitHub user. It explains how to put the Viking Cup site on GitHub and edit it with Pages CMS.

## Read this first

Pages CMS will give you a **code editor with syntax highlighting**, not a drag-and-drop page builder. You will still edit HTML, but you will not have to use GitHub's file editor directly.

The current site is one hand-coded HTML page. Pages CMS can edit that file, but it cannot automatically turn every section into a form. A form-based setup would need a one-time content refactor. See the end of this guide.

---

## 1. Create a GitHub account

1. Go to https://github.com.
2. Click **Sign up**.
3. Enter an email address, password and username.
4. Verify your email.
5. Choose the free plan.

Your username will appear in the preview address later.

## 2. Create the repository

1. Sign in to GitHub.
2. Click the **+** button at the top right, then **New repository**.
3. Set:
   - Repository name: **viking-cup-2027**
   - Description: optional, for example **Viking Cup 2027 event website**
   - Visibility: **Public** is simplest for a free GitHub Pages preview.
   - Leave **Add a README file** unchecked.
4. Click **Create repository**.

A private repository also works as the source, but free GitHub Pages previews may not be available for it. You can still publish to ramblersoc.ca by copying the files.

## 3. Upload the site

1. On the repository page, click **Add file**, then **Upload files**.
2. In Windows File Explorer, open this project folder.
3. Select these items:
   - **index.html**
   - the **assets** folder
   - the **files** folder
   - **README.md**
   - **.pages.yml**
   - **GITHUB-SETUP.md**
4. Drag them into the GitHub upload area.

Do not drag the parent folder itself. Drag its contents. Otherwise GitHub creates an extra **3 Viking Cup website** folder and the site will not be at the repository root.

The **.pages.yml** file may be hidden. In Windows 11, use **View > Show > Hidden items** if needed. If it still will not upload, create it later with **Add file > Create new file** and paste the contents from the copy in this project.

5. In **Commit changes**, type **Add Viking Cup site** and click **Commit changes**.

### Check the structure

The repository root should contain:

    index.html
    .pages.yml
    README.md
    GITHUB-SETUP.md
    assets/css/styles.css
    assets/js/main.js
    assets/images/
    files/viking-cup-2027.ics

If you see **3 Viking Cup website/index.html**, the files are nested one level too deep. Move them up or re-upload the contents.

You do not need to upload:

- **Vikings running to flag.jpeg** — duplicate of the image in assets/images
- **AI promt.txt** — original brief, not part of the website

## 4. Optional: get a preview URL

This produces a public test address such as:

    https://YOUR-USERNAME.github.io/viking-cup-2027/

1. In the repository, click **Settings**.
2. Click **Pages** in the left sidebar.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Set the branch to **main** and the folder to **/ (root)**.
5. Click **Save**.
6. Wait one or two minutes, then check the **Actions** tab.
7. The Pages settings page will show the published address.

If the page shows 404, make sure **index.html** is at the repository root and Pages is set to the main branch root.

This preview is **not** ramblersoc.ca. It is only a staging copy.

## 5. Connect Pages CMS

1. Go to https://app.pagescms.org.
2. Click **Sign in with GitHub**.
3. Authorize Pages CMS.
4. Install the Pages CMS GitHub App:
   - Choose your account.
   - Prefer **Only select repositories**.
   - Select **viking-cup-2027**.
   - Click **Install**.
5. Return to Pages CMS.
6. Select **viking-cup-2027** and the **main** branch.

The sidebar should show:

- **Event page (HTML)**
- **Calendar file (ICS)**

If the repository is missing, open GitHub **Settings > Applications > Pages CMS > Configure**, add the repository, then refresh Pages CMS.

### If Pages CMS says there is no content

Check:

- **.pages.yml** is at the repository root.
- The filename is exactly **.pages.yml**.
- The YAML uses spaces, not tabs.
- You selected the **main** branch.
- The GitHub App has access to the repository.

## 6. Edit text and links

1. Open **Event page (HTML)**.
2. Use the editor search to find the text or address, for example:
   - Read Bulletin 1
   - 2mev.com
   - dge2013@gmail.com
   - Results go live
3. Change the text or the href value.
4. Click **Save** or **Commit**, then add a short message.
5. Pages CMS commits the change to GitHub. If GitHub Pages is enabled, the preview updates automatically.

For an external link, keep this pattern:

    <a href="https://example.com" target="_blank" rel="noopener">Link text</a>

### Add a news item at the top

Find this line:

    <div class="news-list">

Immediately after it, paste a copy of an existing article block and edit it. The shape is:

    <article class="news-item reveal">
      <div class="news-item__date"><span>05</span><small>Dec 2026</small></div>
      <div class="news-item__body">
        <p class="tag">News</p>
        <h3>Your headline</h3>
        <p>One or two sentences about the update.</p>
        <a class="text-link" href="#registration">Link text <svg class="icon" aria-hidden="true"><use href="#i-arrow"></use></svg></a>
      </div>
    </article>

Keep the classes exact. The **reveal** class controls the animation, and the other classes control the layout.

For an external news link, use the external icon:

    <a class="text-link" href="https://example.com" target="_blank" rel="noopener">Read more <svg class="icon" aria-hidden="true"><use href="#i-external"></use></svg></a>

### Add an image

Pages CMS is configured to use **assets/images** as its media folder, but there are no image fields in the current setup. The simplest method is:

1. In GitHub, open **assets/images**.
2. Click **Add file > Upload files**.
3. Upload the image.
4. In Pages CMS, reference it from index.html:

    <img src="assets/images/my-photo.jpg" alt="Description of the photo">

Use lowercase filenames with no spaces.

## 7. Publish to ramblersoc.ca

GitHub Pages gives you a preview. It does not automatically publish to ramblersoc.ca.

### Option A: copy the files to the WordPress host

1. In GitHub, click **Code > Download ZIP**.
2. Unzip the download.
3. In the ramblersoc.ca hosting control panel, open **File Manager**, or use FTP/SFTP.
4. Create a folder such as **public_html/viking-cup-2027/**.
5. Upload:
   - **index.html**
   - the **assets** folder
   - the **files** folder
6. Do not upload **.pages.yml**, **GITHUB-SETUP.md** or **README.md** to the public site folder.
7. Visit https://ramblersoc.ca/viking-cup-2027/.
8. Add that address to the WordPress menu.

If the address shows the WordPress 404 page instead of the event page, ask the host to exclude the **viking-cup-2027** folder from WordPress routing. The server must serve the real folder before WordPress handles the request.

The exact folder depends on the host. If WordPress is installed in public_html, a subfolder there is usually correct.

### Option B: automatic deployment

A developer can add a GitHub Actions workflow that uploads the site to the WordPress host over FTP or SFTP whenever you save changes. This removes the manual download/upload step, but needs hosting credentials and a one-time setup.

### Option C: WordPress page template

If the club wants the event page inside WordPress, with the site header/footer and editing in the WordPress admin, the static page must be converted to a WordPress page template. That is a separate development task.

## 8. What Pages CMS does and does not do

It does:

- open index.html in a code editor
- save changes to GitHub without Git commands
- edit the calendar file
- keep a commit history so changes can be undone

It does not:

- turn the current HTML sections into form fields
- provide a drag-and-drop page builder
- publish directly to ramblersoc.ca
- replace WordPress

If you want form fields for news, dates, fees and links, the site needs a one-time refactor into structured content files plus a small build step. That is a larger change; ask for it before relying on Pages CMS for non-technical editors.

## 9. Common problems

### The preview has no styling

The **assets** folder is missing or in the wrong place. The repository root should contain **assets/css/styles.css**.

### GitHub Pages shows 404

- **index.html** must be at the repository root.
- Pages must use the **main** branch and **/ (root)**.
- Wait a minute and check the **Actions** tab.

### Pages CMS does not show the Event page

- Confirm **.pages.yml** is at the repository root.
- Confirm the repository is selected in the GitHub App settings.
- Refresh the browser and reselect the repository.

### A change does not appear on ramblersoc.ca

Saving in Pages CMS updates GitHub, not the WordPress host. Repeat the copy/deploy step, or ask for automatic FTP deployment.

### I made a mistake

In GitHub, open the commit history for **index.html**, open the previous version, and restore it. Pages CMS changes are normal Git commits.
