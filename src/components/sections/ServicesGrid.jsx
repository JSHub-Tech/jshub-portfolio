import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiArrowUpRight, FiCheck, FiPlus, FiMinus } from 'react-icons/fi';
import { services } from '../../data/services';
import Container from '../ui/Container';
import SectionHeader from '../ui/SectionHeader';
import Button from '../ui/Button';

export default function ServicesGrid({ detailed = false }) {
  const [activeId, setActiveId] = useState(services[0].id);
  const activeService = services.find((s) => s.id === activeId) || services[0];

  if (detailed) {
    return (
      <section className="py-12 sm:py-16 lg:py-20">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 sm:gap-6">
            {services.map((service, index) => (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.35, delay: index * 0.04 }}
                className="rounded-2xl bg-white border border-line-light p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 pb-4 border-b border-line-light">
                    <span className="font-display text-sm font-bold text-brand">
                      {service.number}
                    </span>
                    <span className="text-xs font-medium text-ink-light">
                      {service.channelTag}
                    </span>
                  </div>

                  <h3 className="mt-5 text-xl font-bold text-ink">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-[15px] text-ink-muted leading-[1.6]">
                    {service.description}
                  </p>

                  <ul className="mt-5 space-y-2 pt-4 border-t border-line-light">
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

                <p className="mt-5 pt-4 border-t border-line-light text-xs text-ink-light">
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
    <section id="capabilities" className="py-14 sm:py-20 lg:py-24">
      <Container>
        <SectionHeader
          layout="split"
          eyebrow="01 / Services"
          title="Six ways we help your business grow."
          description="Pick a service to see what’s included and how it helps bring in more customers."
          action={
            <Button to="/services" variant="secondary">
              See All Services
              <FiArrowUpRight className="w-4 h-4" />
            </Button>
          }
          className="mb-10 sm:mb-12"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: 6 discipline selectors (expands inline on mobile/tablet, controls panel on desktop) */}
          <div className="lg:col-span-6 border-t border-line-light">
            {services.map((service) => {
              const isActive = service.id === activeService.id;
              return (
                <div key={service.id} className="border-b border-line-light">
                  <button
                    type="button"
                    onClick={() => setActiveId(isActive ? '' : service.id)}
                    onMouseEnter={() => {
                      if (window.innerWidth >= 1024) setActiveId(service.id);
                    }}
                    aria-expanded={isActive}
                    className={`w-full py-4 sm:py-5 px-3 sm:px-5 flex items-center justify-between gap-4 text-left transition-colors ${
                      isActive ? 'bg-white' : 'hover:bg-white/60'
                    }`}
                  >
                    <div className="flex items-baseline gap-4 sm:gap-5">
                      <span
                        className={`font-display text-xs font-bold tracking-wider ${
                          isActive ? 'text-brand' : 'text-ink-light'
                        }`}
                      >
                        {service.number}
                      </span>
                      <div>
                        <h3
                          className={`text-base sm:text-xl font-bold transition-colors ${
                            isActive ? 'text-ink' : 'text-ink-muted'
                          }`}
                        >
                          {service.title}
                        </h3>
                        <p className="text-xs text-ink-light mt-0.5">
                          {service.channelTag}
                        </p>
                      </div>
                    </div>

                    {/* Desktop arrow */}
                    <span
                      className={`hidden lg:flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all ${
                        isActive
                          ? 'bg-brand border-brand text-white'
                          : 'border-line-light text-ink-light'
                      }`}
                    >
                      <FiArrowUpRight className="w-4 h-4" />
                    </span>

                    {/* Mobile/tablet +/- icon */}
                    <span
                      className={`flex lg:hidden h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all ${
                        isActive
                          ? 'bg-ink border-ink text-white'
                          : 'border-line-light text-ink-muted'
                      }`}
                    >
                      {isActive ? (
                        <FiMinus className="w-3.5 h-3.5" />
                      ) : (
                        <FiPlus className="w-3.5 h-3.5" />
                      )}
                    </span>
                  </button>

                  {/* Inline accordion content for mobile & tablet (< lg) */}
                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="lg:hidden overflow-hidden bg-white"
                      >
                        <div className="px-4 sm:px-5 pb-6 pt-1 space-y-4">
                          <p className="text-sm sm:text-[15px] text-ink-muted leading-relaxed">
                            {service.description}
                          </p>
                          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                            {service.deliverables.map((item) => (
                              <li
                                key={item}
                                className="flex items-start gap-2 text-sm text-ink"
                              >
                                <FiCheck className="w-4 h-4 text-brand shrink-0 mt-0.5" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                          <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                            <p className="text-xs text-ink-light">
                              <strong className="text-ink">Best for:</strong>{' '}
                              {service.idealFor}
                            </p>
                            <Button
                              to="/contact"
                              variant="brand"
                              className="w-full sm:w-auto px-5 py-2.5"
                            >
                              Inquire About This
                              <FiArrowUpRight className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Right: Desktop Active Scope Preview Panel */}
          <div className="hidden lg:block lg:col-span-6">
            <div className="h-full rounded-2xl bg-canvas-dark text-white p-8 xl:p-10 flex flex-col justify-between border border-line-dark">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeService.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22 }}
                  className="space-y-6"
                >
                  <div className="flex items-center justify-between border-b border-line-dark pb-5">
                    <span className="text-xs font-semibold uppercase tracking-[0.16em] text-red-400">
                      Discipline {activeService.number}
                    </span>
                    <span className="rounded-full border border-line-dark bg-canvas-charcoal px-3 py-1 text-xs text-stone-300">
                      {activeService.channelTag}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-2xl xl:text-3xl font-bold text-white">
                      {activeService.title}
                    </h3>
                    <p className="mt-3 text-[15px] xl:text-base text-stone-300 leading-[1.65]">
                      {activeService.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-line-dark">
                    <p className="text-xs font-semibold uppercase tracking-wider text-stone-400 mb-3.5">
                      Included Deliverables
                    </p>
                    <ul className="grid grid-cols-1 xl:grid-cols-2 gap-3">
                      {activeService.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-stone-200"
                        >
                          <FiCheck className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="mt-8 pt-6 border-t border-line-dark flex items-center justify-between gap-4">
                <p className="text-xs text-stone-400 max-w-xs">
                  <strong className="text-white">Best for:</strong>{' '}
                  {activeService.idealFor}
                </p>
                <Button to="/contact" variant="brand" className="px-5 py-2.5 shrink-0">
                  Inquire About This
                  <FiArrowUpRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
