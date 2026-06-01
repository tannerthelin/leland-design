import { NavLink } from 'react-router-dom';
import { topNav } from '../data/navigation';
import './ContentHeader.css';

export default function ContentHeader() {
  return (
    <header className="content-header">
      <nav className="content-header-nav" aria-label="Main navigation">
        {topNav.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `content-header-link ${isActive ? 'content-header-link--active' : ''}`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
      <button className="content-header-search" aria-label="Search">
        <svg
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="9" cy="9" r="6" />
          <path d="M13.5 13.5L17 17" />
        </svg>
      </button>
    </header>
  );
}
