import { NavLink, useLocation } from 'react-router-dom';
import type { NavItem } from '../data/navigation';
import { sidebarNav } from '../data/navigation';
import { useActiveSectionContext } from '../hooks/useActiveSectionContext';
import logo from '../assets/L-Design-Logo.svg';
import './Sidebar.css';

function SidebarItem({ item, depth = 0 }: { item: NavItem; depth?: number }) {
  const location = useLocation();
  const { activeSection } = useActiveSectionContext();

  const hasAnchor = !!item.anchor;
  const hasChildren = item.children && item.children.length > 0;
  const hasAnchorChildren = hasChildren && item.children!.some((c) => c.anchor);

  const isActive = hasAnchor
    ? activeSection === item.anchor
    : location.pathname === item.path;

  const isParentActive = hasAnchorChildren
    ? location.pathname === item.path
    : item.children?.some(
        (child) =>
          location.pathname === child.path ||
          child.children?.some((grandchild) => location.pathname === grandchild.path)
      ) ?? false;

  const isExpanded = isActive || isParentActive;

  function handleAnchorClick(e: React.MouseEvent, anchor: string) {
    e.preventDefault();
    const el = document.getElementById(anchor);
    el?.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <li className="sidebar-item">
      {hasAnchor ? (
        <a
          href={`#${item.anchor}`}
          onClick={(e) => handleAnchorClick(e, item.anchor!)}
          className={`sidebar-link sidebar-link--depth-${depth} ${
            isActive ? 'sidebar-link--active' : ''
          }`}
        >
          {item.label}
        </a>
      ) : (
        <NavLink
          to={item.path}
          className={`sidebar-link sidebar-link--depth-${depth} ${
            isActive ? 'sidebar-link--active' : ''
          } ${isParentActive ? 'sidebar-link--parent-active' : ''} ${
            hasChildren && !hasAnchorChildren && depth === 0 ? 'sidebar-link--category' : ''
          }`}
        >
          {item.label}
        </NavLink>
      )}
      {hasChildren && isExpanded && (
        <ul className="sidebar-children">
          {item.children!.map((child) => (
            <SidebarItem key={child.anchor ?? child.path} item={child} depth={depth + 1} />
          ))}
        </ul>
      )}
    </li>
  );
}

export default function Sidebar() {
  const location = useLocation();

  // Find which top-level section we're in
  const sectionKey = Object.keys(sidebarNav).find((key) =>
    location.pathname.startsWith(key)
  );
  const sectionItems = sectionKey ? sidebarNav[sectionKey] : [];

  return (
    <aside className="sidebar" aria-label="Site navigation">
      <NavLink to="/" className="sidebar-logo" aria-label="Leland Design home">
        <img src={logo} alt="Leland Design" />
      </NavLink>

      {sectionItems.length > 0 && (
        <nav className="sidebar-nav">
          <ul className="sidebar-list">
            {sectionItems.map((item) => (
              <SidebarItem key={item.path} item={item} />
            ))}
          </ul>
        </nav>
      )}
    </aside>
  );
}
