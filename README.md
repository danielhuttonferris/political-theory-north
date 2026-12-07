# Political Theory North — website

Static website for **Political Theory North**, Durham University, 10–11 June 2027.
Plain HTML/CSS/JS: no build step, no frameworks. Hosted free on GitHub Pages at
**https://politicaltheorynorth.com** (domain managed in Cloudflare).

---

## 1. Put the site on GitHub

1. Create a free account at <https://github.com> if you don't have one. Choosing a
   **GitHub organisation** (e.g. `politicaltheorynorth`) instead of a personal account
   means co-organisers can share ownership later. *Your profile → Your organizations → New organization → Free.*
2. Create a new **public** repository, e.g. `website`.
   (GitHub Pages is free for public repositories.)
3. Upload the files. The easiest way is in the browser:
   open the upload page, drag in **everything inside this folder** (including the `assets`
   folder, `CNAME` and `.nojekyll`), then click **Commit changes**. To find the upload page:
   - If the repo has no files yet, look in the **Quick setup** box at the top of the repo page
     for the small link in the sentence *"Get started by creating a new file or **uploading an existing file**"*.
   - If the repo already has a file (e.g. you ticked "Add a README"), click the **Add file**
     button above the file list → **Upload files**.
   - Or go straight to `https://github.com/YOUR-ACCOUNT/YOUR-REPO/upload/main`.
   - `.nojekyll` is a hidden file on some computers. If you can't see it, create it on GitHub:
     *Add file → Create new file*, name it `.nojekyll`, leave it empty, commit.
   - Or, if you use git:
     ```powershell
     git init; git add .; git commit -m "Initial site"; git branch -M main
     git remote add origin https://github.com/YOUR-ACCOUNT/website.git; git push -u origin main
     ```
4. In the repo go to **Settings → Pages**.
   - *Source*: **Deploy from a branch**
   - *Branch*: **main**, folder **/ (root)** → **Save**.
   After a minute the site is live at `https://YOUR-ACCOUNT.github.io/website/`.

## 2. Verify the domain with GitHub (recommended)

This stops anyone else from claiming your domain on GitHub.

This is done in your **account's** settings, not the repository's settings (the repo's
Settings → Pages only has a "Custom domain" box, no "Add a domain" button).

1. Open the account-level Pages settings:
   - personal account: <https://github.com/settings/pages>
     (or profile picture, top right → **Settings** → left sidebar, under *Code, planning, and automation* → **Pages**)
   - organisation: `https://github.com/organizations/YOUR-ORG/settings/pages`
     (or the organisation's page → **Settings** tab → left sidebar → **Pages**)
   Click **Add a domain**, enter `politicaltheorynorth.com`, click **Add domain**.
2. GitHub then shows a **TXT record** on screen: a DNS record, not a file. It has a name like
   `_github-pages-challenge-YOUR-ACCOUNT` and a long value. Copy both.
3. Add that TXT record in Cloudflare (next section, step 3), then click **Verify** on GitHub.

## 3. Point the domain at GitHub in Cloudflare

Log in to Cloudflare → choose **politicaltheorynorth.com** → **DNS → Records**.

1. **Remove conflicting records.** Delete any existing `A`, `AAAA` or `CNAME` records for
   `politicaltheorynorth.com` (shown as `@`) and `www`. Leave MX/TXT records for email alone.
2. **Add these records** (*Add record* for each). Set **Proxy status to "DNS only" (grey cloud)** for all of them:

   | Type  | Name | Content / IPv4 / IPv6        |
   |-------|------|------------------------------|
   | A     | @    | `185.199.108.153`            |
   | A     | @    | `185.199.109.153`            |
   | A     | @    | `185.199.110.153`            |
   | A     | @    | `185.199.111.153`            |
   | AAAA  | @    | `2606:50c0:8000::153`        |
   | AAAA  | @    | `2606:50c0:8001::153`        |
   | AAAA  | @    | `2606:50c0:8002::153`        |
   | AAAA  | @    | `2606:50c0:8003::153`        |
   | CNAME | www  | `YOUR-ACCOUNT.github.io`     |

   (Replace `YOUR-ACCOUNT` with your GitHub user or organisation name. No repo name, no `https://`.)
3. Add the **TXT** verification record from section 2 if you are verifying.
4. Back in GitHub: **repo → Settings → Pages → Custom domain** should already show
   `politicaltheorynorth.com` (it reads the `CNAME` file). If not, type it in and **Save**.
5. Wait for the DNS check to go green (minutes, occasionally up to a few hours), then tick
   **Enforce HTTPS**. GitHub issues the security certificate automatically.

### Why "DNS only" (grey cloud)?
GitHub needs to see your domain pointing straight at it to issue the HTTPS certificate.
Keeping the records grey is the simplest setup and works perfectly. If you later want
Cloudflare's proxy (orange cloud), first make sure HTTPS works, then set
**Cloudflare → SSL/TLS → Overview** to **Full** (never "Flexible", which causes a redirect loop).

### Troubleshooting
- *"Domain's DNS record could not be retrieved"* / certificate pending: check the records
  are grey-cloud and wait. Removing and re-adding the custom domain in Settings → Pages
  re-triggers the check.
- *Enforce HTTPS is greyed out*: the certificate isn't ready yet. Wait up to 24 hours.
- *Page shows 404*: make sure `index.html` is at the top level of the repo, not inside a sub-folder.

## 4. Contact email

The site uses **political.theory.north@gmail.com** throughout. *(Optional:* if you later want an
address on your own domain, e.g. `hello@politicaltheorynorth.com`, turn on Cloudflare
**Email → Email Routing** and forward it to the Gmail inbox, then swap the address in the HTML files.)

---

## Editing the site

You can edit any file directly on GitHub (open the file → pencil icon → *Commit changes*).
Changes go live in about a minute.

| What | Where |
|------|-------|
| Home | `index.html` |
| Conference overview (venue, registration, key dates) | `conference.html` |
| Call for papers | `call-for-papers.html` |
| Keynote bios / photos | `keynotes.html` |
| **People directory** | `assets/theorists-data.js`, with instructions at the top of the file |
| Colours and fonts | `assets/style.css` (the variables at the top) |
| Logo | built in HTML/CSS (`.logo` in `style.css`); browser-tab icon is `assets/favicon.svg` |
| Angel of the North photo (homepage) | `assets/angel-of-the-north.jpg` |

The menu has three items (Home, Conference, People). Conference has a second row of
links (Overview, Call for Papers, Keynotes). The header and footer are repeated in every
page, so if you change a menu item, change it in all five HTML pages.

### Things still marked TBC
Search the files for `TBC` to find placeholders: room, paper format, keynote titles.
Please also check the keynote bios with the speakers before launch.
