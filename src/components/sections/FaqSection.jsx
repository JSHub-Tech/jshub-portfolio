import { useState } from 'react';
import { FiPlus, FiMinus, FiArrowUpRight } from 'react-icons/fi';
import { faqs } from '../../data/testimonials';
import { siteConfig } from '../../data/siteConfig';
import Container from '../ui/Container';
import SectionHeader from '../ui/SectionHeader';
import Button from '../ui/Button';

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="py-14 sm:py-20 lg:py-24">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <SectionHeader
              eyebrow="04 / FAQ"
              title="Common questions before we start."
              description="Straight answers on how monthly plans, account ownership, and start times work."
            />

            <div className="rounded-2xl bg-canvas-sand border border-line-light p-5 sm:p-6 space-y-4">
              <p className="text-sm font-semibold text-ink">
                Have a specific project or quick question?
              </p>
              <p className="text-sm text-ink-muted leading-relaxed">
                Send your website or social links directly—we reply within
                one business day.
              </p>
              <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 pt-1">
                <Button
                  to="/contact"
                  variant="primary"
                  className="w-full sm:w-auto px-5 py-2.5"
                >
                  Ask a Question
                  <FiArrowUpRight className="w-4 h-4" />
                </Button>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="text-xs font-medium text-ink-muted hover:text-ink underline underline-offset-4 text-center sm:text-left"
                >
                  {siteConfig.email}
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 divide-y divide-line-light border-y border-line-light">
            {faqs.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.question} className="py-4 sm:py-5">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className="w-full flex items-center justify-between gap-4 text-left group"
                    aria-expanded={isOpen}
                  >
                    <span className="text-sm sm:text-base font-semibold text-ink group-hover:text-brand transition-colors">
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
                    <p className="mt-3 text-sm sm:text-[15px] text-ink-muted leading-[1.65] pr-4 sm:pr-8">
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
