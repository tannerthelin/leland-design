import PageContent from '../../components/PageContent';
import { DocSection, SwatchGrid, TokenTable, Token } from '../../components/docs';
import { primaryColors, inkColors } from '../../data/tokens';

export default function CoreColors() {
  return (
    <PageContent
      title="Core colors"
      description="The six primary colors and the ink scale used for type. These are the colors you reach for first."
    >
      <DocSection title="Primary palette">
        <SwatchGrid colors={primaryColors} />
      </DocSection>

      <DocSection
        title="Usage"
        intro="A quick reference for where each primary color belongs."
      >
        <TokenTable
          columns={['Color', 'Hex', 'Primary use', 'L mark']}
          rows={primaryColors.map((c) => [
            c.name,
            <Token>{c.hex.toUpperCase()}</Token>,
            c.use,
            c.logoOn ?? '—',
          ])}
        />
      </DocSection>

      <DocSection
        title="Ink"
        intro="Type sits on warm light surfaces. Reserve pure black for the logo and the heaviest type; most body copy uses the softer text scale."
      >
        <SwatchGrid colors={inkColors} />
      </DocSection>
    </PageContent>
  );
}
