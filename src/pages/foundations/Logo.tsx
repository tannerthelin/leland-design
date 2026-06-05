import PageContent from '../../components/PageContent';
import { DocSection } from '../../components/docs';
import { primaryColors } from '../../data/tokens';
import logo from '../../assets/L-Design-Logo.svg';
import './foundations.css';

export default function Logo() {
  return (
    <PageContent
      title="Logo"
      description="The Leland mark is a stacked-mountain glyph that reads as an 'L'. It signals momentum and progress — the climb toward an ambitious goal."
    >
      <DocSection title="Primary lockup">
        <div className="foundations-logo-stage">
          <img src={logo} alt="Leland Design logo" className="foundations-logo-img" />
        </div>
      </DocSection>

      <DocSection
        title="Clear space"
        intro="Always keep clear space around the logo equal to the height of the L mark. Nothing — type, imagery, or edges — should encroach on it."
      >
        <div className="foundations-logo-clearspace">
          <div className="foundations-logo-clearspace-inner">
            <img src={logo} alt="" className="foundations-logo-img" />
          </div>
        </div>
      </DocSection>

      <DocSection
        title="On brand colors"
        intro="Every primary color is a valid backdrop. Choose the mark color with the most contrast — black on warm/light surfaces, white on slate."
      >
        <div className="foundations-logo-color-grid">
          {primaryColors.map((c) => (
            <div
              key={c.key}
              className="foundations-logo-color-tile"
              style={{
                backgroundColor: c.hex,
                color: c.logoOn === 'white' ? '#FFFFFF' : '#000000',
                boxShadow: c.key === 'white' ? 'inset 0 0 0 1px var(--color-border)' : 'none',
              }}
            >
              <span className="foundations-logo-color-mark">L</span>
              <span className="foundations-logo-color-label">
                {c.name} · {c.logoOn} mark
              </span>
            </div>
          ))}
        </div>
      </DocSection>

      <DocSection
        title="Don'ts"
        intro="Protect the integrity of the mark."
      >
        <ul className="foundations-dont-list">
          <li>Don't recolor the mark outside the approved black / white treatments.</li>
          <li>Don't stretch, rotate, or distort the proportions.</li>
          <li>Don't add effects — shadows, gradients, or outlines.</li>
          <li>Don't place the mark on a low-contrast or busy background.</li>
        </ul>
      </DocSection>
    </PageContent>
  );
}
