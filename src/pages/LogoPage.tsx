import { useEffect, useMemo } from 'react';
import PageContent from '../components/PageContent';
import { useScrollSpy } from '../hooks/useScrollSpy';
import { useActiveSectionContext } from '../hooks/useActiveSectionContext';
import './LogoPage.css';

import logoFullDarkSvg from '../assets/Logos/full logo/svg/Logo-Full-Dark.svg';
import logoFullLightSvg from '../assets/Logos/full logo/svg/Logo-Full-Light.svg';
import logoFullDarkPng from '../assets/Logos/full logo/png/Logo-Full-Dark.png';
import logoFullLightPng from '../assets/Logos/full logo/png/Logo-Full-Light.png';
import iconDarkSvg from '../assets/Logos/icon/svg/Icon-Dark.svg';
import iconLightSvg from '../assets/Logos/icon/svg/Icon-Light.svg';
import iconDarkPng from '../assets/Logos/icon/png/Icon-Dark.png';
import iconLightPng from '../assets/Logos/icon/png/Icon-Light.png';
import logoHero from '../assets/hero-images/Logo-Hero.png';

interface LogoAsset {
  label: string;
  preview: string;
  downloads: { label: string; href: string }[];
  dark?: boolean;
}

function DownloadIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M8 1.5v9m0 0L4.5 7m3.5 3.5L11.5 7M2.5 13h11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function LogoCard({ asset }: { asset: LogoAsset }) {
  return (
    <div className="logo-card">
      <div className={`logo-card-preview ${asset.dark ? 'logo-card-preview--dark' : ''}`}>
        <img src={asset.preview} alt={asset.label} />
      </div>
      <div className="logo-card-info">
        <span className="logo-card-label">{asset.label}</span>
        <div className="logo-card-downloads">
          {asset.downloads.map((dl) => (
            <a key={dl.label} href={dl.href} download className="logo-download-link">
              <DownloadIcon />
              {dl.label}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

const SECTION_IDS = ['full-logo', 'icon', 'usage-guidelines'];

export default function LogoPage() {
  const sectionIds = useMemo(() => SECTION_IDS, []);
  const activeId = useScrollSpy(sectionIds);
  const { setActiveSection } = useActiveSectionContext();

  useEffect(() => {
    setActiveSection(activeId);
    return () => setActiveSection(null);
  }, [activeId, setActiveSection]);

  const fullLogos: LogoAsset[] = [
    {
      label: 'Dark',
      preview: logoFullDarkSvg,
      downloads: [
        { label: 'SVG', href: logoFullDarkSvg },
        { label: 'PNG', href: logoFullDarkPng },
      ],
    },
    {
      label: 'Light',
      preview: logoFullLightSvg,
      dark: true,
      downloads: [
        { label: 'SVG', href: logoFullLightSvg },
        { label: 'PNG', href: logoFullLightPng },
      ],
    },
  ];

  const icons: LogoAsset[] = [
    {
      label: 'Dark',
      preview: iconDarkSvg,
      downloads: [
        { label: 'SVG', href: iconDarkSvg },
        { label: 'PNG', href: iconDarkPng },
      ],
    },
    {
      label: 'Light',
      preview: iconLightSvg,
      dark: true,
      downloads: [
        { label: 'SVG', href: iconLightSvg },
        { label: 'PNG', href: iconLightPng },
      ],
    },
  ];

  return (
    <PageContent
      title="Logo"
      description="Download the Leland logo in various formats and color variants. Use SVG for digital and print applications, and PNG when a raster format is required."
      heroImage={logoHero}
    >
      <section id="full-logo" className="logo-section logo-section--compact">
        <div className="logo-section-header">
          <h2 className="logo-section-title">Full logo</h2>
          <p className="logo-section-description">
            The primary logo includes the Leland wordmark. Use this version whenever space allows.
          </p>
        </div>
        <div className="logo-grid logo-grid--wide">
          {fullLogos.map((asset) => (
            <LogoCard key={asset.label} asset={asset} />
          ))}
        </div>
      </section>

      <section id="icon" className="logo-section logo-section--compact">
        <div className="logo-section-header">
          <h2 className="logo-section-title">Icon</h2>
          <p className="logo-section-description">
            The standalone icon for compact spaces such as favicons, app icons, and social avatars.
          </p>
        </div>
        <div className="logo-grid">
          {icons.map((asset) => (
            <LogoCard key={asset.label} asset={asset} />
          ))}
        </div>
      </section>

      <section id="usage-guidelines" className="logo-section">
        <div className="logo-section-header">
          <h2 className="logo-section-title">Usage guidelines</h2>
          <p className="logo-section-description">
            Follow these rules to keep the Leland logo consistent and recognizable across every touchpoint.
          </p>
        </div>
        <div className="logo-subsection">
          <div className="logo-subsection-header">
            <h3 className="logo-subsection-title">Clear space</h3>
            <p className="logo-subsection-description">
              Maintain a minimum clear space around the logo equal to the height of the "L" icon on all sides.
            </p>
          </div>
          <div className="logo-guideline-placeholder" />
        </div>

        <div className="logo-subsection">
          <div className="logo-subsection-header">
            <h3 className="logo-subsection-title">Minimum size</h3>
            <p className="logo-subsection-description">
              The full logo should not be displayed smaller than 80px wide. The icon should not be smaller than 24px.
            </p>
          </div>
          <div className="logo-guideline-placeholder" />
        </div>

        <div className="logo-subsection">
          <div className="logo-subsection-header">
            <h3 className="logo-subsection-title">Don'ts</h3>
            <p className="logo-subsection-description">
              Do not stretch, rotate, recolor, or add effects to the logo. Always use the provided assets.
            </p>
          </div>
          <div className="logo-guideline-placeholder" />
        </div>

        <div className="logo-subsection">
          <div className="logo-subsection-header">
            <h3 className="logo-subsection-title">Background contrast</h3>
            <p className="logo-subsection-description">
              Always ensure sufficient contrast between the logo and its background. Use the dark logo on light backgrounds and the light logo on dark backgrounds.
            </p>
          </div>
          <div className="logo-guideline-placeholder" />
        </div>

        <div className="logo-subsection">
          <div className="logo-subsection-header">
            <h3 className="logo-subsection-title">Co-branding</h3>
            <p className="logo-subsection-description">
              When the Leland logo appears alongside partner logos, maintain equal visual weight. Separate logos with a vertical divider and equal spacing.
            </p>
          </div>
          <div className="logo-guideline-placeholder" />
        </div>

        <div className="logo-subsection">
          <div className="logo-subsection-header">
            <h3 className="logo-subsection-title">Placement on imagery</h3>
            <p className="logo-subsection-description">
              When placing the logo over photography or illustrations, ensure readability by positioning it on areas of low detail and consistent tone. Use a semi-transparent overlay if needed.
            </p>
          </div>
          <div className="logo-guideline-placeholder" />
        </div>

        <div className="logo-subsection">
          <div className="logo-subsection-header">
            <h3 className="logo-subsection-title">Alignment</h3>
            <p className="logo-subsection-description">
              Align the logo to the layout grid. In headers, left-align the logo to the content margin. In centered layouts, optically center the logo.
            </p>
          </div>
          <div className="logo-guideline-placeholder" />
        </div>

        <div className="logo-subsection">
          <div className="logo-subsection-header">
            <h3 className="logo-subsection-title">Lockup variations</h3>
            <p className="logo-subsection-description">
              The horizontal lockup is preferred. Use the stacked lockup only in square or narrow placements where the horizontal version won't fit.
            </p>
          </div>
          <div className="logo-guideline-placeholder" />
        </div>

        <div className="logo-subsection">
          <div className="logo-subsection-header">
            <h3 className="logo-subsection-title">File format guidance</h3>
            <p className="logo-subsection-description">
              Use SVG for web, digital products, and print. Use PNG only when a raster format is required by the platform or medium.
            </p>
          </div>
          <div className="logo-guideline-placeholder" />
        </div>
      </section>
    </PageContent>
  );
}
