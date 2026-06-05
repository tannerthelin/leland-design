import PageContent from '../../components/PageContent';
import { DocSection, SwatchGrid, PairingRow } from '../../components/docs';
import { primaryColors, secondaryColors, colorPairings } from '../../data/tokens';

const colorFor = (name: string) =>
  [...primaryColors, ...secondaryColors].find((c) => c.name === name)?.hex ?? '#000000';

export default function SecondaryColors() {
  return (
    <PageContent
      title="Secondary colors"
      description="Rust, forest, and lavender are supporting accents. They add warmth and contrast but never lead — keep them to small areas like underlines, marks, and detail."
    >
      <DocSection title="Accents">
        <SwatchGrid colors={secondaryColors} />
      </DocSection>

      <DocSection
        title="Which accent, when"
        intro="Each accent is tuned to a specific surface pairing. Match the accent to the surfaces it sits with."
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
