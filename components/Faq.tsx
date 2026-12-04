import SectionHeader from './cinema/SectionHeader';
import { FAQS } from '../lib/faq';
import Spotlight from './cinema/Spotlight';
import { StaggerGroup, StaggerItem } from './cinema/Stagger';

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
};

export default function Faq() {
  return (
    <section id="faq" className="defer-render relative border-b border-rule bg-paper-sunken">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, '\\u003c') }}
      />
      <div className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
        <SectionHeader
          eyebrow="Questions"
          segments={['What people actually ask', { text: 'before signing up.', gradient: true }]}
        />

        <StaggerGroup className="mt-16 grid gap-4 md:grid-cols-2">
          {FAQS.map((faq) => (
            <StaggerItem key={faq.question}>
              <Spotlight className="h-full rounded-2xl p-8">
                <h3 className="text-[17px] font-semibold tracking-tight text-ink">{faq.question}</h3>
                <p className="mt-3 text-[14.5px] leading-relaxed text-ink-secondary">{faq.answer}</p>
              </Spotlight>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
