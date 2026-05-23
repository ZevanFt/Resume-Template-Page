# 简历模板页面 📄

> 基于 Vue 3 + Vite + Tailwind CSS 构建的现代优雅简历网站模板。支持中英文双语、暗色模式、博客系统和平滑动画——几分钟即可部署上线。

[English Docs](README.md) | 中文文档

---

## ✨ 特性

- 🎨 **现代设计** — 参考 Anthropic 的美学风格，衬线字体 + 简洁布局
-  **双语支持** — 一键切换中文/英文
- 🌓 **暗色模式** — 优雅的黑白主题，平滑过渡
- 📱 **完全响应式** — 完美适配桌面端、平板和手机
- 📝 **博客系统** — 基于 Markdown 的博客，支持代码高亮
- ⚡ **快速轻量** — Vue 3 + Vite + Tailwind CSS 技术栈
- 🎭 **滚动动画** — IntersectionObserver 驱动的入场动画
- 🚀 **一键部署** — 支持 GitHub Pages、Vercel、Netlify

---

## 🚀 快速开始

### 前置要求

- Node.js 18+
- npm / yarn / pnpm

### 安装

```bash
git clone https://github.com/ZevanFt/Resume-Template-Page.git
cd Resume-Template-Page
npm install
```

### 开发模式

```bash
npm run dev
```

在浏览器中打开 http://localhost:5173。

### 生产构建

```bash
npm run build
npm run preview
```

---

## 📝 自定义指南

### 1. 编辑简历数据

在 `src/data/resume.zh.json`（中文）和 `src/data/resume.en.json`（英文）中编辑个人信息：

```json
{
  "basic": {
    "name": "你的名字",
    "title": "职位 / 头衔",
    "email": "your-email@example.com"
  }
}
```

### 2. 品牌颜色

在 `tailwind.config.js` 中修改颜色变量：

```js
colors: {
  'brand-dark': '#141413',
  'brand-light': '#faf9f5',
  'brand-orange': '#d97757',
  // ...
}
```

### 3. 字体

默认使用 `Playfair Display`（标题）和 `Lora`（正文）。在 `index.html` 中修改：

```html
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=Lora:wght@400;500&display=swap" rel="stylesheet">
```

### 4. Logo / 网站名称

在 `src/components/Header.vue` 中修改网站名称：

```vue
<router-link to="/" class="...">
  你的名字
</router-link>
```

### 5. 博客文章

在 `public/blog/` 中添加 Markdown 文件：

```
public/
└── blog/
    ├── 我的第一篇文章.md
    └── 另一篇文章.md
```

Markdown 格式：

```markdown
# 文章标题

你的文章内容...

## 章节

支持代码块语法高亮。
```

---

##  部署

### GitHub Pages

1. 推送代码到 GitHub
2. 进入 **Settings > Pages**
3. 选择源为 **GitHub Actions**
4. 站点将部署到 `https://yourname.github.io/Resume-Template-Page/`

### Vercel

1. 在 [vercel.com](https://vercel.com) 连接 GitHub 仓库
2. 自动识别框架（Vite）
3. 每次 push 自动部署
4. 在 Vercel 仪表盘中添加自定义域名

### Netlify

1. 拖放 `dist` 文件夹或连接 GitHub
2. 构建命令：`npm run build`
3. 发布目录：`dist`

---

## 📦 项目结构

```
Resume-Template-Page/
├── src/
│   ├── components/     # 可复用 UI 组件
│   ├── composables/    # Vue composable（国际化、主题、滚动动画）
│   ├── data/           # 简历数据（中英文）和 i18n 文本
│   ├── pages/          # 页面组件（首页、博客列表、博客详情）
│   ├── router/         # Vue Router 配置
│   ├── styles/         # 全局 CSS 和自定义滚动条
│   └── types/          # TypeScript 类型定义
├── public/
│   ── blog/           # Markdown 博客文章
── index.html
├── tailwind.config.js
└── vite.config.ts
```

---

## 🛠 技术栈

| 分类           | 技术              |
| -------------- | ----------------- |
| 框架           | Vue 3 + TypeScript |
| 构建工具       | Vite              |
| CSS            | Tailwind CSS      |
| 图标           | Lucide Vue Next   |
| Markdown       | marked + highlight.js |
| 路由           | Vue Router 4      |
| 部署           | Vercel / GitHub Pages / Netlify |

---

##  贡献

欢迎贡献代码！有问题欢迎提 Issue 或提交 PR。

详情请见 [CONTRIBUTING.md](CONTRIBUTING.md)。

---

## 📄 许可证

本项目使用 [MIT 许可证](LICENSE)。

---

## 🙏 致谢

- 设计灵感来自 [Anthropic](https://anthropic.com)
- 图标来自 [Lucide](https://lucide.dev)
- 字体来自 [Google Fonts](https://fonts.google.com)

---

由 [Zevan](https://github.com/ZevanFt) 用 ❤️ 构建
