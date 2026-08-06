# Social Media App

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite)](https://vite.dev/)
[![Bootstrap](https://img.shields.io/badge/Bootstrap-5-7952B3?logo=bootstrap)](https://getbootstrap.com/)

A polished React + Vite social feed app that lets users browse posts, create new content, and manage their feed through a simple sidebar-based interface.

## ✨ Features

- Browse a clean, social-media-style post feed
- Create new posts with a user ID, title, caption, and hashtags
- Delete posts from the feed
- Enjoy a responsive layout with header, sidebar, main content, and footer
- Manage app state with React Context and a reducer

## 🛠️ Tech Stack

- React 19
- Vite
- Bootstrap 5
- React Icons
- ESLint

## ▶️ Getting Started

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open your browser at:
   ```text
   http://localhost:5173
   ```

## 📜 Available Scripts

- `npm run dev` — start the Vite development server
- `npm run build` — build the app for production
- `npm run preview` — preview the production build locally
- `npm run lint` — run ESLint on the project

## 📁 Project Structure

```text
src/
  App.jsx                  # Main app shell
  assets/
    components/            # Header, sidebar, post list, post card, footer, create post
    store/                 # Post context and reducer-based state
```

## 🧠 How It Works

- The main app layout is rendered from App.jsx
- The sidebar switches between the home feed and the post creation form
- The post store provides shared state for adding and deleting posts
- New posts are created in memory and appear immediately in the feed

## ℹ️ Notes

This project currently uses an in-memory post store, so posts are not persisted to a backend or database.
