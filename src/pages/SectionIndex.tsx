import { Link, useLocation } from 'react-router-dom';
import { sidebarNav, topNav } from '../data/navigation';
import type { NavItem } from '../data/navigation';
import './SectionIndex.css';

/** Collect all leaf-level pages from the nav tree.
 *  Items whose children are anchor-only (same-page sections) are treated as leaves. */
function getLeafItems(items: NavItem[]): NavItem[] {
  const leaves: NavItem[] = [];
  for (const item of items) {
    const hasRouteChildren =
      item.children &&
      item.children.length > 0 &&
      item.children.some((child) => !child.anchor);
    if (hasRouteChildren) {
      leaves.push(...getLeafItems(item.children!));
    } else {
      leaves.push(item);
    }
  }
  return leaves;
}

export default function SectionIndex() {
  const location = useLocation();

  const sectionKey = Object.keys(sidebarNav).find((key) =>
    location.pathname.startsWith(key)
  );

  const sectionLabel =
    topNav.find((item) => item.path === sectionKey)?.label ?? '';
  const items = sectionKey ? sidebarNav[sectionKey] : [];
  const leafItems = getLeafItems(items);

  return (
    <main className="section-index">
      <div className="section-index-inner">
        <h1 className="section-index-title">{sectionLabel}</h1>
        <div className="section-index-grid">
          {leafItems.map((item) => (
            <Link key={item.path} to={item.path} className="section-index-card">
              <div className="section-index-card-thumbnail">
                {item.thumbnail && (
                  <img src={item.thumbnail} alt={item.label} className="section-index-card-thumbnail-img" />
                )}
              </div>
              <span className="section-index-card-label">{item.label}</span>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
