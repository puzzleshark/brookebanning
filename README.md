# brookebanning.com

Static recreation of Brooke Banning's portfolio site (formerly Squarespace).
Plain HTML/CSS/JS, no build step. Hosted free on GitHub Pages.

## Pages

- `index.html` — homepage slideshow (Film / Web / Theatre)
- `film/index.html`, `web/index.html`, `theatre/index.html` — galleries
- `info-contact/index.html` — bio + contact/newsletter forms
- `images/` — all site images (downloaded from Squarespace, Dec 2026). NOTE: they are stored as `.svg` files wrapping the original JPEG/PNG as base64, because the tool used to create this repo could only push text files. They display normally in browsers. To normalize them into plain .jpg/.png files, clone the repo, replace each `images/*.svg` with the decoded image (or copy from Sam's local `brookebanning-site/images/`), update the `.svg` references in the HTML, and push.
- `style.css`, `main.js` — shared styling and slideshow/menu behaviour

## Editing

Edit the HTML files directly (on github.com: open a file, pencil icon, commit)
or clone the repo and edit locally. Changes to `main` deploy automatically
once GitHub Pages is enabled. To add a gallery image: upload it to `images/`
and copy an existing `<figure class="item">…</figure>` block in the page.

## Inviting Brooke

Repo → Settings → Collaborators → Add people → enter Brooke's GitHub username
(she needs a free GitHub account first). She can then edit pages in the browser.

## Forms (TODO before cutover)

GitHub Pages can't process forms. Both forms on the Info page currently point at
a placeholder: `https://formspree.io/f/REPLACE_ME`.

1. Create a free account at formspree.io with Brooke's email.
2. Create two forms (contact + newsletter), or one if preferred.
3. Replace `REPLACE_ME` in `info-contact/index.html` with the real form IDs.
4. Submit a test message and confirm it arrives.

## Enabling GitHub Pages + DNS cutover (TODO)

1. Repo → Settings → Pages → Source: "Deploy from a branch", Branch: `main`, folder `/ (root)`. Save.
2. Still in Settings → Pages, set Custom domain to `www.brookebanning.com`
   (this creates the `CNAME` file in the repo), then tick "Enforce HTTPS"
   once the certificate is issued.
3. At the DNS host (Cloudflare, after the domain migration), replace the
   Squarespace records with:
   - `CNAME  www  →  puzzleshark.github.io`
   - Apex `brookebanning.com`: A records to GitHub Pages:
     `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
     (and optionally AAAA: `2606:50c0:8000::153`, `2606:50c0:8001::153`,
     `2606:50c0:8002::153`, `2606:50c0:8003::153`).
   - Remove the old Squarespace verification CNAME and any Squarespace A/CNAME records.
4. Verify https://www.brookebanning.com loads the new site, forms work,
   then cancel Squarespace.

## Before cancelling Squarespace

- Download a full export/backup from Squarespace (Settings → Advanced → Import/Export)
  and keep it somewhere safe, even though images and text are already copied here.
- Check the newsletter subscriber list in Squarespace and export it if Brooke
  wants to keep those addresses.
- Check for any email service tied to the Squarespace account.
