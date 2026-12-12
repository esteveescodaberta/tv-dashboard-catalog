import { NavLink } from 'react-router-dom';
import { Home, Search, Clapperboard, Tv, Heart,} from 'lucide-react';

const NAV_ITEMS = [
  { path: '/', icon: Home, label: 'Home' },
  { path: '/search', icon: Search, label: 'Search' },
  { path: '/movies', icon: Clapperboard, label: 'Movies' },
  { path: '/series', icon: Tv, label: 'Series' },
  { path: '/favorites', icon: Heart, label: 'Favorites' },
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      {NAV_ITEMS.map(({ path, icon: Icon, label }) => (
        <NavLink
          key={path}
          to={path}
          className={({ isActive }) => `nav-btn ${isActive ? 'active' : ''}`}
          aria-label={label}
        >
          <Icon size={28} strokeWidth={1.6} />
        </NavLink>
      ))}
    </aside>
  );
}