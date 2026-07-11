# ⚛️ React Blog UI

A **modern, production-quality Blog UI** built with **React 19** and **Vite** — designed as a college/internship assignment to demonstrate core React fundamentals through a real-world, professional-grade application.

---

## 📌 Description

React Blog UI is a fully functional, responsive blog interface that showcases how to build real-world web applications with React. It features a premium glassmorphism design, live search, category filtering, and JSON-driven content — all without any external UI libraries.

---

## ✨ Features

| Feature | Description |
|---|---|
| 🏗️ Reusable Components | Modular architecture with Header, SearchBar, Filter, PostCard, Footer |
| 📂 JSON-Driven Content | All 15 blog posts loaded dynamically from `posts.json` |
| 🔍 Live Search | Instant filtering by title, description, category, and author |
| 🏷️ Category Filter | Dynamic filter buttons built from data — no hardcoded categories |
| 📊 Statistics Bar | Live stats: total posts, categories, and current matching results |
| 🌙 Glassmorphism Hero | Stunning dark hero with animated background orbs |
| 🃏 Premium Cards | Category-colored gradient cards with hover lift animations |
| 📱 Fully Responsive | Pixel-perfect on Desktop, Tablet, and Mobile |
| ♿ Accessible | ARIA labels, semantic HTML, keyboard navigable |
| 🔝 Back to Top | Smooth-scroll button that appears after scrolling |
| 🍔 Mobile Menu | Animated hamburger menu for small screens |

---

## 📁 Folder Structure

```
React-Blog-UI/
│
├── index.html              # SEO-optimized HTML entry point
├── package.json            # Project metadata & scripts
├── vite.config.js          # Vite configuration
├── README.md               # This file
│
├── public/                 # Static public assets
│
└── src/
    ├── main.jsx            # React 19 app bootstrap (createRoot)
    ├── App.jsx             # Root component — state management & layout
    ├── App.css             # Hero, stats bar, grid, empty state styles
    ├── index.css           # Global reset, CSS variables, typography
    │
    ├── components/
    │   ├── Header.jsx      # Sticky glassmorphism navbar + mobile menu
    │   ├── Header.css
    │   │
    │   ├── SearchBar.jsx   # Controlled search input with clear button
    │   ├── SearchBar.css
    │   │
    │   ├── Filter.jsx      # Category filter buttons with count badges
    │   ├── Filter.css
    │   │
    │   ├── PostCard.jsx    # Reusable blog post card component
    │   ├── PostCard.css
    │   │
    │   ├── Footer.jsx      # Professional multi-column footer
    │   └── Footer.css
    │
    ├── data/
    │   └── posts.json      # 15 blog posts (the data source)
    │
    └── assets/             # Static assets directory
```

---

## 🛠️ Technologies Used

| Technology | Version | Purpose |
|---|---|---|
| **React** | 19.x | UI library — components, hooks, state |
| **Vite** | 8.x | Build tool & dev server |
| **JSX** | — | React component syntax |
| **CSS3** | — | All styling (Flexbox, Grid, Variables, Animations) |
| **Poppins** | Google Fonts | Primary typography |

> ❌ No Bootstrap, Tailwind, Material UI, Chakra, jQuery, or Redux.

---

## ⚛️ React Concepts Demonstrated

```jsx
// ✔ Functional Components
function PostCard({ post }) { ... }

// ✔ Props
<PostCard post={post} />

// ✔ useState()
const [searchQuery, setSearchQuery] = useState('');
const [activeCategory, setActiveCategory] = useState('All');

// ✔ useEffect()
useEffect(() => {
  window.addEventListener('scroll', handleScroll);
  return () => window.removeEventListener('scroll', handleScroll);
}, []);

// ✔ useMemo() — derived state
const filteredPosts = useMemo(() => postsData.filter(...), [searchQuery, activeCategory]);

// ✔ Array.map()
filteredPosts.map((post) => <PostCard key={post.id} post={post} />)

// ✔ Array.filter()
postsData.filter((post) => post.category === activeCategory)

// ✔ Conditional Rendering
{filteredPosts.length > 0 ? <Grid /> : <EmptyState />}

// ✔ JSON Import
import postsData from './data/posts.json';
```

---

## 🚀 Installation & Setup

### Prerequisites
- Node.js ≥ 18.x
- npm ≥ 9.x

### Steps

```bash
# 1. Clone the repository
git clone https://github.com/ayushgupta/react-blog-ui.git
cd react-blog-ui

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open your browser and visit: **http://localhost:5173**

---

## 📦 Available Scripts

```bash
npm run dev      # Start Vite dev server (hot reload)
npm run build    # Build for production
npm run preview  # Preview the production build locally
npm run lint     # Run oxlint code linter
```

---

## 📸 Screenshots

> _Screenshots will be added here after deployment._

| Section | Preview |
|---|---|
| Hero + Search | _(screenshot)_ |
| Blog Cards Grid | _(screenshot)_ |
| Mobile View | _(screenshot)_ |
| Empty State | _(screenshot)_ |

---

## 🗄️ Data Structure (`posts.json`)

Each post object follows this schema:

```json
{
  "id": 1,
  "title": "Understanding React Components",
  "description": "A beginner-friendly guide to reusable React components.",
  "category": "React",
  "author": "Ayush Gupta",
  "date": "July 2026",
  "image": "placeholder",
  "readTime": "5 min"
}
```

**Categories available:**
`React` · `JavaScript` · `CSS` · `HTML` · `Frontend` · `UI Design` · `Web Development`

---

## 🎨 Design System

| Token | Value |
|---|---|
| Primary Color | `#2563EB` |
| Secondary | `#1E293B` |
| Accent | `#38BDF8` |
| Background | `#F8FAFC` |
| Font Family | Poppins (Google Fonts) |
| Border Radius | `6px` / `12px` / `18px` / `9999px` |

---

## 🔮 Future Improvements

- [ ] Add full blog post detail page with React Router
- [ ] Dark mode toggle with CSS custom properties
- [ ] Sort posts by date, read time, or category
- [ ] Pagination or infinite scroll for large datasets
- [ ] Bookmark/favourite posts with localStorage
- [ ] Blog post creation form (admin panel)
- [ ] Animated page transitions
- [ ] Unit tests with Vitest + Testing Library

---

## 👤 Author

**Ayush Gupta**

- 🌐 GitHub: [@ayushgupta](https://github.com/ayushgupta)
- 💼 LinkedIn: [Ayush Gupta](https://linkedin.com/in/ayushgupta)
- 🐦 Twitter: [@ayushgupta](https://twitter.com/ayushgupta)

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

> Built with ❤️ using React 19 + Vite — College/Internship Assignment 2026
