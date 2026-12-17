import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi';
import { partnerCommitments } from '../../data/testimonials';
import Container from '../ui/Container';

export default function TestimonialsSection() {
  const [active, setActive] = useState(0);
  const current = partnerCommitments[active];

  const handlePrev = () => {
    setActive((prev) =>
      prev === 0 ? partnerCommitments.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setActive((prev) =>
      prev === partnerCommitments.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <section className="py-14 sm:py-20 lg:py-24 bg-white border-b border-line-light">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-4 space-y-5">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-ink-light">
              03 / Why Partner With JSHub
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-ink leading-[1.08]">
              How we earn trust from day one.
            </h2>

            <div className="flex items-center gap-3 pt-1">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous standard"
                className="h-10 w-10 rounded-full border border-line-light flex items-center justify-center text-ink hover:border-ink transition-colors"
              >
                <FiArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next standard"
                className="h-10 w-10 rounded-full border border-line-light flex items-center justify-center text-ink hover:border-ink transition-colors"
              >
                <FiArrowRight className="w-4 h-4" />
              </button>
              <span className="ml-2 text-xs font-medium text-ink-light tabular-nums">
                0{active + 1} / 0{partnerCommitments.length}
              </span>
            </div>
          </div>

          <div className="lg:col-span-8 lg:pl-10 lg:border-l border-line-light space-y-6 sm:space-y-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.title}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
                className="space-y-4 sm:space-y-6"
              >
                <p className="font-serif italic text-xl sm:text-3xl lg:text-4xl text-ink leading-[1.3]">
                  “{current.quote}”
                </p>
                <div>
                  <p className="text-sm font-semibold text-ink">
                    {current.title}
                  </p>
                  <p className="text-xs text-ink-muted mt-0.5">
                    {current.detail}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Interactive 3-pillar selector bar */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-5 sm:pt-6 border-t border-line-light">
              {partnerCommitments.map((item, idx) => {
                const isSelected = idx === active;
                return (
                  <button
                    key={item.title}
                    type="button"
                    onClick={() => setActive(idx)}
                    className={`text-left rounded-xl p-4 border transition-colors ${
                      isSelected
                        ? 'bg-canvas border-ink'
                        : 'bg-white border-line-light hover:border-stone-400'
                    }`}
                  >
                    <p className="text-xs font-semibold text-ink">{item.title}</p>
                    <p className="text-[11px] text-ink-muted mt-0.5">
                      {item.subtitle}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
