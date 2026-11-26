# ☕ Kopi Ruang — Specialty Coffee Company Profile

[![Vercel Deployment](https://img.shields.io/badge/Deployed%20with-Vercel-black?style=for-the-badge&logo=vercel)](https://kopi-ruang-website-bay.vercel.app/)
[![Live Demo](https://img.shields.io/badge/Demo-Live%20Website-success?style=for-the-badge&logo=google-chrome)](https://kopi-ruang-website-bay.vercel.app/)
[![Tech Stack](https://img.shields.io/badge/Stack-HTML5%20%7C%20CSS3%20%7C%20Vanilla%20JS-blue?style=for-the-badge)](https://github.com/shiieer/kopi-ruang-website)

A modern, responsive, and accessible company profile website for **Kopi Ruang**, an artisanal specialty coffee café and creative workspace. 

Implemented based on the design & frontend challenge brief from **[Portolabs.id](https://portolabs.id)**.

---

## 🌐 Live Preview

- **Production URL:** [https://kopi-ruang-website-bay.vercel.app/](https://kopi-ruang-website-bay.vercel.app/)
- **GitHub Repository:** [https://github.com/shiieer/kopi-ruang-website](https://github.com/shiieer/kopi-ruang-website)

---

## ✨ Key Highlights & Features

- **Interactive 3D Menu Carousel:**
  - Dynamic card positioning with CSS 3D perspective transforms (`rotateY` & depth scaling).
  - Multi-input navigation: previous/next buttons, click-to-focus on cards, and keyboard arrow navigation.
  - Screen reader accessibility with live region announcements (`aria-live`).
- **Modern Bento Grid Layout:**
  - Live opening hour indicator with dynamic toggle status.
  - Interactive drink accent visuals and visual rating meters.
- **Store Stats & Social Proof:**
  - Highlights daily visitor count, Google rating (4.8★), local bean origin, and high-speed Wi-Fi capability.
- **Complete Menu & Location Details:**
  - Curated menu pricing for Espresso, Signatures, and Pastries.
  - Integrated Google Maps navigation and direct WhatsApp instant ordering CTA.
- **Performance & Accessibility First:**
  - Zero heavy libraries or runtime dependencies — ultra-fast load times.
  - Responsive design optimized for mobile, tablet, and desktop viewports.
  - Automatic `theme-color` meta tags matching system light/dark preferences.

---

## 🛠️ Built With

| Technology | Purpose |
| :--- | :--- |
| **HTML5** | Semantic structure, accessibility landmarks (`nav`, `main`, `section`, `footer`), ARIA attributes |
| **CSS3** | Custom variables, Flexbox, CSS Grid, 3D Transforms, Responsive Media Queries |
| **Vanilla JavaScript (ES6)** | Carousel state management, touch/keyboard interactions, layout calculations |
| **Google Fonts** | *Instrument Sans* & *Instrument Serif* |
| **Deployment** | [Vercel](https://vercel.com) |

---

## 📂 Project Structure

```text
kopi-ruang-website/
├── css/
│   └── styles.css        # Global variables, typography, layouts, bento grid & animations
├── js/
│   └── script.js         # Carousel logic, active slide transforms & keyboard navigation
├── images/
│   └── logo.png          # Café branding logo
├── index.html            # Main website markup & metadata
├── .gitignore            # Git exclusion rules
└── README.md             # Project documentation
```

---

## 💻 Running Locally

Since this is a lightweight static project, you don't need `npm` or build tools:

1. **Clone the repo:**
   ```bash
   git clone https://github.com/shiieer/kopi-ruang-website.git
   cd kopi-ruang-website
   ```

2. **Open in browser:**
   - Double-click `index.html` to open it in your default browser, or
   - Use VS Code extension **Live Server** (Right click `index.html` > *Open with Live Server*), or
   - Using Python's built-in local server:
     ```bash
     python -m http.server 3000
     ```
     Navigate to [http://localhost:3000](http://localhost:3000).

---

## 🚀 Deployment

The site is continuously deployed via **Vercel** connected to the `main` branch:

1. Automatic deployment on push to `main`.
2. Free automatic SSL certificate.
3. Edge network distribution for global speed.

---

## 🤝 Attribution & Acknowledgements

- **Brief & Concept:** Project brief inspired by [Portolabs](https://portolabs.id).
- **Frontend Development:** [@shiieer](https://github.com/shiieer)
