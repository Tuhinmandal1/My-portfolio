# Tuhin Mandal — Portfolio

A cinematic, dark-themed personal portfolio built with plain **HTML, CSS and JavaScript** — no frameworks, no build step.

**[Live Demo](https://tuhinmandal1.github.io)** · **[GitHub](https://github.com/Tuhinmandal1)** · **[Instagram](https://www.instagram.com/tuhin__mandal__/)**

<!-- Add a screenshot: save it as assets/screenshot.png and uncomment the line below -->
<!-- ![Portfolio preview](assets/screenshot.png) -->

</div>

---

## About

I'm **Tuhin Mandal**, a Computer Science Engineering student (AI & ML) at **SRMIST**. This repository contains the source code of my personal portfolio website, where I showcase my skills, services, projects, experience and ways to contact me.

## Features

- **Animated intro** — a glowing dot becomes a bar, the name types out, then "PORTFOLIO" slides in (skippable)
- **Particle portrait hero** — my photo is rebuilt from thousands of canvas particles that react to the cursor and disperse on scroll
- **Fixed navigation** with scroll-spy underline and a mobile menu
- **About** section with a glass bio card and an infinite, two-row tech-stack marquee
- **Services accordion** — six expandable service rows
- **Selected work** — project showcase with CSS-built laptop mockups and GitHub links
- **Experience & Achievements** — a horizontal "shelf" that slides sideways as you scroll (native swipe on mobile)
- **Playground** — a playable brick-breaker game made of pixel-font "HELLO WORLD" bricks
- **Contact** — message form that opens a **pre-filled email** or a **pre-filled WhatsApp chat**
- Fully **responsive**, respects `prefers-reduced-motion`, and works offline from the file system

## Tech Stack

| Layer | Tools |
|---|---|
| Markup | HTML5 |
| Styling | CSS3 (custom properties, grid, flexbox, `backdrop-filter`) |
| Logic | Vanilla JavaScript (ES6+), Canvas 2D API, IntersectionObserver |
| Fonts | [Inter](https://fonts.google.com/specimen/Inter) and [Instrument Serif](https://fonts.google.com/specimen/Instrument+Serif) via Google Fonts |
| Tooling (optional) | Python + Pillow, only to regenerate the particle portrait |

## Project Structure

```
portfolio/
├── index.html              # Page content and structure
├── css/
│   └── style.css           # All styles (theme variables at the top)
├── js/
│   ├── main.js             # Animations, interactions, game + editable CONFIG
│   └── portrait-data.js    # Auto-generated particle data from the photo
├── assets/
│   └── photo.jpg           # Profile photo
├── tools/
│   └── make_portrait.py    # Regenerates portrait-data.js from photo.jpg
└── README.md
```

## Getting Started

No installation needed.

```bash
# 1. Clone the repository
git clone https://github.com/Tuhinmandal1/<your-repo-name>.git
cd <your-repo-name>

# 2. Open it
#    Option A: double-click index.html
#    Option B (recommended): VS Code → "Live Server" extension → Open with Live Server
#    Option C: any static server, e.g.
python -m http.server 8000      # then visit http://localhost:8000
```

## Customization

### 1. Personal details
Open `js/main.js` and edit the blocks at the very top:

```js
const CONFIG = {
  email: "you@example.com",
  whatsapp: "919876543210",     // country code + number, digits only
  phoneDisplay: "+91 98765 43210",
  location: "Chennai, India",
  github: "https://github.com/your-username",
  instagram: "https://www.instagram.com/your-handle/",
  linkedin: "",                 // leave empty to hide the icon
  defaultMessage: "Hi, I came across your portfolio and would like to connect."
};
```

- `SKILLS` — the tech-stack chips
- `CERTS` — certifications (title, issuer, date, credential URL)

### 2. Content
Bio, services, projects and experience cards live in `index.html`. Search for the section id (`#about`, `#service`, `#project`, `#experience`).

- **Add a project:** copy a whole `<article class="project">` block and edit it.
- **Use a real screenshot:** inside the project's `<div class="screen">`, replace the `.mock` block with `<img src="assets/your-shot.png" alt="Project name">`.

### 3. Photo
Replace `assets/photo.jpg` (best: head-and-shoulders on a plain light background), then regenerate the particle data:

```bash
pip install pillow
python tools/make_portrait.py
```

### 4. Theme
Colours, spacing and fonts are CSS variables at the top of `css/style.css`:

```css
:root {
  --bg: #050506;
  --fg: #ededee;
  --beige: #d6cdb9;   /* accent colour */
  --pad: clamp(20px, 5vw, 72px);
}
```

## Deployment

### GitHub Pages
1. Push this project to a GitHub repository (`index.html` at the repo root).
2. Go to **Settings → Pages**.
3. Under **Source**, choose **Deploy from a branch**, select `main` and `/ (root)`, then **Save**.
4. After a minute, the site is live at `https://<username>.github.io/<repo>/`.
   *(Name the repo `<username>.github.io` to get the clean URL `https://<username>.github.io`.)*

### Netlify / Vercel / Cloudflare Pages
Import the repository (or drag the folder onto [Netlify Drop](https://app.netlify.com/drop)). No build command and no output directory are needed — it is a static site.

### Custom domain
Add your domain in the host's dashboard, then create the DNS records it shows at your domain registrar. HTTPS is issued automatically.

## Browser Support

Latest versions of Chrome, Edge, Firefox and Safari. The particle portrait and game use the Canvas API; users with reduced-motion enabled see a simplified intro.

## Sections at a Glance

| Section | What it shows |
|---|---|
| Home | Animated intro, particle portrait, role line |
| About | Bio, education, tech stack marquee |
| Service | AI apps, frontend, custom software, AI API integration, health-tech, IoT prototyping |
| Project | Smart E-Waste Sorting System, Navora Global Solutions, AIR X Flight Booking System |
| Experience | Education, achievements, practical experience, certifications |
| Contact | Pre-filled email and WhatsApp message buttons, social links |

## Contact

- **GitHub:** [@Tuhinmandal1](https://github.com/Tuhinmandal1)
- **Instagram:** [@tuhin__mandal__](https://www.instagram.com/tuhin__mandal__/)
- **Email:** *add your email here*

## License

This project is open source under the [MIT License](LICENSE) — you are free to learn from and adapt the code. Please replace the personal content (name, photo, projects, contact details) with your own if you use it as a template.

---

<div align="center">
Designed and built by <b>Tuhin Mandal</b>
</div>
