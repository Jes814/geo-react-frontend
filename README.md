---
# React Frontend – IP Geolocation Tracker

This is a React + Vite + Tailwind app that consumes the Node backend to:
  - Log in a user
  - Redirect to Home if authenticated / Login if not
  - Display logged-in user's IP geolocation
  - Search IP addresses and show geolocation result
  - Maintain a searchable, clickable history
  - Show a map with a pin based on latitude/longitude
---

## Features

### Authentication & Routing

- **Login Screen**

  - Simple login form (email + password).
  - Validates credentials via `POST /api/auth/login`.
  - On success: token is saved to `localStorage`, user is redirected to `/home`.
  - On fail: stays on login and shows error.

- **App Routing**
  - Uses `react-router-dom`.
  - `GuestRoute`: redirects logged-in users away from `/` to `/home`.
  - `ProtectedRoute`: redirects unauthenticated users from `/home` back to `/`.
  - On app open, user is sent to:
    - **Login** if no token
    - **Home** if token exists

### Home Screen

- Displays **logged user's IP geolocation** from `/api/me`.
- Allows entering a new IP:
  - Frontend IP regex validation.
  - Calls `POST /api/search` on success.
  - Shows geolocation result in a dedicated card.
- **Reset** button to restore geolocation to the logged-in user's IP.
- **History list**:
  - Shows all previous searches (IP + date + location info).
  - Clicking **View** reuses stored geo data to display it again.
  - Checkboxes to select multiple history rows.
  - "Delete Selected" calls `POST /api/history/delete` to remove them.

### Map Integration

- Uses **Leaflet + react-leaflet** with **OpenStreetMap** tiles.
- Map centers on current geolocation’s latitude/longitude.
- When:
  - Searching a new IP, or
  - Clicking View in history  
    → the map re-centers and moves the marker.

---

## Tech Stack

- React + Vite + TypeScript
- Tailwind CSS (v4 style using `@import "tailwindcss";`)
- Axios (with a reusable instance in `lib/api.ts`)
- React Router DOM
- React Leaflet + Leaflet
- Custom hooks (`useIpTracker`) + modular components

---

## Environment

The frontend expects the backend at:

```text
http://localhost:4000/api
```
