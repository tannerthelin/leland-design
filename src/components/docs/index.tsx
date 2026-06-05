import type { ReactNode } from 'react';
import type { ColorToken, ColorPairing } from '../../data/tokens';
import './docs.css';

/* ==========================================================================
   Documentation primitives — shared building blocks for Foundations pages.
   ========================================================================== */

/** Relative luminance → returns true when a color is light enough to need dark text. */
function isLight(hex: string): boolean {
  const h = hex.replace('#', '');
  const r = parseInt(h.slice(0, 2), 16) / 255;
  const g = parseInt(h.slice(2, 4), 16) / 255;
  const b = parseInt(h.slice(4, 6), 16) / 255;
  const toLinear = (c: number) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  const luminance = 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
  return luminance > 0.5;
}

interface DocSectionProps {
  title: string;
  intro?: ReactNode;
  children: ReactNode;
}

/** A titled subsection within a page, with consistent rhythm. */
export function DocSection({ title, intro, children }: DocSectionProps) {
  return (
    <section className="doc-section">
      <h2 className="doc-section-title">{title}</h2>
      {intro ? <p className="doc-section-intro">{intro}</p> : null}
      {children}
    </section>
  );
}

/** Free body prose with the correct measure. */
export function Prose({ children }: { children: ReactNode }) {
  return <p className="doc-prose">{children}</p>;
}

interface SwatchProps {
  color: ColorToken;
  /** Show a border for very light swatches so they read against the page. */
}

export function Swatch({ color }: SwatchProps) {
  const light = isLight(color.hex);
  return (
    <div className="doc-swatch">
      <div
        className={`doc-swatch-chip ${light ? 'doc-swatch-chip--light' : ''}`}
        style={{ backgroundColor: color.hex, color: light ? '#1A1A1A' : '#FFFFFF' }}
      >
        <span className="doc-swatch-hex">{color.hex.toUpperCase()}</span>
      </div>
      <div className="doc-swatch-meta">
        <span className="doc-swatch-name">{color.name}</span>
        <span className="doc-swatch-use">{color.use}</span>
        {color.logoOn ? (
          <span className="doc-swatch-tag">L mark: {color.logoOn}</span>
        ) : null}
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

/** A surface-pair + accent specimen (the official palette "stripes"). */
export function PairingRow({ pairing, colorFor }: { pairing: ColorPairing; colorFor: (name: string) => string }) {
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
              style={{ backgroundColor: hex, color: light ? '#1A1A1A' : '#FFFFFF' }}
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

/** Inline monospace token chip, e.g. for a hex value or px. */
export function Token({ children }: { children: ReactNode }) {
  return <code className="doc-token">{children}</code>;
}
