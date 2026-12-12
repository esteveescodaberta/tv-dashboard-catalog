# TV Dashboard Catalog

A cinema-inspired movie and TV series catalog built with React and the TMDB API, designed for distraction-free browsing with dynamic full-bleed backdrops, real-time debounced search, and persistent favorites.

<p>
  <a><img src="https://img.shields.io/badge/React-18+-20232A?style=flat&logo=react&logoColor=61DAFB" alt="React" /></a>
  <a><img src="https://img.shields.io/badge/Vite-646CFF?style=flat&logo=vite&logoColor=white" alt="Vite" /></a>
  <a><img src="https://img.shields.io/badge/React_Router-CA4245?style=flat&logo=react-router&logoColor=white" alt="React Router" /></a>
  <a><img src="https://img.shields.io/badge/Netlify-00C7B7?style=flat&logo=netlify&logoColor=white" alt="Netlify" /></a>
</p>

🔗 **[Live Demo](https://tv-dashboard-catalog.netlify.app)**

<p align="center">
  <a href="https://tv-dashboard-catalog.netlify.app">
    <img src="./public/preview.png" alt="TV Dashboard Catalog Preview" width="80%" />
  </a>
</p>

## Engineering Highlights

- **Dynamic Full-Bleed UI:** Selecting any poster updates the hero metadata and smoothly transitions the full-screen background artwork with custom gradient overlays for readability.
- **Debounced Multi-Search:** Real-time search across movies and TV shows using a `400ms` debounce timer to minimize unnecessary API requests while typing.
- **Paginated Carousels:** Horizontal content rows supporting on-demand pagination (`Load More`) with duplicate-ID filtering.
- **Sticky Navigation & Filters:** Custom CSS layout combining a fixed icon sidebar with sticky genre filter bars (`position: sticky`).
- **Dynamic Detail Routing:** Parameterized routes (`/detail/:type/:id`) displaying ratings, overviews, local streaming providers, and similar titles.
- **Client-Side Persistence:** Custom favorites state synced with `localStorage` so saved titles persist across browser sessions.

## Project Structure

```text
src/
├── components/
│   ├── Hero.jsx            # Featured title metadata, rating & favorite toggle
│   ├── MovieCarousel.jsx   # Horizontal scrollable row with pagination
│   └── Sidebar.jsx         # Fixed navigation bar with active route states
├── pages/
│   ├── Home.jsx            # Trending catalog overview
│   ├── Search.jsx          # Debounced multi-search view
│   ├── Movies.jsx          # Movie catalog with sticky genre filters
│   ├── Series.jsx          # TV series catalog with sticky genre filters
│   ├── Favorites.jsx       # Saved items view backed by localStorage
│   └── Detail.jsx          # Full details & watch providers view
├── services/
│   └── tmdb.js             # Centralized TMDB API fetchers & data normalization
├── App.jsx                 # Routing & global backdrop/favorites state
└── App.css                 # Custom responsive layout & animations
```

## Run Locally

1. **Clone the repository**
   ```bash
   git clone [https://github.com/esteveescodaberta/tv-dashboard-catalog.git](https://github.com/esteveescodaberta/tv-dashboard-catalog.git)
   cd tv-dashboard-catalog
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**  
   Create a `.env` file in the root directory and add your [TMDB API key](https://www.themoviedb.org/settings/api):
   ```env
   VITE_TMDB_API_KEY=your_api_key_here
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```