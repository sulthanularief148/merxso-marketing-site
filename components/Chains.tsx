import SectionHeader from './cinema/SectionHeader';
import DocumentChains from './cinema/DocumentChains';

export default function Chains() {
  return (
    <section id="documents" className="relative border-b border-rule">
      <div className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
        <SectionHeader
          eyebrow="How work flows"
          segments={['Where stock and money', { text: 'actually move.', gradient: true }]}
        >
          <p>
            An order for 100 can ship 40 today, 60 next week and be invoiced once at the end. Order,
            delivery and invoice are separate documents here and are never assumed to match.
          </p>
        </SectionHeader>

        <div className="mt-16 rounded-3xl border border-rule bg-paper-raised/60 p-6 backdrop-blur sm:p-10">
          <DocumentChains />
        </div>
      </div>
    </section>
  );
}
