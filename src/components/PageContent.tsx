import { Link, useLocation } from 'react-router-dom';
import { topNav } from '../data/navigation';
import './PageContent.css';

interface PageContentProps {
  title: string;
  description?: string;
  heroImage?: string;
  /** Extra class on the body wrapper, e.g. to widen section spacing. */
  bodyClassName?: string;
  children?: React.ReactNode;
}

function getBackLink(pathname: string): { to: string; label: string } | null {
  // Split into segments: /resources/fonts → ['', 'resources', 'fonts']
  const segments = pathname.split('/');
  if (segments.length <= 2) return null; // top-level or root

  const parentPath = segments.slice(0, -1).join('/') || '/';
  const parentSection = '/' + segments[1];

  const match = topNav.find((item) => item.path === parentSection);
  const label = match ? match.label : 'Home';

  return { to: parentPath, label };
}

export default function PageContent({
  title,
  description,
  heroImage,
  bodyClassName,
  children,
}: PageContentProps) {
  const location = useLocation();
  const backLink = getBackLink(location.pathname);

  return (
    <main className="page-content">
      <div className="page-content-inner">
        {backLink && (
          <Link to={backLink.to} className="page-back-link">
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M10 3L5 8L10 13" />
            </svg>
            {backLink.label}
          </Link>
        )}
        <header className="page-header">
          <h1 className="page-title">{title}</h1>
          {description && <p className="page-description">{description}</p>}
        </header>
        {heroImage && (
          <div className="page-hero">
            <img src={heroImage} alt="" className="page-hero-img" />
          </div>
        )}
        {children && (
          <div className={`page-body ${bodyClassName ?? ''}`}>{children}</div>
        )}
      </div>
    </main>
  );
}
