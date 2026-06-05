import { NavLink, Link, useLocation } from 'react-router-dom';
import type { MouseEvent } from 'react';
import type { NavItem } from '../data/navigation';
import { sidebarNav } from '../data/navigation';
import { useActiveSection } from './ActiveSectionContext';
import logo from '../assets/L-Design-Logo.svg';
import './Sidebar.css';

const slugOf = (path: string) => path.split('/').filter(Boolean).pop() ?? '';

/**
 * A nested nav item that points at an in-page section. Clicking it smooth-scrolls
 * to the section when we're already on the page; otherwise it follows the link
 * and the page scrolls itself from the URL hash.
 */
function AnchorItem({
  item,
  depth,
  pagePath,
}: {
  item: NavItem;
  depth: number;
  pagePath: string;
}) {
  const { activeId, setActiveId } = useActiveSection();
  const slug = slugOf(item.path);
  const isActive = activeId === slug;

  const handleClick = (e: MouseEvent) => {
    const el = document.getElementById(slug);
    if (el) {
      e.preventDefault();
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.history.replaceState(null, '', `#${slug}`);
      setActiveId(slug);
    }
  };

  return (
    <li className="sidebar-item">
      <Link
        to={`${pagePath}#${slug}`}
        onClick={handleClick}
        className={`sidebar-link sidebar-link--depth-${depth} ${
          isActive ? 'sidebar-link--section-active' : ''
        }`}
      >
        {item.label}
      </Link>
      {item.children && item.children.length > 0 ? (
        <ul className="sidebar-children">
          {item.children.map((child) => (
            <AnchorItem key={child.path} item={child} depth={depth + 1} pagePath={pagePath} />
          ))}
        </ul>
      ) : null}
    </li>
  );
}

/** A top-level item in the section sidebar (a page, possibly with section anchors). */
function SidebarItem({ item }: { item: NavItem }) {
  const location = useLocation();
  const hasChildren = !!item.children && item.children.length > 0;
  const isOnPage =
    location.pathname === item.path || location.pathname.startsWith(`${item.path}/`);

  if (!hasChildren) {
    return (
      <li className="sidebar-item">
        <NavLink
          to={item.path}
          className={({ isActive }) =>
            `sidebar-link sidebar-link--depth-0 ${isActive ? 'sidebar-link--active' : ''}`
          }
        >
          {item.label}
        </NavLink>
      </li>
    );
  }

  return (
    <li className="sidebar-item">
      <NavLink
        to={item.path}
        className={`sidebar-link sidebar-link--depth-0 sidebar-link--category ${
          isOnPage ? 'sidebar-link--category-active' : ''
        }`}
      >
        {item.label}
      </NavLink>
      {isOnPage ? (
        <ul className="sidebar-children">
          {item.children!.map((child) => (
            <AnchorItem key={child.path} item={child} depth={1} pagePath={item.path} />
          ))}
        </ul>
      ) : null}
    </li>
  );
}

export default function Sidebar() {
  const location = useLocation();

  const sectionKey = Object.keys(sidebarNav).find((key) =>
    location.pathname.startsWith(key),
  );
  const sectionItems = sectionKey ? sidebarNav[sectionKey] : [];

  return (
    <aside className="sidebar" aria-label="Site navigation">
      <NavLink to="/" className="sidebar-logo" aria-label="Leland Design home">
        <img src={logo} alt="Leland Design" />
      </NavLink>

      {sectionItems.length > 0 ? (
        <nav className="sidebar-nav">
          <ul className="sidebar-list">
            {sectionItems.map((item) => (
              <SidebarItem key={item.path} item={item} />
            ))}
          </ul>
        </nav>
      ) : null}
    </aside>
  );
}
