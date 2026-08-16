# 🚀 TaskFlow Pro — React Portfolio Project

TaskFlow Pro is a production-style task management application designed to demonstrate modern React architecture and practical frontend engineering skills.

## ✨ Features

- Dashboard with productivity KPIs
- Full task CRUD workflow
- Search with debounce
- Multi-dimensional filtering
- Task priorities and statuses
- Analytics dashboard
- Responsive design
- Light / dark theme
- LocalStorage persistence
- React Router
- Context + `useReducer` state architecture
- Custom hooks
- Reusable components
- Automated component test
- Accessible interactive controls
- Clean separation between pages, components, hooks, data and state

## 🧱 Architecture

```text
src/
├── components/
│   ├── layout/
│   ├── tasks/
│   └── ui/
├── context/
├── data/
├── hooks/
├── pages/
├── test/
├── App.jsx
├── main.jsx
└── styles.css
```

## 🧠 React Skills Demonstrated

### Core React
- Functional components
- Props
- `useState`
- `useEffect`
- `useMemo`
- `useReducer`
- `useContext`
- Custom hooks
- Controlled forms

### Frontend Engineering
- Component composition
- Separation of concerns
- Client-side routing
- Persistent browser state
- Debounced search
- Responsive CSS
- Accessibility basics
- Error-safe state boundaries

### Testing
Vitest + React Testing Library are configured.

```bash
npm test
```

## 🛠️ Installation

```bash
git clone https://github.com/YOUR_USERNAME/react-task-manager-pro.git
cd react-task-manager-pro
npm install
npm run dev
```

Production build:

```bash
npm run build
npm run preview
```

## 📸 Suggested GitHub Presentation

Add screenshots/GIFs to the repository after running the application:

```text
docs/
├── dashboard.png
├── tasks.png
├── analytics.png
└── dark-mode.png
```

## 🗺️ Roadmap

- [x] React architecture
- [x] CRUD task management
- [x] Filtering and search
- [x] Analytics
- [x] Dark mode
- [x] Local persistence
- [x] Testing foundation
- [ ] TypeScript migration
- [ ] Firebase/Supabase backend
- [ ] Authentication
- [ ] Drag & drop
- [ ] React Query / TanStack Query
- [ ] CI/CD with GitHub Actions
- [ ] End-to-end tests with Playwright

## 💼 Portfolio Value

This repository is intentionally structured to demonstrate more than basic React syntax. It shows architecture, state management, reusable components, routing, persistence, testing and a scalable project structure.

## 📄 License

MIT
