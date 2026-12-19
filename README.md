# Funngro – Website Redesign & SEO Audit (Student Concept Project)

Unofficial two-page redesign of Funngro (Teen page + Company page) using only HTML5, CSS3 and vanilla JavaScript.
Not affiliated with Funngro. The enquiry form is a **demo**: it validates input in the browser and sends nothing.

## Folder structure
```
Funngro_Redesign/
├── index.html      (Teen page)
├── company.html    (Company page)
├── style.css
├── script.js
├── robots.txt
├── sitemap.xml
├── README.md
└── SEO_Audit_Report.md   (copy into Word -> export PDF)
```

## Run locally
1. Download/unzip the folder.
2. Double-click `index.html` (opens in your browser). No install needed.
3. Optional: in VS Code install "Live Server", right-click `index.html` -> Open with Live Server.

## Deploy on GitHub Pages
1. Create a free account at github.com.
2. Click **New repository**, name it `Funngro_Redesign`, set it to **Public**, click **Create**.
3. Click **uploading an existing file**, drag in ALL files from the folder (keep them at the top level, not inside a subfolder), then **Commit changes**.
4. Go to **Settings -> Pages**. Under **Build and deployment**, choose **Deploy from a branch**, branch `main`, folder `/ (root)`, click **Save**.
5. Wait 1-3 minutes. Your site appears at `https://YOUR-USERNAME.github.io/Funngro_Redesign/`.
6. **Replace the placeholder URL** `https://YOUR-USERNAME.github.io/Funngro_Redesign/` in: `index.html` and `company.html` (canonical + og:url tags), `robots.txt`, `sitemap.xml`. Use Find & Replace in VS Code, then commit again.
7. Optional: submit `sitemap.xml` in Google Search Console.

## Beginner tips
- Colours live at the top of `style.css` (`:root` variables). Change them to re-theme everything.
- Colours are inspired by Funngro's dark theme colour (#0b0f0d); the lime/mint accents are my own choices.
- Optional upgrade: add a 1200x630 `og-image.jpg` and an `og:image` tag for nicer link previews.

## Honest limitations
- No real backend, accounts or payments.
- No testimonials, statistics or partner logos were invented.
- Category tags mark which items come from funngro.com's description and which are example ideas.
