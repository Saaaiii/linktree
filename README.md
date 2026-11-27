# 🔗 Personal Identity & Linktree Hub

A minimalist, responsive personal link-in-bio web application built with **React** and **Vite** to showcase my digital identity and connect visitors directly to my social platforms in one click.

🌐 **Live Demo:** [https://linnktree.netlify.app/](https://linnktree.netlify.app/)

---

## ✨ Features

- **Editorial Personal Branding:** Clean, distraction-free layout highlighting profile photo, verified badge, and bio.
- **Interactive Pop-Out Link Drawer:** Smooth toggleable drawer revealing direct action buttons for social profiles and contact channels.
- **One-Click Social Routing:** Direct links to **Instagram**, **Facebook**, **WhatsApp**, **LinkedIn**, and **Email**.
- **Mobile-First & Responsive:** Optimized for fast loading and clean display across mobile phones, tablets, and desktops.
- **Zero-Backend Architecture:** Pure static frontend deployed on **Netlify** for instant load speeds and 100% uptime.

---

## 🛠️ Tech Stack

- **Frontend:** React 19, Vite
- **Icons:** React Icons (`react-icons`)
- **Styling:** Custom CSS3 (Responsive Flexbox, Smooth Transitions, Google Fonts)
- **Deployment:** Netlify

---

## 🚀 Getting Started Locally

### 1. Clone the repository
```bash
git clone https://github.com
cd YOUR_REPO_NAME
```

### 2. Install dependencies
```bash
npm install
```

### 3. Run the development server
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser to view the app.

---

## 🎨 Customization

All personal details, profile image paths, and social links are centralized in the `PROFILE` object inside `src/App.jsx`:

```javascript
const PROFILE = {
  name: 'Saravana Sakthivel Saisundar',
  verified: true,
  tagline: 'Software Developer • Tech Enthusiast',
  avatar: '/avatar.jpg',
  // Update socialIcons & links arrays with your URLs
};
```

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
