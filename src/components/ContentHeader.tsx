import { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { topNav } from '../data/navigation';
import logo from '../assets/L-Design-Logo.svg';
import './ContentHeader.css';

export default function ContentHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  // Close menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  // Close menu when resizing past breakpoint
  useEffect(() => {
    function handleResize() {
      if (window.innerWidth > 768) {
        setMenuOpen(false);
      }
    }
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <header className={`content-header ${menuOpen ? 'content-header--menu-open' : ''}`}>
      <NavLink to="/" className="content-header-logo" aria-label="Leland Design home">
        <img src={logo} alt="Leland Design" />
      </NavLink>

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

      <div className="content-header-actions">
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

        <button
          className={`content-header-hamburger ${menuOpen ? 'content-header-hamburger--open' : ''}`}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span className="content-header-hamburger-line" />
          <span className="content-header-hamburger-line" />
          <span className="content-header-hamburger-line" />
        </button>
      </div>

      {menuOpen && (
        <nav className="mobile-menu" aria-label="Mobile navigation">
          {topNav.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `mobile-menu-link ${isActive ? 'mobile-menu-link--active' : ''}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  );
}
