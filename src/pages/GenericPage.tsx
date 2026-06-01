import { useLocation } from 'react-router-dom';
import PageContent from '../components/PageContent';

/**
 * A generic placeholder page that derives its title from the current URL path.
 * This will be replaced with real content pages over time.
 */
export default function GenericPage() {
  const location = useLocation();

  // Build a human-readable title from the last path segment
  const segments = location.pathname.split('/').filter(Boolean);
  const lastSegment = segments[segments.length - 1] || 'Page';
  const title = lastSegment
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');

  return (
    <PageContent
      title={title}
      description="This page is under construction. Content will be added here soon."
    >
      <div className="placeholder-block" />
      <div className="placeholder-block" />
    </PageContent>
  );
}
