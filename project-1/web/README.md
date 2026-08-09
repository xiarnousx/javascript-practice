# React + Vite

This is a toy project, that show how I would structure a forntend react app.

## Folder Structure:

```
src/
├── app/                      # App-wide setup: providers, store, routing
│   ├── App.jsx                # Root component, waits on auth (getMe) then renders the router
│   ├── AppProviders.jsx       # Wraps App with the Redux Provider
│   ├── api.js                 # Base RTK Query API slice (injected into by features)
│   ├── router.jsx             # Top-level route tree, combines feature routes
│   ├── store.js                # Redux store configuration
│   └── routes/
│       ├── ProtectedRoute.jsx  # Redirects to /login when not authenticated
│       └── PublicRoute.jsx     # Redirects away from public pages when already authenticated
│
├── components/                # Shared, feature-agnostic UI
│   ├── layout/
│   │   └── AppLayout.jsx       # App shell: navbar + outlet for routed pages
│   └── ui/
│       └── FullPageSpinner.jsx # Full-page loading indicator
│
├── features/                  # Feature-sliced modules (state + api + pages + routes)
│   ├── auth/
│   │   ├── api/authApi.js      # Login/logout/getMe endpoints (RTK Query)
│   │   ├── authSlice.js        # Auth state, populated via authApi extraReducers
│   │   ├── selectors.js        # Auth-related selectors
│   │   ├── routes.jsx          # Public routes exposed by this feature
│   │   └── pages/LoginPage.jsx
│   └── landing/
│       ├── routes.jsx          # Public routes exposed by this feature
│       └── pages/HelloWorldPage.jsx
│
├── lib/                       # Framework-agnostic utilities
│   ├── httpClient.js           # Configured axios instance
│   └── axiosBaseQuery.js       # Adapts axios to RTK Query's baseQuery interface
│
└── main.jsx                   # Entry point, mounts AppProviders into the DOM
```

Each feature under `features/` owns its own state, API endpoints, pages, and routes, which are then composed together in `app/router.jsx`.

