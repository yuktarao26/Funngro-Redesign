# SEO Audit Report: funngro.com

**Prepared by:** [Your Name], B.Tech AIML  |  **Date:** 19 December 2026

> **Important honesty note.** Web access was limited. The only data retrieved for https://www.funngro.com/ was a stored copy of the page's `<head>` metadata (retrieved 18 Dec 2026). The page body, headings, images, scripts, robots.txt, sitemap.xml and speed were NOT available. Everything marked **Observed** below comes from that metadata. Everything marked **Not tested** needs the checklist in Section 14. Nothing is estimated or scored.

## 1. Introduction
This report reviews the basic on-page and technical SEO signals of the Funngro homepage and lists tests to complete the audit.

## 2. Website overview
Funngro is an Indian platform for teens and young people to work on tasks with brands. The homepage metadata describes brand promotion, content, referrals and sampling, paid via UPI. Claims in the metadata (such as user counts) were not verified.

## 3. Audit objectives
Check title, description, social metadata and viewport; flag what could not be verified; recommend improvements and a test checklist.

## 4-13. Findings table

| # | SEO factor | Observed status | Issue | Recommendation |
|---|---|---|---|---|
| 4 | Page title | **Observed:** "Funngro — Earn online with India's biggest brands" (about 51 characters) | None obvious. Title is clear and brand-led. | Consider adding a keyword such as "teens" or "UPI". *(Suggestion)* |
| 5 | Meta description | **Observed:** no standard `description` meta tag appeared in the retrieved metadata; an `og:description` was present. | Possible missing meta description, or the extractor omitted it. **Verify.** | Add a unique 150-160 character description. *(Suggestion)* |
| 5b | Meta keywords | **Observed:** present. | Ignored by Google; harmless. | Low priority. |
| 6 | Heading structure | **Not tested** (body not retrieved) | Unknown | Check one H1 and logical H2/H3 order with a browser extension. |
| 7 | Image optimization | **Not tested** | Unknown | Check alt text, formats (WebP/AVIF), sizes, lazy loading. |
| 8 | Mobile responsiveness | **Observed:** viewport meta present (`width=device-width, initial-scale=1.0, viewport-fit=cover`). Layout **not tested**. | Layout unknown | Run Google's Mobile-Friendly checks and test on a phone. |
| 9 | Page speed | **Not tested** | No measurements taken | Run PageSpeed Insights / Lighthouse and record scores yourself. |
| 10 | Technical: Open Graph / Twitter | **Observed:** og:title, description, image (1200x630), alt, url, locale, site_name; twitter:card summary_large_image. | Good coverage. | Confirm the og-image URL loads (it uses `funngro.com` without `www`). |
| 10b | Technical: canonical, robots, sitemap, HTTPS, structured data | **Not tested** (canonical tag not seen in retrieved metadata) | Unknown | Check `/robots.txt`, `/sitemap.xml`, canonical tag, redirects (www vs non-www), JSON-LD. |
| 10c | Theme colour | **Observed:** `#0b0f0d` | None | None. |
| 11 | Internal linking | **Not tested** | Unknown | Crawl with Screaming Frog (free tier) and check anchor text and broken links. |
| 12 | Content SEO | **Observed (metadata only):** keywords like "earn online India" appear. Body content not reviewed. | Unknown | Check keyword use, FAQs and content depth. |

## 13. Identified issues (actual vs suggested)
**Actual (from observed data):** (1) No standard meta description seen, to be verified. (2) Metadata mentions "70 lakh" users while other public pages cite different figures; claims should be consistent and verifiable.
**Everything else:** unverified, see checklist.

## 14. Recommendations and test checklist
1. View Source -> search for `<meta name="description"`, `<link rel="canonical"`, `application/ld+json`.
2. Open `/robots.txt` and `/sitemap.xml` in the browser.
3. Install the "HeadingsMap" or "SEOquake" extension to inspect headings and images.
4. Run PageSpeed Insights for mobile and desktop; note LCP, CLS and INP yourself.
5. Test with Chrome DevTools device toolbar (phone, tablet, desktop).
6. Run Google Search Console's URL Inspection if you own the site; otherwise use `site:funngro.com` in Google.
7. Run WAVE or Lighthouse Accessibility.
8. Crawl internal links for broken URLs.

## 15. Conclusion
From the limited metadata, the homepage has a clear title, strong social-sharing tags and a mobile viewport tag. A meta description needs verification. Headings, images, speed, crawlability and linking remain untested; complete the checklist above and fill the table with your own measured results before submission.
