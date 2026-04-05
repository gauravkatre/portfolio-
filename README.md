# Gaurav Katre — Portfolio Website

A dark-themed, animated developer portfolio inspired by the VS Code aesthetic.

## 📁 Project Structure

```
gaurav-portfolio/
│
├── index.html              ← Main HTML (all sections)
│
├── css/
│   ├── base.css            ← Variables, reset, body, scrollbar, footer
│   ├── nav.css             ← Pill-shaped floating navigation
│   ├── hero.css            ← Hero section + code card + floating chips
│   └── sections.css        ← Skills · Experience · Education · Projects · Contact
│
├── js/
│   ├── cursor.js           ← Custom cursor + hover enlarge effect
│   ├── nav.js              ← Active link highlight on scroll
│   ├── hero.js             ← Typewriter roles + code card animation + 3D tilt
│   ├── skills.js           ← Orbital skill balls (3 rings, drag & snap physics)
│   └── reveal.js           ← Scroll reveal + contact form handler
│
└── README.md
```

## 🚀 How to run

Just open `index.html` in any modern browser — no build step required.

```bash
# With VS Code Live Server
Right-click index.html → "Open with Live Server"

# Or with Python
python -m http.server 3000
# then visit http://localhost:3000
```

## ✏️ How to customise

| What to change          | Where                          |
|-------------------------|--------------------------------|
| Name / tagline          | `index.html` → `#home` section |
| Typewriter roles        | `js/hero.js` → `roles[]` array |
| Code card content       | `js/hero.js` → `lines[]` array |
| Floating chips text     | `index.html` → `.float-chips`  |
| Skill balls             | `js/skills.js` → `skillDefs[]` |
| Projects                | `index.html` → `#projects`     |
| Experience / Education  | `index.html` → respective sections |
| Contact links           | `index.html` → `.clinks`       |
| Colors / theme          | `css/base.css` → `:root` vars  |
| Resume file             | `js/hero.js` → `resumeBtn` handler |

## 🎨 Tech used

- Vanilla HTML · CSS · JavaScript (no frameworks, no build tools)
- Google Fonts: `Inter` + `Fira Code`
- Canvas API for the orbital skill balls
