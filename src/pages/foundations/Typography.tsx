import PageContent from '../../components/PageContent';
import { DocSection, TokenTable, Token } from '../../components/docs';
import { fonts, typeScale } from '../../data/tokens';
import './foundations.css';

export default function Typography() {
  return (
    <PageContent
      title="Typography"
      description="Two typefaces carry the brand: SeasonMix, an editorial serif for headings, paired with Macan, a clean grotesque sans for body and UI."
    >
      {fonts.map((font) => (
        <DocSection key={font.name} title={font.name} intro={font.role}>
          <div
            className="foundations-type-specimen"
            style={{ fontFamily: font.family }}
          >
            <span className="foundations-type-specimen-aa">Aa</span>
            <span className="foundations-type-specimen-set">
              ABCDEFGHIJKLMNOPQRSTUVWXYZ abcdefghijklmnopqrstuvwxyz 0123456789
            </span>
          </div>
          <div className="foundations-weight-row">
            {font.weights.map((w) => (
              <div
                key={w.value}
                className="foundations-weight"
                style={{ fontFamily: font.family, fontWeight: w.value }}
              >
                <span className="foundations-weight-sample">Ag</span>
                <span className="foundations-weight-label">
                  {w.label} · {w.value}
                </span>
              </div>
            ))}
          </div>
          {font.note ? <p className="foundations-note">{font.note}</p> : null}
        </DocSection>
      ))}

      <DocSection
        title="Type scale"
        intro="Headings set in SeasonMix; body and UI set in Macan. Letter-spacing stays at zero across the scale."
      >
        <div className="foundations-scale">
          {typeScale.map((t) => (
            <div key={t.name} className="foundations-scale-row">
              <span
                className="foundations-scale-sample"
                style={{
                  fontFamily:
                    t.font === 'heading' ? 'var(--font-heading)' : 'var(--font-body)',
                  fontSize: t.size,
                  lineHeight: t.lineHeight,
                  fontWeight: t.weight,
                }}
              >
                {t.name}
              </span>
              <span className="foundations-scale-meta">
                {t.size} · {t.font === 'heading' ? 'SeasonMix' : 'Macan'} {t.weight}
              </span>
            </div>
          ))}
        </div>
      </DocSection>

      <DocSection title="Reference">
        <TokenTable
          columns={['Style', 'Size', 'Line height', 'Weight', 'Use']}
          rows={typeScale.map((t) => [
            t.name,
            <Token>{t.size}</Token>,
            t.lineHeight,
            t.weight,
            t.use ?? '—',
          ])}
        />
      </DocSection>
    </PageContent>
  );
}
