# Resume Template Page 📄

> A modern, elegant resume website template built with Vue 3 + Vite + Tailwind CSS. Features bilingual support, dark mode, blog system, and smooth animations — ready to deploy in minutes.

English | [中文文档](README-zh_CN.md)

---

## ✨ Features

-  **Modern Design** — Inspired by Anthropic's aesthetic with serif typography and clean layout
-  **Bilingual Support** — Switch between Chinese and English with one click
- 🌓 **Dark Mode** — Elegant light/dark theme with smooth transitions
-  **Fully Responsive** — Perfect on desktop, tablet, and mobile
- 📝 **Blog System** — Markdown-based blog with syntax highlighting
- ⚡ **Fast & Lightweight** — Vue 3 + Vite + Tailwind CSS stack
-  **Scroll Animations** — IntersectionObserver-powered entrance effects
- 🚀 **One-Click Deploy** — Support GitHub Pages, Vercel, Netlify

---

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- npm / yarn / pnpm

### Installation

```bash
git clone https://github.com/ZevanFt/Resume-Template-Page.git
cd Resume-Template-Page
npm install
```

### Development

```bash
npm run dev
```

Open http://localhost:5173 in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

---

##  Customization Guide

### 1. Edit Resume Data

Edit your personal info in `src/data/resume.zh.json` (Chinese) and `src/data/resume.en.json` (English):

```json
{
  "basic": {
    "name": "Your Name",
    "title": "Job Title",
    "email": "your-email@example.com"
  }
}
```

### 2. Brand Colors

Modify color variables in `tailwind.config.js`:

```js
colors: {
  'brand-dark': '#141413',
  'brand-light': '#faf9f5',
  'brand-orange': '#d97757',
  // ...
}
```

### 3. Fonts

Default fonts are `Playfair Display` (headings) and `Lora` (body). Change in `index.html`:

```html
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=Lora:wght@400;500&display=swap" rel="stylesheet">
```

### 4. Logo / Site Name

Edit the site name in `src/components/Header.vue`:

```vue
<router-link to="/" class="...">
  Your Name
</router-link>
```

### 5. Blog Posts

Add markdown files in `public/blog/`:

```
public/
└── blog/
    ├── my-first-post.md
    └── another-post.md
```

Markdown format:

```markdown
# Post Title

Your post content...

## Section

Code blocks with syntax highlighting are supported.
```

---

## 🚀 Deployment

### GitHub Pages

1. Push code to GitHub
2. Go to **Settings > Pages**
3. Select source as **GitHub Actions**
4. Site will be deployed to `https://yourname.github.io/Resume-Template-Page/`

### Vercel

1. Connect GitHub repository on [vercel.com](https://vercel.com)
2. Auto-detects framework (Vite)
3. Deploy automatically on every push
4. Add custom domain in Vercel dashboard

### Netlify

1. Drag and drop `dist` folder or connect GitHub
2. Build command: `npm run build`
3. Publish directory: `dist`

---

## 📦 Project Structure

```
Resume-Template-Page/
├── src/
│   ├── components/     # Reusable UI components
│   ├── composables/    # Vue composables (i18n, theme, scroll animation)
│   ├── data/           # Resume data (zh & en) and i18n texts
│   ├── pages/          # Page components (Home, Blog List, Blog Detail)
│   ├── router/         # Vue Router configuration
│   ├── styles/         # Global CSS with custom scrollbar
│   └── types/          # TypeScript type definitions
├── public/
│   ── blog/           # Markdown blog posts
├── index.html
├── tailwind.config.js
└── vite.config.ts
```

---

## 🛠 Tech Stack

| Category       | Technology          |
| -------------- | ------------------- |
| Framework      | Vue 3 + TypeScript  |
| Build Tool     | Vite                |
| CSS            | Tailwind CSS        |
| Icons          | Lucide Vue Next     |
| Markdown       | marked + highlight.js |
| Router         | Vue Router 4        |
| Deployment     | Vercel / GitHub Pages / Netlify |

---

##  Contributing

Contributions are welcome! Feel free to open issues or submit PRs.

See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).

---

##  Acknowledgments

- Design inspiration from [Anthropic](https://anthropic.com)
- Icons by [Lucide](https://lucide.dev)
- Fonts from [Google Fonts](https://fonts.google.com)

---

Made with ❤️ by [Zevan](https://github.com/ZevanFt)
