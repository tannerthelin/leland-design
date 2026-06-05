import './PageContent.css';

interface PageContentProps {
  title: string;
  description?: string;
  heroImage?: string;
  children?: React.ReactNode;
}

export default function PageContent({ title, description, heroImage, children }: PageContentProps) {
  return (
    <main className="page-content">
      <div className="page-content-inner">
        <header className="page-header">
          <h1 className="page-title">{title}</h1>
          {description && <p className="page-description">{description}</p>}
        </header>
        {heroImage && (
          <div className="page-hero">
            <img src={heroImage} alt="" className="page-hero-img" />
          </div>
        )}
        {children && <div className="page-body">{children}</div>}
      </div>
    </main>
  );
}
