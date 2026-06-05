import PageContent from '../../components/PageContent';
import { DocSection, TokenTable, Token } from '../../components/docs';
import { shadowScale } from '../../data/tokens';
import './foundations.css';

export default function Shadows() {
  return (
    <PageContent
      title="Shadows"
      description="Elevation is subtle. Shadows are soft and low-contrast — just enough to lift a surface off the page without feeling heavy."
    >
      <DocSection title="Scale">
        <div className="foundations-shadow-row">
          {shadowScale.map((s) => (
            <div key={s.name} className="foundations-shadow">
              <div className="foundations-shadow-demo" style={{ boxShadow: s.value }} />
              <span className="foundations-shadow-name">{s.name}</span>
            </div>
          ))}
        </div>
      </DocSection>

      <DocSection title="Reference">
        <TokenTable
          columns={['Name', 'Value', 'Use']}
          rows={shadowScale.map((s) => [s.name, <Token>{s.value}</Token>, s.use])}
        />
      </DocSection>
    </PageContent>
  );
}
