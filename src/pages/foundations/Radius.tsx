import PageContent from '../../components/PageContent';
import { DocSection, TokenTable, Token } from '../../components/docs';
import { radiusScale } from '../../data/tokens';
import './foundations.css';

export default function Radius() {
  return (
    <PageContent
      title="Radius"
      description="Three corner radii keep surfaces soft and consistent. Larger containers get a larger radius; nested elements step down."
    >
      <DocSection title="Scale">
        <div className="foundations-radius-row">
          {radiusScale.map((r) => (
            <div key={r.name} className="foundations-radius">
              <div
                className="foundations-radius-demo"
                style={{ borderRadius: `${r.value}px` }}
              />
              <span className="foundations-radius-name">{r.name}</span>
              <span className="foundations-radius-value">{r.value}px</span>
            </div>
          ))}
        </div>
      </DocSection>

      <DocSection title="Reference">
        <TokenTable
          columns={['Name', 'Value', 'Use']}
          rows={radiusScale.map((r) => [r.name, <Token>{r.value}px</Token>, r.use])}
        />
      </DocSection>
    </PageContent>
  );
}
