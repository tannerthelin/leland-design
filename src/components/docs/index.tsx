import type { ReactNode } from 'react';
import type { ColorToken, ColorPairing, UsageWeight } from '../../data/tokens';
import './docs.css';

/* ==========================================================================
   Documentation primitives — shared building blocks for Foundations pages.
   ========================================================================== */

function channels(hex: string): [number, number, number] {
  const h = hex.replace('#', '');
  return [
    parseInt(h.slice(0, 2), 16) / 255,
    parseInt(h.slice(2, 4), 16) / 255,
    parseInt(h.slice(4, 6), 16) / 255,
  ];
}

function relativeLuminance(hex: string): number {
  const toLinear = (c: number) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  const [r, g, b] = channels(hex).map(toLinear);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** True when a color is light enough to need dark text on top of it. */
export function isLight(color: string): boolean {
  // rgba with very low opacity is effectively transparent over a white page.
  const rgbaMatch = color.match(/rgba?\(\s*[\d.]+\s*,\s*[\d.]+\s*,\s*[\d.]+\s*,\s*([\d.]+)\s*\)/);
  if (rgbaMatch && parseFloat(rgbaMatch[1]) < 0.5) return true;
  return relativeLuminance(color) > 0.5;
}

/** WCAG contrast ratio between two colors (1–21). */
export function contrastRatio(a: string, b: string): number {
  const la = relativeLuminance(a);
  const lb = relativeLuminance(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

interface DocSectionProps {
  title: string;
  /** Anchor id — lets the sidebar jump to this section. */
  id?: string;
  /** Heading level: 2 for sections, 3 for nested sub-sections. */
  level?: 2 | 3;
  intro?: ReactNode;
  children: ReactNode;
}

/**
 * A titled section within a page, anchorable and with consistent rhythm.
 * Header follows the docs format: title on the left, description on the
 * right (stacks on narrow screens). Sub-sections (level 3) are rule-separated.
 */
export function DocSection({ title, id, level = 2, intro, children }: DocSectionProps) {
  const Heading = level === 3 ? 'h3' : 'h2';
  return (
    <section id={id} className={`doc-section doc-section--h${level}`}>
      <div className={`doc-section-header ${intro ? 'doc-section-header--split' : ''}`}>
        <Heading className={`doc-section-title doc-section-title--h${level}`}>{title}</Heading>
        {intro ? <p className="doc-section-intro">{intro}</p> : null}
      </div>
      {children}
    </section>
  );
}

/** Free body prose with the correct measure. */
export function Prose({ children }: { children: ReactNode }) {
  return <p className="doc-prose">{children}</p>;
}

export function Swatch({ color }: { color: ColorToken }) {
  const light = isLight(color.hex);
  return (
    <div className="doc-swatch">
      <div
        className={`doc-swatch-chip ${light ? 'doc-swatch-chip--light' : ''}`}
        style={{ backgroundColor: color.hex, color: light ? '#222222' : '#FFFFFF' }}
      >
        <span className="doc-swatch-hex">{color.hex.toUpperCase()}</span>
      </div>
      <div className="doc-swatch-meta">
        <span className="doc-swatch-name">{color.name}</span>
        <span className="doc-swatch-use">{color.use}</span>
      </div>
    </div>
  );
}

export function SwatchGrid({ colors }: { colors: ColorToken[] }) {
  return (
    <div className="doc-swatch-grid">
      {colors.map((c) => (
        <Swatch key={c.key} color={c} />
      ))}
    </div>
  );
}

/**
 * A square colour tile with its metadata set inside the swatch itself.
 * `hero` enlarges the type and shows the usage line; `size` controls the
 * grid cell the tile fills.
 */
export function ColorSquare({
  color,
  hero = false,
  showUse = false,
}: {
  color: ColorToken;
  hero?: boolean;
  showUse?: boolean;
}) {
  const light = isLight(color.hex);
  return (
    <div
      className={`color-square ${hero ? 'color-square--hero' : ''} ${
        light ? 'color-square--light' : ''
      }`}
      style={{ backgroundColor: color.hex, color: light ? '#222222' : '#FFFFFF' }}
    >
      <span className="color-square-name">{color.name}</span>
      <div className="color-square-foot">
        <span className="color-square-hex">{color.hex.toUpperCase()}</span>
        {hero || showUse ? <span className="color-square-use">{color.use}</span> : null}
      </div>
    </div>
  );
}

/**
 * A horizontal strip showing how much of each color we use relative to the
 * others, with a legend. Segment widths are proportional to each weight.
 */
export function UsageStrip({ items }: { items: UsageWeight[] }) {
  const total = items.reduce((sum, i) => sum + i.weight, 0);
  const pctOf = (w: number) => (w / total) * 100;

  return (
    <div className="usage">
      <div className="usage-bar">
        {items.map((i) => {
          const pct = pctOf(i.weight);
          const light = isLight(i.hex);
          return (
            <div
              key={i.key}
              className={`usage-seg ${light ? 'usage-seg--light' : ''}`}
              style={{ width: `${pct}%`, backgroundColor: i.hex, color: light ? '#222222' : '#FFFFFF' }}
              title={`${i.name} · ${pct < 1 ? '<1' : Math.round(pct)}%`}
            >
              {pct >= 8 ? <span className="usage-seg-label">{i.name}</span> : null}
            </div>
          );
        })}
      </div>
      <ul className="usage-legend">
        {items.map((i) => {
          const pct = pctOf(i.weight);
          return (
            <li key={i.key} className="usage-legend-item">
              <span
                className="usage-legend-dot"
                style={{
                  backgroundColor: i.hex,
                  boxShadow: isLight(i.hex) ? 'inset 0 0 0 1px var(--color-border)' : 'none',
                }}
              />
              <span className="usage-legend-name">{i.name}</span>
              <span className="usage-legend-pct">{pct < 1 ? '<1%' : `${Math.round(pct)}%`}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/** A surface-pair + accent specimen (the official palette "stripes"). */
export function PairingRow({
  pairing,
  colorFor,
}: {
  pairing: ColorPairing;
  colorFor: (name: string) => string;
}) {
  return (
    <div className="doc-pairing">
      <div className="doc-pairing-surfaces">
        {pairing.surfaces.map((surface) => {
          const hex = colorFor(surface);
          const light = isLight(hex);
          return (
            <div
              key={surface}
              className="doc-pairing-surface"
              style={{ backgroundColor: hex, color: light ? '#222222' : '#FFFFFF' }}
            >
              {surface}
            </div>
          );
        })}
        <div
          className="doc-pairing-accent"
          style={{ backgroundColor: pairing.accentHex }}
          title={`${pairing.accent} ${pairing.accentHex}`}
        />
      </div>
      <span className="doc-pairing-label">
        {pairing.surfaces[0]} + {pairing.surfaces[1]} <span aria-hidden>→</span> accent with{' '}
        <strong>{pairing.accent}</strong>
      </span>
    </div>
  );
}

interface TokenTableProps {
  columns: string[];
  rows: ReactNode[][];
}

/** A simple, branded reference table. */
export function TokenTable({ columns, rows }: TokenTableProps) {
  return (
    <div className="doc-table-wrap">
      <table className="doc-table">
        <thead>
          <tr>
            {columns.map((c) => (
              <th key={c}>{c}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i}>
              {row.map((cell, j) => (
                <td key={j}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Inline token chip, e.g. for a hex value or px. */
export function Token({ children }: { children: ReactNode }) {
  return <code className="doc-token">{children}</code>;
}
