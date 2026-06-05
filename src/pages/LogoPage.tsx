import PageContent from '../components/PageContent';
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

export default function LogoPage() {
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
      <section className="logo-section">
        <h2 className="logo-section-title">Full logo</h2>
        <p className="logo-section-description">
          The primary logo includes the Leland wordmark. Use this version whenever space allows.
        </p>
        <div className="logo-grid logo-grid--wide">
          {fullLogos.map((asset) => (
            <LogoCard key={asset.label} asset={asset} />
          ))}
        </div>
      </section>

      <section className="logo-section">
        <h2 className="logo-section-title">Icon</h2>
        <p className="logo-section-description">
          The standalone icon for compact spaces such as favicons, app icons, and social avatars.
        </p>
        <div className="logo-grid">
          {icons.map((asset) => (
            <LogoCard key={asset.label} asset={asset} />
          ))}
        </div>
      </section>

      <section className="logo-section">
        <h2 className="logo-section-title">Usage guidelines</h2>
        <div className="logo-guidelines">
          <div className="logo-guideline">
            <h3 className="logo-guideline-title">Clear space</h3>
            <p className="logo-guideline-text">
              Maintain a minimum clear space around the logo equal to the height of the "L" icon on all sides.
            </p>
          </div>
          <div className="logo-guideline">
            <h3 className="logo-guideline-title">Minimum size</h3>
            <p className="logo-guideline-text">
              The full logo should not be displayed smaller than 80px wide. The icon should not be smaller than 24px.
            </p>
          </div>
          <div className="logo-guideline">
            <h3 className="logo-guideline-title">Don'ts</h3>
            <p className="logo-guideline-text">
              Do not stretch, rotate, recolor, or add effects to the logo. Always use the provided assets.
            </p>
          </div>
        </div>
      </section>
    </PageContent>
  );
}
