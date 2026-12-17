import { useState } from 'react';
import { FiPlus, FiMinus } from 'react-icons/fi';
import { faqs } from '../../data/testimonials';
import Container from '../ui/Container';
import SectionHeader from '../ui/SectionHeader';

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="py-20 sm:py-28">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <SectionHeader
              eyebrow="05 / FAQ"
              title="Common questions before we start."
              description="Straight answers on how we structure retainers, accounts, and launch timelines."
            />
          </div>

          <div className="lg:col-span-7 divide-y divide-line-light border-y border-line-light">
            {faqs.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.question} className="py-5">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className="w-full flex items-center justify-between gap-4 text-left group"
                    aria-expanded={isOpen}
                  >
                    <span className="text-base font-semibold text-ink group-hover:text-brand transition-colors">
                      {item.question}
                    </span>
                    <span className="text-ink-muted shrink-0">
                      {isOpen ? (
                        <FiMinus className="w-4 h-4" />
                      ) : (
                        <FiPlus className="w-4 h-4" />
                      )}
                    </span>
                  </button>
                  {isOpen && (
                    <p className="mt-3 text-[15px] text-ink-muted leading-[1.65] pr-8">
                      {item.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
