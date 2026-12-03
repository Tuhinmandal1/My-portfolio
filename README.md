# Tuhin Mandal — Portfolio

Plain HTML + CSS + JavaScript. No build step, no installs.

## Run it
- Open the folder in VS Code → install the **Live Server** extension → right-click `index.html` → *Open with Live Server*.
- (Double-clicking `index.html` also works.)

## Files
| File | What it does |
|---|---|
| `index.html` | All page content: bio, services, projects, experience cards, contact |
| `css/style.css` | All styling. Colours/sizes are variables at the top (`:root`) |
| `js/main.js` | Animations + **your details** (`CONFIG`, `SKILLS`, `CERTS` at the very top) |
| `js/portrait-data.js` | Auto-generated particle version of your photo |
| `assets/photo.jpg` | Your photo |
| `tools/make_portrait.py` | Regenerates `portrait-data.js` after changing the photo |

## Things you MUST update (top of `js/main.js`)
- `email` – your real email (contact buttons + card use it)
- `whatsapp` – country code + number, digits only, e.g. `919876543210`
- `phoneDisplay`, `location`, `linkedin` (optional)
- `CERTS` – your real certifications (title, issuer, date, credential link)

## Common edits
- **Hero role line:** `index.html` → `.hero-role`
- **Bio / services / projects text:** `index.html` (search for the section id)
- **Project screenshots:** inside a project's `<div class="screen">`, replace the `.mock` div with `<img src="assets/yourshot.png" alt="">`
- **New project:** copy one whole `<article class="project ...">` block
- **Change photo:** replace `assets/photo.jpg`, then `pip install pillow` and `python tools/make_portrait.py`
- **Colours:** `--beige`, `--bg`, `--fg` in `css/style.css`
