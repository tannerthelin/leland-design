import { Link } from 'react-router-dom';
import PageContent from '../../components/PageContent';
import { DocSection, SwatchGrid, PairingRow } from '../../components/docs';
import { primaryColors, secondaryColors, colorPairings } from '../../data/tokens';
import './foundations.css';

const colorFor = (name: string) =>
  [...primaryColors, ...secondaryColors].find((c) => c.name === name)?.hex ?? '#000000';

export default function Color() {
  return (
    <PageContent
      title="Color"
      description="Leland's 2026 palette is warm and editorial — built around a gold yellow and an open sky blue, grounded by cream and tan surfaces. Green from the legacy product brand is retired."
    >
      <DocSection
        title="Primary colors"
        intro="Six colors carry the brand. Each one is a valid backdrop for the Leland L mark."
      >
        <SwatchGrid colors={primaryColors} />
        <p className="doc-prose">
          See <Link to="/foundations/color/core-colors">core colors</Link> for full usage
          guidance on each.
        </p>
      </DocSection>

      <DocSection
        title="Secondary accents"
        intro="Three accents add depth. Use them sparingly — never as a primary surface."
      >
        <SwatchGrid colors={secondaryColors} />
        <p className="doc-prose">
          More on when to reach for these in{' '}
          <Link to="/foundations/color/secondary-colors">secondary colors</Link>.
        </p>
      </DocSection>

      <DocSection
        title="Pairings"
        intro="The palette ships as confirmed stripes: two surfaces and the accent that sits between them. Stick to these combinations."
      >
        <div className="foundations-pairing-list">
          {colorPairings.map((p) => (
            <PairingRow key={p.accent} pairing={p} colorFor={colorFor} />
          ))}
        </div>
      </DocSection>
    </PageContent>
  );
}
