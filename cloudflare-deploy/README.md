# Deploying the /blog/ section to drbibinent.com (Cloudflare Pages, direct upload)

Your site is a **Cloudflare Pages project deployed by direct upload** — no git
repo drives it. That means whoever deploys (you or your developer) re-uploads
the **entire** site folder every time, either by dragging it into the
Cloudflare dashboard or by running `wrangler pages deploy <folder>`. New files
only go live once they're sitting in that same local folder before the next
upload.

## What's in this folder

```
cloudflare-deploy/
  blog/
    index.html        ← the blog listing page, ready to deploy as-is
    <slug>/index.html ← one folder per post (added as posts are written)
  README.md            ← this file
```

Everything here is written to match the **live site's current design exactly**
(same CSS tokens, fonts, header/footer, schema.org patterns) — pulled directly
from your live `/vertigo-balance/` page on 3 Dec 2026, including the real
Kerala State Medical Council registration number already on your site.

## One-time setup steps

1. **Locate your current deploy folder** — the folder on your/your developer's
   computer that gets uploaded to Cloudflare Pages. It should contain
   `index.html`, `vertigo-balance/`, `sinus-surgery-fess/`, etc. at its root.
2. **Copy `blog/` from this repo into that folder**, so it sits alongside the
   other section folders:
   ```
   your-deploy-folder/
     index.html
     vertigo-balance/
     sinus-surgery-fess/
     blog/              ← copied in from here
       index.html
       <slug>/index.html
   ```
3. **Add the new URLs to `sitemap.xml`** in that same folder. Insert before
   the closing `</urlset>`:
   ```xml
   <url><loc>https://drbibinent.com/blog/</loc><lastmod>YYYY-MM-DD</lastmod><changefreq>weekly</changefreq><priority>0.6</priority></url>
   <url><loc>https://drbibinent.com/blog/<slug>/</loc><lastmod>YYYY-MM-DD</lastmod><changefreq>monthly</changefreq><priority>0.6</priority></url>
   ```
   (one `<url>` line per post, matching whatever's actually in `blog/`)
4. **Deploy** using whichever method you normally use:
   - **Dashboard drag-and-drop:** Cloudflare dashboard → Workers & Pages →
     your project → Deployments tab → drag the whole updated folder in.
   - **Wrangler CLI:** from inside the deploy folder,
     `wrangler pages deploy . --project-name=<your-project-name>`
     (your developer will know the project name; `wrangler whoami` confirms
     you're logged into the right Cloudflare account first).
5. **Verify:** once deployed, check `https://drbibinent.com/blog/` and
   `https://drbibinent.com/blog/<slug>/` load, and run them through
   [Google's Rich Results Test](https://search.google.com/test/rich-results)
   to confirm the schema validates.
6. **Resubmit the sitemap** in Google Search Console (Sitemaps → re-submit
   `sitemap.xml`) so the new URLs get crawled sooner.

## Every week after that

1. Claude writes `cloudflare-deploy/blog/<slug>/index.html` for the new post
   and adds a `<a class="post-card">` entry to `cloudflare-deploy/blog/index.html`
   (replacing or joining the "coming soon" placeholder).
2. You (or your developer) copy the new/changed files into the real deploy
   folder and run the same deploy step as above.
3. Add the new URL to `sitemap.xml` as in step 3 above.

## Suggested small change to your homepage

Your homepage's "Health Information" section has a **Written Guides** card
currently linking out to an external Manorama article:

```html
<a class="card edu-card reveal d2" href="https://www.manoramaonline.com/health/well-being/2026/06/16/persistent-postural-perceptual-dizziness-pppd.html" ...>
```

Once `/blog/` has a post or two, consider pointing that card at your own
blog instead (or adding a second card for it), so homepage traffic reaches
your in-house content first:

```html
<a class="card edu-card reveal d2" href="/blog/" ...>
  ...
  <h3>Written Guides</h3>
  <p>In-depth articles on vertigo, hearing, sinus problems and more.</p>
</a>
```

This is a one-line edit for whoever maintains the homepage file — not
something in this `cloudflare-deploy/` folder, since it touches an existing
live file rather than adding a new one.

## Sitemap note (13 Dec 2026)

The site is actually now deployed via the Cloudflare Workers API (see the
root repo's `blog/README.md`), not the Pages direct-upload flow this file
originally described, and `sitemap.xml` lives at `cloudflare-deploy/site/sitemap.xml`
in git rather than only in a separate local deploy folder. When a new post
is added, its URL is added there directly (and `/blog/`'s and its category's
`lastmod` are bumped) rather than by following step 3 above by hand.
`/blog/hearing-loss-when-to-test/` was added there on 13 Dec 2026 together
with this week's post.

## Longer-term recommendation

Because there's no git behind the live site, there's no history and no easy
way to tell "is this local folder actually what's live right now?" If you
ever want to reduce that risk, the standard fix is connecting a **Cloudflare
Pages Git integration** to a repo (this one or a new one) instead of direct
upload — then every push auto-deploys and you get a real change history.
Not urgent, but worth it once the blog is a regular habit. Ask me if you
want help setting that migration up later.
