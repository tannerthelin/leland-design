import { useEffect, useMemo } from 'react';
import PageContent from '../components/PageContent';
import { useScrollSpy } from '../hooks/useScrollSpy';
import { useActiveSectionContext } from '../hooks/useActiveSectionContext';
import './FontsPage.css';

import seasonMixMedium from '../assets/fonts/SeasonMix-TRIAL-Medium.otf';
import macanRegular from '../assets/fonts/Macan/Macan-Trial-Regular.otf';
import macanBook from '../assets/fonts/Macan/Macan-Trial-Book.otf';
import macanMedium from '../assets/fonts/Macan/Macan-Trial-Medium.otf';
import macanSemibold from '../assets/fonts/Macan/Macan-Trial-Semibold.otf';
import fontsHero from '../assets/hero-images/fonts-hero.png';

function DownloadIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M8 1.5v9m0 0L4.5 7m3.5 3.5L11.5 7M2.5 13h11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

interface FontWeight {
  label: string;
  href: string;
  sampleStyle?: React.CSSProperties;
}

const SECTION_IDS = ['typefaces', 'usage-guidelines', 'type-scale'];

const SAMPLE_TEXT = 'The quick brown fox jumps over the lazy dog';

export default function FontsPage() {
  const sectionIds = useMemo(() => SECTION_IDS, []);
  const activeId = useScrollSpy(sectionIds);
  const { setActiveSection } = useActiveSectionContext();

  useEffect(() => {
    setActiveSection(activeId);
    return () => setActiveSection(null);
  }, [activeId, setActiveSection]);

  const seasonMixWeights: FontWeight[] = [
    { label: 'Medium', href: seasonMixMedium, sampleStyle: { fontWeight: 500 } },
  ];

  const macanWeights: FontWeight[] = [
    { label: 'Regular', href: macanRegular, sampleStyle: { fontWeight: 400 } },
    { label: 'Book', href: macanBook, sampleStyle: { fontWeight: 450 } },
    { label: 'Medium', href: macanMedium, sampleStyle: { fontWeight: 500 } },
    { label: 'Semibold', href: macanSemibold, sampleStyle: { fontWeight: 600 } },
  ];

  return (
    <PageContent
      title="Fonts"
      description="Download and reference the Leland brand typefaces. Use SeasonMix for headings and Macan for body text to maintain a consistent typographic voice."
      heroImage={fontsHero}
    >
      {/* Typefaces */}
      <section id="typefaces" className="fonts-section">
        <div className="fonts-section-header">
          <h2 className="fonts-section-title">Typefaces</h2>
          <p className="fonts-section-description">
            Leland uses two complementary typefaces — a serif for headings and a sans-serif for body text — to balance warmth and clarity.
          </p>
        </div>

        {/* SeasonMix */}
        <div className="fonts-subsection">
          <div className="fonts-subsection-header">
            <h3 className="fonts-subsection-title">SeasonMix</h3>
            <p className="fonts-subsection-description">
              A contemporary serif used for headlines, display text, and page titles. It carries the brand's editorial character.
            </p>
          </div>
          <div className="fonts-specimen">
            <span className="fonts-specimen-text fonts-specimen-text--heading">
              Aa Bb Cc Dd Ee
            </span>
          </div>
          <div className="fonts-download-list">
            {seasonMixWeights.map((w) => (
              <div key={w.label} className="fonts-download-row">
                <span className="fonts-download-weight">{w.label}</span>
                <span
                  className="fonts-download-sample fonts-download-sample--heading"
                  style={w.sampleStyle}
                >
                  {SAMPLE_TEXT}
                </span>
                <a href={w.href} download className="fonts-download-link">
                  <DownloadIcon />
                  OTF
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* Macan */}
        <div className="fonts-subsection">
          <div className="fonts-subsection-header">
            <h3 className="fonts-subsection-title">Macan</h3>
            <p className="fonts-subsection-description">
              A clean sans-serif used for body copy, UI labels, and supporting text. Available in four weights for flexible hierarchy.
            </p>
          </div>
          <div className="fonts-specimen">
            <span className="fonts-specimen-text fonts-specimen-text--body">
              Aa Bb Cc Dd Ee
            </span>
          </div>
          <div className="fonts-download-list">
            {macanWeights.map((w) => (
              <div key={w.label} className="fonts-download-row">
                <span className="fonts-download-weight">{w.label}</span>
                <span
                  className="fonts-download-sample fonts-download-sample--body"
                  style={w.sampleStyle}
                >
                  {SAMPLE_TEXT}
                </span>
                <a href={w.href} download className="fonts-download-link">
                  <DownloadIcon />
                  OTF
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Usage guidelines */}
      <section id="usage-guidelines" className="fonts-section">
        <div className="fonts-section-header">
          <h2 className="fonts-section-title">Usage guidelines</h2>
          <p className="fonts-section-description">
            Follow these rules to keep typography consistent and legible across every surface.
          </p>
        </div>

        <div className="fonts-subsection">
          <div className="fonts-subsection-header">
            <h3 className="fonts-subsection-title">Headings</h3>
            <p className="fonts-subsection-description">
              Always set headings in SeasonMix Medium. Use sentence case and avoid all-caps for heading text.
            </p>
          </div>
          <div className="fonts-guideline-placeholder" />
        </div>

        <div className="fonts-subsection">
          <div className="fonts-subsection-header">
            <h3 className="fonts-subsection-title">Body text</h3>
            <p className="fonts-subsection-description">
              Use Macan Regular or Book for paragraph text at 16–18 px. Reserve Medium and Semibold for emphasis and UI labels.
            </p>
          </div>
          <div className="fonts-guideline-placeholder" />
        </div>

        <div className="fonts-subsection">
          <div className="fonts-subsection-header">
            <h3 className="fonts-subsection-title">Pairing rules</h3>
            <p className="fonts-subsection-description">
              Pair SeasonMix headings with Macan body text. Do not mix other typefaces into the brand palette unless approved for a specific campaign.
            </p>
          </div>
          <div className="fonts-guideline-placeholder" />
        </div>

        <div className="fonts-subsection">
          <div className="fonts-subsection-header">
            <h3 className="fonts-subsection-title">Accessibility</h3>
            <p className="fonts-subsection-description">
              Maintain a minimum body size of 16 px and a line height of at least 1.5 for paragraph text. Ensure sufficient color contrast between text and background.
            </p>
          </div>
          <div className="fonts-guideline-placeholder" />
        </div>
      </section>

      {/* Type scale */}
      <section id="type-scale" className="fonts-section fonts-section--compact">
        <div className="fonts-section-header">
          <h2 className="fonts-section-title">Type scale</h2>
          <p className="fonts-section-description">
            A reference for sizing and weight across the type system. Use these values to maintain consistent hierarchy.
          </p>
        </div>

        <table className="fonts-scale-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Font</th>
              <th>Size</th>
              <th>Weight</th>
              <th>Sample</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Display</td>
              <td>SeasonMix</td>
              <td>48 px</td>
              <td>Medium (500)</td>
              <td className="fonts-scale-sample" style={{ fontSize: '2rem' }}>Leland</td>
            </tr>
            <tr>
              <td>H1</td>
              <td>SeasonMix</td>
              <td>36 px</td>
              <td>Medium (500)</td>
              <td className="fonts-scale-sample" style={{ fontSize: '1.75rem' }}>Leland</td>
            </tr>
            <tr>
              <td>H2</td>
              <td>SeasonMix</td>
              <td>28 px</td>
              <td>Medium (500)</td>
              <td className="fonts-scale-sample" style={{ fontSize: '1.5rem' }}>Leland</td>
            </tr>
            <tr>
              <td>H3</td>
              <td>SeasonMix</td>
              <td>24 px</td>
              <td>Medium (500)</td>
              <td className="fonts-scale-sample" style={{ fontSize: '1.25rem' }}>Leland</td>
            </tr>
            <tr>
              <td>Body large</td>
              <td>Macan</td>
              <td>18 px</td>
              <td>Regular (400)</td>
              <td style={{ fontFamily: 'var(--font-body)', fontSize: '1.125rem' }}>Leland</td>
            </tr>
            <tr>
              <td>Body</td>
              <td>Macan</td>
              <td>16 px</td>
              <td>Regular (400)</td>
              <td style={{ fontFamily: 'var(--font-body)', fontSize: '1rem' }}>Leland</td>
            </tr>
            <tr>
              <td>Body small</td>
              <td>Macan</td>
              <td>14 px</td>
              <td>Regular (400)</td>
              <td style={{ fontFamily: 'var(--font-body)', fontSize: '0.875rem' }}>Leland</td>
            </tr>
            <tr>
              <td>Caption</td>
              <td>Macan</td>
              <td>12 px</td>
              <td>Medium (500)</td>
              <td style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', fontWeight: 500 }}>Leland</td>
            </tr>
          </tbody>
        </table>
      </section>
    </PageContent>
  );
}
