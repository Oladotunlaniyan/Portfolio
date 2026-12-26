# SEO playbook: laniyanabdulqawi.com

Written 2026-12-26 for https://www.laniyanabdulqawi.com (Next.js 16 App Router, prerendered, hosted on Vercel).
The code changes are done. This file covers what changed and what still needs a person.

## Scorecard

| | Before (live site) | After (local production build) |
|---|---|---|
| Audit score | 75 / C | 97 / A |
| Errors / warnings | 0 / 21 | 0 / 0 |
| Audited pages with a unique title and description | 3 / 6 | 6 / 6 |
| Structured data | none | Person, WebSite, ProfilePage, CollectionPage, ContactPage, BreadcrumbList |
| Local images, home page | 9.5 MB | 0.5 MB |
| Local images, Outpost | 13.6 MB | 0.4 MB |

Image totals compare every original file with its optimised version at about 828px wide. Browsers lazy-load, so a real visit downloads less in both cases.
Not yet checked: Core Web Vitals and the live share preview, which need a deploy.

## What was implemented

- **Site config:** `src/lib/site.ts` holds the URL, name, description, and `pageMetadata()`.
- **Titles, descriptions, canonicals, social tags:** every page in `src/app/**/page.tsx`. Contact and Civic Tech are client components, so theirs are in `layout.tsx`.
- **Share image (1200×630):** `src/app/opengraph-image.tsx`.
- **Icons and manifest:** `src/app/icon.tsx`, `apple-icon.tsx`, `manifest.ts`. The site had no favicon, so the icon is a simple "L." based on the navbar wordmark.
- **Crawling:** `src/app/robots.ts`, `src/app/sitemap.ts`, `public/llms.txt`.
- **Structured data:** `src/lib/schema.ts`, rendered by `src/components/json-ld.tsx`.
- **Redirects:** `/engineering`, `/writing`, and `/workshops` are now permanent (308) instead of temporary (307).
- **Images:** large photos, screenshots, and covers use `next/image`. External image hosts are listed in `next.config.ts`.
- **Headings:** the contact form headings are now `h2`, so the outline no longer skips a level.

## Decisions to review

- **`/engineering/civic-tech` is hidden from search.** Its donation window shows "[I WILL PROVIDE THIS]" as the wallet. Fill in `src/lib/civic-tech-config.ts`, then remove `robots` from that folder's `layout.tsx` and add the path to `src/app/sitemap.ts`.
- **AI crawlers are allowed**, because being cited in AI answers helps a personal brand. Change this in `src/app/robots.ts`.
- **No video markup.** Google needs an upload date for each video, and `src/lib/data.ts` has none.

## Launch checklist

- [ ] Deploy to production.
- [ ] Google Search Console: add a Domain property for `laniyanabdulqawi.com`, then submit `https://www.laniyanabdulqawi.com/sitemap.xml`.
- [ ] Search Console, URL Inspection: request indexing for `/`, `/about`, `/studio`, `/communities`, and `/blog`.
- [ ] Bing Webmaster Tools: import the site from Search Console.
- [ ] Vercel, Domains: redirect `laniyanabdulqawi.vercel.app` to the main domain. It currently serves a full copy of the site.
- [ ] Set the website link to `https://www.laniyanabdulqawi.com` on LinkedIn, GitHub, X, YouTube, Hashnode, and Dev.to.
- [ ] Test the home page in PageSpeed Insights and LinkedIn Post Inspector.

## Roadmap

### Next 30 days
1. **Publish articles on this domain.** All 19 blog entries link elsewhere, so Hashnode and Dev.to earn the search traffic. Add `/blog/[slug]`, start with the QR code, Waku, and DevRel articles, and set each external copy's canonical URL to this site.
2. **Give projects their own pages.** Outpost projects open in a pop-up with no URL, so none can rank. Start with DevFest Ilorin, Drug Guard, and SendHelp at `/studio/[slug]`.
3. **Link to `/devrel`.** Nothing on the site links to it. Add it to the footer or the About page.

### Next 90 days
1. **Add a speaking page** with topics, a short bio, a headshot, and past talks, aimed at event organisers.
2. **Ask for links** from DevFest Ilorin, Open Designers, Logos, and other event pages that already mention this work.

### Page ideas

| Page | Search it answers |
|---|---|
| `/blog/how-qr-codes-work` | how do qr codes work |
| `/blog/waku-tutorial` | waku protocol tutorial |
| `/blog/what-is-devrel` | what is developer relations |
| `/speaking` | tech speaker nigeria |

## Every time you add a page

1. Export `metadata = pageMetadata({ title, description, path })`, with a title of about 35 characters and a description of 140 to 155.
2. Add the path to `src/app/sitemap.ts`.
3. Render `<JsonLd data={pageSchema(...)} />`.
4. Use `next/image` for photos and link to the page from at least one other page.

## Monitoring

- **Weekly for the first month:** Search Console, Pages report, for indexing problems.
- **Monthly:** Search Console, Performance. Rewrite titles on pages with many impressions and few clicks.
- **Quarterly:** search the name in Google and ask ChatGPT, Perplexity, Gemini, and Claude about it. Correct anything outdated in `/about` and `llms.txt`.
