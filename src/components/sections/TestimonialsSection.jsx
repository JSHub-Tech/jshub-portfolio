import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi';
import { testimonials } from '../../data/testimonials';
import Container from '../ui/Container';
import Reveal from '../ui/Reveal';

export default function TestimonialsSection() {
  const [active, setActive] = useState(0);
  const current = testimonials[active];

  const handlePrev = () => {
    setActive((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActive((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="py-20 sm:py-28 bg-white border-b border-line-light">
      <Container>
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-4 space-y-6">
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-ink-light">
                04 / Partner Perspective
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-ink leading-[1.1]">
                What teams say after shipping with us.
              </h2>

              <div className="flex items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous testimonial"
                  className="h-10 w-10 rounded-full border border-line-light flex items-center justify-center text-ink hover:border-ink transition-colors"
                >
                  <FiArrowLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next testimonial"
                  className="h-10 w-10 rounded-full border border-line-light flex items-center justify-center text-ink hover:border-ink transition-colors"
                >
                  <FiArrowRight className="w-4 h-4" />
                </button>
                <span className="ml-2 text-xs font-medium text-ink-light tabular-nums">
                  0{active + 1} / 0{testimonials.length}
                </span>
              </div>
            </div>

            <div className="lg:col-span-8 lg:pl-8 lg:border-l border-line-light">
              <AnimatePresence mode="wait">
                <motion.blockquote
                  key={current.author}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-8"
                >
                  <p className="font-serif italic text-2xl sm:text-4xl text-ink leading-[1.3]">
                    “{current.quote}”
                  </p>
                  <footer className="flex items-center justify-between pt-6 border-t border-line-light">
                    <div>
                      <p className="text-sm font-semibold text-ink">
                        {current.author}
                      </p>
                      <p className="text-xs text-ink-muted mt-0.5">
                        {current.role}
                      </p>
                    </div>

                    <div className="flex gap-1.5">
                      {testimonials.map((t, idx) => (
                        <button
                          key={t.author}
                          type="button"
                          onClick={() => setActive(idx)}
                          aria-label={`Show testimonial from ${t.author}`}
                          className={`h-1.5 rounded-full transition-all ${
                            idx === active ? 'w-6 bg-brand' : 'w-1.5 bg-stone-300'
                          }`}
                        />
                      ))}
                    </div>
                  </footer>
                </motion.blockquote>
              </AnimatePresence>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
