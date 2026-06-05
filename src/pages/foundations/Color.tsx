import PageContent from '../../components/PageContent';
import {
  DocSection,
  ColorSquare,
  PairingRow,
  TokenTable,
  Token,
  UsageStrip,
  contrastRatio,
  isLight,
} from '../../components/docs';
import { useEffect } from 'react';
import { useScrollSpy } from '../../hooks/useScrollSpy';
import { useActiveSectionContext } from '../../hooks/useActiveSectionContext';
import {
  primaryColors,
  secondaryColors,
  inkColors,
  colorPairings,
  colorUsage,
} from '../../data/tokens';
import './foundations.css';

const ALL = [...primaryColors, ...secondaryColors];
const colorFor = (name: string) => ALL.find((c) => c.name === name)?.hex ?? '#000000';
const byKey = (key: string) => primaryColors.find((c) => c.key === key)!;

const INK = '#1A1A1A';
const WHITE = '#FFFFFF';

/** Yellow and blue lead the brand; the rest are surfaces. */
const heroColors = [byKey('yellow'), byKey('blue')];
const surfaceColors = primaryColors.filter((c) => c.key !== 'yellow' && c.key !== 'blue');

const typeSurfaces = ['Yellow', 'Blue', 'Cream', 'Tan', 'Slate', 'White', 'Forest', 'Rust'];

const SECTION_IDS = [
  'core-colors',
  'secondary-colors',
  'type-and-color',
  'product-colors',
  'theming',
  'color-accessibility',
];

export default function Color() {
  // Drive the sidebar's active-section highlight from scroll position
  // (main's shared scroll-spy + active-section context).
  const activeId = useScrollSpy(SECTION_IDS);
  const { setActiveSection } = useActiveSectionContext();
  useEffect(() => {
    setActiveSection(activeId);
    return () => setActiveSection(null);
  }, [activeId, setActiveSection]);

  return (
    <PageContent
      title="Color"
      description="Leland's 2026 palette is warm and editorial — built around a gold yellow and an open sky blue, grounded by cream and tan surfaces. Green from the legacy product brand is retired."
      bodyClassName="page-body--spacious"
    >
      <p className="doc-lead">
        Color is one of the most recognizable parts of the brand, so we use it with intent. Warm
        tones make Leland feel human and optimistic; yellow and blue do the heavy lifting while the
        rest of the palette keeps things calm and legible. The guidance below covers what each color
        is for and how to combine them.
      </p>

      <div className="usage-block">
        <h3 className="doc-section-title doc-section-title--h3">Palette balance</h3>
        <p className="doc-prose">
          White does most of the work — it's the canvas the brand lives on. Yellow and blue come in
          as splashes that draw the eye, and the remaining colors appear sparingly, as accents
          rather than fields. This balance keeps Leland feeling open and uncluttered.
        </p>
        <UsageStrip items={colorUsage} />
      </div>

      <DocSection
        id="core-colors"
        title="Core colors"
        intro="Six colors carry the brand. Yellow and blue lead — these are the colors people should associate with Leland — while cream, tan, slate, and white are the surfaces everything else sits on. Every color is a valid backdrop for the L mark."
      >
        <div className="color-grid color-grid--hero">
          {heroColors.map((c) => (
            <ColorSquare key={c.key} color={c} hero />
          ))}
        </div>

        <DocSection level={3} title="Surfaces">
          <p className="doc-prose">
            Reach for these as backgrounds and large fields. Cream is the default surface; tan,
            slate, and white provide quiet contrast without competing with the lead colors.
          </p>
          <div className="color-grid color-grid--surfaces">
            {surfaceColors.map((c) => (
              <ColorSquare key={c.key} color={c} showUse />
            ))}
          </div>
        </DocSection>

        <DocSection level={3} title="Ink">
          <p className="doc-prose">
            Type sits on warm, light surfaces. Reserve pure black for the logo and the heaviest
            type; most copy uses the softer text scale for a gentler feel.
          </p>
          <div className="color-grid color-grid--small">
            {inkColors.map((c) => (
              <ColorSquare key={c.key} color={c} />
            ))}
          </div>
        </DocSection>
      </DocSection>

      <DocSection
        id="secondary-colors"
        title="Secondary colors"
        intro="Rust, forest, and lavender add depth and contrast. Use them in small doses — an underline, an icon, a single detail — never as a primary surface. Each one is tuned to a specific pairing."
      >
        <div className="color-grid color-grid--surfaces">
          {secondaryColors.map((c) => (
            <ColorSquare key={c.key} color={c} showUse />
          ))}
        </div>

        <DocSection level={3} title="Pairings">
          <p className="doc-prose">
            The palette ships as confirmed stripes: two surfaces and the accent that sits between
            them. Sticking to these combinations keeps everything feeling intentional.
          </p>
          <div className="foundations-pairing-list">
            {colorPairings.map((p) => (
              <PairingRow key={p.accent} pairing={p} colorFor={colorFor} />
            ))}
          </div>
        </DocSection>
      </DocSection>

      <DocSection
        id="type-and-color"
        title="Type and color"
        intro="Legibility comes first. Choose the text color with the most contrast against its surface: ink on the warm, light colors; white on slate and the darker accents."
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
            rows={ALL.map((c) => {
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
