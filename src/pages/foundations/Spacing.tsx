import PageContent from '../../components/PageContent';
import { DocSection, TokenTable, Token } from '../../components/docs';
import { spacingScale } from '../../data/tokens';
import './foundations.css';

export default function Spacing() {
  return (
    <PageContent
      title="Spacing"
      description="A 4px base scale governs padding, gaps, and layout rhythm. Use steps from the scale rather than arbitrary values to keep spacing consistent."
    >
      <DocSection title="Scale">
        <div className="foundations-spacing">
          {spacingScale.map((s) => (
            <div key={s.step} className="foundations-spacing-row">
              <span className="foundations-spacing-label">space-{s.step}</span>
              <span className="foundations-spacing-bar" style={{ width: `${s.value}px` }} />
              <span className="foundations-spacing-value">{s.value}px</span>
            </div>
          ))}
        </div>
      </DocSection>

      <DocSection title="Reference">
        <TokenTable
          columns={['Token', 'Value']}
          rows={spacingScale.map((s) => [<Token>space-{s.step}</Token>, `${s.value}px`])}
        />
      </DocSection>
    </PageContent>
  );
}
