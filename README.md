# Muhammad Gamal | Portfolio

Personal portfolio website. Static HTML + CSS + vanilla JavaScript, **no build step, no Bootstrap, no jQuery, no missing vendor files**. It works as-is on GitHub Pages.

Live (after deploy): **https://muhammadgamalhamam.github.io/**

## What was fixed vs. the old version

| Problem in the old version | Fix |
|---|---|
| Files were flat (`index.html`, `style.css`, `main.js`) but the HTML referenced `assets/css/style.css`, `assets/js/main.js`, `assets/img/…` → 404, blank/broken page | Correct folder structure: `index.html` at root, everything else under `assets/` |
| `assets/vendor/bootstrap/css/bootstrap.min.css` and `assets/img/header.jpg`, `assets/img/favicon.ico`, all 15 portfolio images and the 15 `-full.png` images were missing | Vendor folder removed; Bootstrap/jQuery removed; hero uses a CSS gradient; favicon is `assets/img/favicon.svg`; every portfolio card has a custom SVG illustration (1200×800, animated) |
| `main.js` called `Typed`, `AOS`, `$.isotope`, `$.venobox`, `$.waypoint`, `$.ajaxForm`, `easeInOutExpo`, none of those libraries were ever loaded, so JS threw and the theme toggle, filters and form broke | `assets/js/main.js` rewritten in vanilla JS: typed effect, filter, scroll-reveal, skill bars, theme toggle, Apps Script form, zero dependencies |
| jQuery loaded twice (slim + full), Bootstrap CSS loaded twice (CDN + local) | One CSS file, three JS files (main.js, i18n.js, data.js), no duplicates |
| Resume link pointed to `assets/resume/Mohamed Gamal Hamam-Software Engineer.pdf` (spaces in name, file didn't exist, only a `.docx` was uploaded) | Real PDF at `assets/resume/Mohamed-Gamal-Hamam-Software-Engineer.pdf` (converted from the .docx, no spaces in the name) |
| Typos: `Muohammad`, `Sumary`, `Resturant`, `Websitee`, stray `"` in the hero, `fa fas-cloud-download` | Fixed; content updated from the CV (Senior, not Junior; 2026, not 2021) |
| Old meta said PHP/Laravel; About said Junior | Updated to the current CV: Senior Software Engineer, Full Stack .NET + Flutter |
| No `.nojekyll`, GitHub Pages (Jekyll) can ignore folders starting with `_` | `.nojekyll` added at the root |

## Structure

```
index.html
404.html
.nojekyll
README.md
assets/
  css/style.css
  js/main.js
  js/i18n.js
  js/data.js
  img/favicon.svg
  img/dark_illustration.svg
  img/light_illustration.svg
  img/og-image.png
  img/portfolio/*.svg      # 25 project cards (25 projects in data.js; 5 hidden via hidden: true)
  resume/Mohamed-Gamal-Hamam-Software-Engineer.pdf
```

## Deploy to GitHub Pages (5 minutes)

**Option A | user site (recommended, gives the clean URL above):**

1. On GitHub, create a **new public repository** named exactly `MuhammadGamalHamam.github.io`
2. Upload **all files in this folder** (keep the structure, `index.html` must stay at the root, not inside a subfolder)
3. Go to **Settings → Pages → Build and deployment → Source: Deploy from a branch**, Branch: `main`, Folder: `/ (root)` → Save
4. Wait 1–2 minutes, open https://muhammadgamalhamam.github.io/

**Option B | project site:** any repo name works, same Pages settings; the URL becomes `https://muhammadgamalhamam.github.io/<repo-name>/`.

> If you already have a repo with the old broken files: delete its contents first (or push this folder over it), otherwise the old `index.html` and stray files will keep being served. GitHub Pages caches for a few minutes, hard-refresh (Ctrl+Shift+R) if you still see the old page.

## Local test

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

Do **not** just double-click `index.html` and judge it, `file://` is not how Pages serves it; use the command above.

## Customising

- **Real project screenshots:** replace any `assets/img/portfolio/<slug>.svg` with a real image of the same name (`.jpg`/`.png`, then update the `img` field for that project in `assets/js/data.js` to match). No code change beyond the file name.
- **Featured projects:** E-Commerce Management System (Console Application), Bank Management System and Cliniquoo have no public GitHub link yet. Add the repo URL in `assets/js/data.js` (the `link` field of that project) when you publish them; the card then shows the GitHub link instead of the "In active development" pill.
- **Flagship systems (console applications, C# .NET 11 + SQL Server):** E-Commerce Management System (94 tables, 18 sections, 50 KPIs; offers, coupons, subscriptions, memberships, role-based access), Bank Management System (60 tables, roles, full banking operations), Cliniquoo (clinic management, Clean Code, ready for SOLID / Clean Architecture).
- **Contact form:** it posts to a Google Apps Script web app that emails Muhammad.gamal.hamam@outlook.com (sender: mohamed.gamal1586@gmail.com). The form `action` in `index.html` holds the `/exec` URL, if you ever redeploy the script, update that URL. Messages sometimes land in Outlook Junk. Mark them Not Junk and add the Gmail sender to Safe Senders.
- **Theme:** the first visit follows the browser (`prefers-color-scheme`); the moon/sun button stores the choice in `localStorage` (`MG-Theme`).
