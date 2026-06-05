import PageContent from '../../components/PageContent';
import {
  DocSection,
  SwatchGrid,
  PairingRow,
  TokenTable,
  Token,
  contrastRatio,
  isLight,
} from '../../components/docs';
import { useSectionSpy } from '../../components/useSectionSpy';
import {
  primaryColors,
  secondaryColors,
  inkColors,
  colorPairings,
} from '../../data/tokens';
import './foundations.css';

const ALL = [...primaryColors, ...secondaryColors];
const colorFor = (name: string) => ALL.find((c) => c.name === name)?.hex ?? '#000000';

const INK = '#1A1A1A';
const WHITE = '#FFFFFF';

/** Surfaces shown in the "type and color" specimens. */
const typeSurfaces = ['Yellow', 'Blue', 'Cream', 'Tan', 'Slate', 'White', 'Forest', 'Rust'];

/** Sections rendered on this page, in order — also the sidebar anchors. */
const SECTION_IDS = [
  'core-colors',
  'secondary-colors',
  'type-and-color',
  'product-colors',
  'theming',
  'color-accessibility',
];

export default function Color() {
  useSectionSpy(SECTION_IDS);

  return (
    <PageContent
      title="Color"
      description="Leland's 2026 palette is warm and editorial — built around a gold yellow and an open sky blue, grounded by cream and tan surfaces. Green from the legacy product brand is retired."
    >
      <DocSection
        id="core-colors"
        title="Core colors"
        intro="Six colors carry the brand. Each one is a valid backdrop for the Leland L mark."
      >
        <SwatchGrid colors={primaryColors} />
        <h3 className="doc-section-title doc-section-title--h3">Ink</h3>
        <p className="doc-prose">
          Type sits on warm light surfaces. Reserve pure black for the logo and the heaviest
          type; most copy uses the softer text scale.
        </p>
        <SwatchGrid colors={inkColors} />
      </DocSection>

      <DocSection
        id="secondary-colors"
        title="Secondary colors"
        intro="Rust, forest, and lavender add depth and contrast. Use them sparingly — never as a primary surface."
      >
        <SwatchGrid colors={secondaryColors} />
        <h3 className="doc-section-title doc-section-title--h3">Pairings</h3>
        <p className="doc-prose">
          The palette ships as confirmed stripes: two surfaces and the accent that sits between
          them. Stick to these combinations.
        </p>
        <div className="foundations-pairing-list">
          {colorPairings.map((p) => (
            <PairingRow key={p.accent} pairing={p} colorFor={colorFor} />
          ))}
        </div>
      </DocSection>

      <DocSection
        id="type-and-color"
        title="Type and color"
        intro="Choose the text color with the most contrast against its surface: ink on the warm, light colors; white on slate and the darker accents."
      >
        <div className="foundations-type-color-grid">
          {typeSurfaces.map((name) => {
            const hex = colorFor(name);
            const onDark = !isLight(hex);
            return (
              <div
                key={name}
                className="foundations-type-color-tile"
                style={{ backgroundColor: hex, color: onDark ? WHITE : INK }}
              >
                <span className="foundations-type-color-heading">Aa</span>
                <span className="foundations-type-color-body">
                  {onDark ? 'White' : 'Ink'} text on {name}
                </span>
              </div>
            );
          })}
        </div>
      </DocSection>

      <DocSection
        id="product-colors"
        title="Product colors"
        intro="The palette above governs brand and marketing. In product, components read their colors from theme tokens so the whole app can be restyled from one place."
      >
        <DocSection
          id="theming"
          level={3}
          title="Theming"
          intro="Surfaces, text, and accents are exposed as CSS custom properties rather than hard-coded values. Swapping the token set re-themes every component — this is how the product moves onto the 2026 palette without touching component code."
        >
          <TokenTable
            columns={['Token', 'Role']}
            rows={[
              [<Token>--color-bg</Token>, 'Page background'],
              [<Token>--color-surface</Token>, 'Raised surfaces — cards, inputs'],
              [<Token>--color-text-primary</Token>, 'Headings and primary copy'],
              [<Token>--color-accent</Token>, 'Interactive and emphasis color'],
            ]}
          />
        </DocSection>

        <DocSection
          id="color-accessibility"
          level={3}
          title="Color accessibility"
          intro="Text must meet WCAG AA — a contrast ratio of at least 4.5:1 for body copy. The table shows each surface against ink and white text; pick the combination that passes."
        >
          <TokenTable
            columns={['Surface', 'Ink text', 'White text', 'Use']}
            rows={primaryColors
              .concat(secondaryColors)
              .map((c) => {
                const inkRatio = contrastRatio(INK, c.hex);
                const whiteRatio = contrastRatio(WHITE, c.hex);
                const fmt = (r: number) => `${r.toFixed(1)}:1`;
                const badge = (r: number) =>
                  r >= 4.5 ? (
                    <span className="foundations-aa foundations-aa--pass">{fmt(r)} ✓</span>
                  ) : (
                    <span className="foundations-aa foundations-aa--fail">{fmt(r)} ✕</span>
                  );
                return [
                  c.name,
                  badge(inkRatio),
                  badge(whiteRatio),
                  inkRatio >= whiteRatio ? 'Ink text' : 'White text',
                ];
              })}
          />
        </DocSection>
      </DocSection>
    </PageContent>
  );
}
