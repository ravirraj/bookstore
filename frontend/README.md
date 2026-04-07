# BookStore Frontend - Phase 1

MERN Book Store frontend setup with React, Vite, Tailwind CSS, React Router, Axios, and Redux Toolkit.

## Quick Start

### 1. Install Dependencies

All dependencies were already installed during project creation:

**Core Dependencies:**

```bash
npm install react-router-dom axios @reduxjs/toolkit react-redux
```

**Dev Dependencies (Tailwind CSS):**

```bash
npm install -D tailwindcss postcss autoprefixer
```

### 2. Start Development Server

```bash
cd /home/yami/Code/Projects/bookstore/frontend
npm run dev
```

The frontend will be available at: **http://localhost:5173**

### 3. Build for Production

```bash
npm run build
```

## Frontend Structure

```
frontend/
├── src/
│   ├── api/
│   │   └── axios.js          # Axios instance with interceptors
│   ├── app/
│   │   └── store.js          # Redux store configuration
│   ├── components/
│   │   ├── Navbar.jsx        # Navigation bar
│   │   └── Layout.jsx        # Layout wrapper with Outlet
│   ├── pages/
│   │   ├── Home.jsx          # Home page
│   │   ├── Login.jsx         # Login page
│   │   ├── Register.jsx      # Register page
│   │   ├── Books.jsx         # Books catalog page
│   │   └── Cart.jsx          # Shopping cart page
│   ├── App.jsx               # Main App component with routes
│   ├── main.jsx              # Entry point with Redux Provider
│   └── index.css             # Tailwind CSS directives
├── index.html
├── package.json
├── tailwind.config.js        # Tailwind configuration
├── postcss.config.js         # PostCSS configuration
├── vite.config.js            # Vite configuration
├── .env                      # Environment variables
└── .gitignore
```

## Pages & Routes

| Route       | Component    | Description                       |
| ----------- | ------------ | --------------------------------- |
| `/`         | Home.jsx     | Home page with featured section   |
| `/login`    | Login.jsx    | User login form                   |
| `/register` | Register.jsx | User registration form            |
| `/books`    | Books.jsx    | Books catalog with mock data      |
| `/cart`     | Cart.jsx     | Shopping cart (empty for Phase 1) |

## Components

### Navbar

- Responsive navigation bar
- Links to all pages
- Mobile menu toggle
- Logo with emoji

### Layout

- Wrapper component for all pages
- Renders Navbar
- Renders page content via Outlet
- Footer with copyright

## API Integration

### Axios Configuration (`src/api/axios.js`)

- Base URL: `http://localhost:5000/api`
- Credentials enabled (cookies)
- Request/Response interceptors ready for auth tokens

### Redux Store (`src/app/store.js`)

- Redux Toolkit configured
- Ready for slices (Phase 2)

### Frontend Env (`src/.env`)

```
VITE_API_URL=http://localhost:5000/api
```

## UI Components with Tailwind

Custom classes in `src/index.css`:

- `.btn-primary` - Blue button
- `.btn-secondary` - Gray button
- `.card` - Card with hover shadow

## Testing Pages

### 1. Home Page

```
http://localhost:5173/
```

### 2. Books Catalog

```
http://localhost:5173/books
```

(Shows 3 placeholder books)

### 3. Login Page

```
http://localhost:5173/login
```

### 4. Register Page

```
http://localhost:5173/register
```

### 5. Cart Page

```
http://localhost:5173/cart
```

## Features Implemented

✅ React 18 with Vite
✅ Tailwind CSS configured
✅ React Router DOM with nested routes
✅ Responsive Navbar with mobile menu
✅ 5 Pages (Home, Login, Register, Books, Cart)
✅ Axios instance with interceptors
✅ Redux Toolkit store setup
✅ Redux Provider wrapper
✅ Placeholder UI and content
✅ Clean folder structure

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Troubleshooting

**Port 5173 already in use**

```bash
npm run dev -- --port 3000
```

**Tailwind styles not loading**

- Clear cache: `npm run build`
- Restart dev server

**CORS errors**

- Ensure backend is running on `http://localhost:5000`
- Check CORS configuration in backend

## Next Steps (Phase 2)

- Add Redux slices for auth, books, cart
- Connect login/register to backend API
- Add book listing from backend
- Implement shopping cart functionality
- Add user authentication with JWT
