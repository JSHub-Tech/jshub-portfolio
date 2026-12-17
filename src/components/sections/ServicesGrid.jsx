import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiArrowUpRight, FiCheck, FiPlus, FiMinus } from 'react-icons/fi';
import { services } from '../../data/services';
import Container from '../ui/Container';
import SectionHeader from '../ui/SectionHeader';
import Button from '../ui/Button';
import Reveal from '../ui/Reveal';

export default function ServicesGrid({ detailed = false }) {
  const [activeId, setActiveId] = useState(services[0].id);

  if (detailed) {
    return (
      <section className="py-20 sm:py-24">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {services.map((service, index) => (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
                className="rounded-2xl bg-white border border-line-light p-8 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 pb-5 border-b border-line-light">
                    <span className="font-display text-sm font-bold text-brand">
                      {service.number}
                    </span>
                    <span className="text-xs font-medium text-ink-light">
                      {service.channelTag}
                    </span>
                  </div>

                  <h3 className="mt-6 text-2xl font-bold text-ink">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-[15px] text-ink-muted leading-[1.65]">
                    {service.description}
                  </p>

                  <ul className="mt-6 space-y-2.5 pt-5 border-t border-line-light">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-ink-muted"
                      >
                        <FiCheck className="w-4 h-4 text-brand shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="mt-6 pt-4 border-t border-line-light text-xs text-ink-light">
                  <strong className="text-ink font-semibold">Best for:</strong>{' '}
                  {service.idealFor}
                </p>
              </motion.article>
            ))}
          </div>
        </Container>
      </section>
    );
  }

  return (
    <section id="capabilities" className="py-20 sm:py-28">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Sticky left intro */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
            <Reveal>
              <SectionHeader
                eyebrow="01 / Capabilities"
                title="Six disciplines built to move revenue."
                description="Every channel operates inside one connected strategy—linking creative demand with measurable conversion."
              />
              <div className="mt-8">
                <Button to="/services" variant="secondary">
                  View Full Scope
                  <FiArrowUpRight className="w-4 h-4" />
                </Button>
              </div>
            </Reveal>
          </div>

          {/* Right interactive hairline list */}
          <div className="lg:col-span-8 border-t border-line-light">
            {services.map((service) => {
              const isOpen = activeId === service.id;
              return (
                <div
                  key={service.id}
                  className="border-b border-line-light transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => setActiveId(isOpen ? '' : service.id)}
                    aria-expanded={isOpen}
                    className="w-full py-6 sm:py-7 flex items-start sm:items-center justify-between gap-4 text-left group"
                  >
                    <div className="flex items-baseline gap-5 sm:gap-7">
                      <span
                        className={`font-display text-xs font-bold tracking-wider transition-colors ${
                          isOpen ? 'text-brand' : 'text-ink-light group-hover:text-ink'
                        }`}
                      >
                        {service.number}
                      </span>
                      <div>
                        <h3 className="text-xl sm:text-2xl font-bold text-ink group-hover:text-brand transition-colors">
                          {service.title}
                        </h3>
                        <p className="mt-1 text-xs font-medium text-ink-light">
                          {service.channelTag}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`mt-1 sm:mt-0 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors ${
                        isOpen
                          ? 'bg-ink text-white border-ink'
                          : 'border-line-light text-ink-muted group-hover:border-ink group-hover:text-ink'
                      }`}
                    >
                      {isOpen ? (
                        <FiMinus className="w-4 h-4" />
                      ) : (
                        <FiPlus className="w-4 h-4" />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pl-9 sm:pl-12 pb-7 space-y-5">
                          <p className="text-[15px] text-ink-muted leading-[1.65] max-w-xl">
                            {service.description}
                          </p>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                            {service.deliverables.map((item) => (
                              <div
                                key={item}
                                className="flex items-center gap-2 text-sm text-ink"
                              >
                                <FiCheck className="w-3.5 h-3.5 text-brand shrink-0" />
                                <span>{item}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
