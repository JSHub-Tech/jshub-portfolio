import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowUpRight } from 'react-icons/fi';
import { caseStudies } from '../../data/caseStudies';
import Container from '../ui/Container';
import SectionHeader from '../ui/SectionHeader';
import Button from '../ui/Button';
import Reveal from '../ui/Reveal';

export default function WorkShowcase({
  limit,
  showFilters = false,
  showHeader = true,
}) {
  const categories = ['All', ...new Set(caseStudies.map((item) => item.category))];
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered =
    activeCategory === 'All'
      ? caseStudies
      : caseStudies.filter((item) => item.category === activeCategory);

  const items = limit ? filtered.slice(0, limit) : filtered;
  const featured = !showFilters && items.length >= 3 ? items[0] : null;
  const rest = featured ? items.slice(1) : items;

  return (
    <section className="py-20 sm:py-28 bg-canvas-dark text-white">
      <Container>
        {showHeader && (
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
              <SectionHeader
                theme="dark"
                eyebrow="02 / Selected Work"
                title="Campaign systems &amp; growth blueprints."
                description="Structured paid acquisition, search architecture, and creative engines designed for compounding ROI."
              />
              {limit && (
                <Button
                  to="/work"
                  variant="darkOutline"
                  className="shrink-0"
                >
                  All Case Studies
                  <FiArrowUpRight className="w-4 h-4" />
                </Button>
              )}
            </div>
          </Reveal>
        )}

        {showFilters && (
          <div className="flex flex-wrap gap-2 mb-10">
            {categories.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full px-4 py-2 text-xs font-medium transition-colors ${
                    active
                      ? 'bg-brand text-white'
                      : 'bg-canvas-charcoal text-stone-300 border border-line-dark hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        )}

        {/* Asymmetric featured lead card on Home */}
        {featured && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5 }}
            className="mb-6"
          >
            <Link
              to={`/work/${featured.slug}`}
              className="group grid grid-cols-1 lg:grid-cols-12 rounded-2xl border border-line-dark bg-canvas-charcoal overflow-hidden hover:border-stone-600 transition-colors"
            >
              <div className="lg:col-span-7 aspect-[16/10] lg:aspect-auto overflow-hidden bg-stone-900">
                <img
                  src={featured.image}
                  alt={featured.imageAlt}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>

              <div className="lg:col-span-5 p-7 sm:p-9 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-xs text-stone-400 mb-4">
                    <span className="font-semibold uppercase tracking-wider text-red-400">
                      {featured.client}
                    </span>
                    <span>{featured.industry}</span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-bold text-white group-hover:text-stone-200 transition-colors">
                    {featured.headline}
                  </h3>
                  <p className="mt-3 text-[15px] text-stone-400 leading-[1.65]">
                    {featured.summary}
                  </p>

                  <div className="mt-6 grid grid-cols-3 gap-3 pt-6 border-t border-line-dark">
                    {featured.metrics.map((metric) => (
                      <div key={metric.label}>
                        <p className="font-display text-xl font-bold text-white">
                          {metric.value}
                        </p>
                        <p className="text-[11px] text-stone-400 mt-0.5">
                          {metric.label}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-5 border-t border-line-dark flex items-center justify-between">
                  <span className="text-xs text-stone-400">
                    {featured.channels.join(' • ')}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-white group-hover:text-red-400 transition-colors">
                    Read Breakdown
                    <FiArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </Link>
          </motion.div>
        )}

        {/* Secondary / archive 2-column grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {rest.map((study, index) => (
            <motion.div
              key={study.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: index * 0.07 }}
            >
              <Link
                to={`/work/${study.slug}`}
                className="group rounded-2xl border border-line-dark bg-canvas-charcoal overflow-hidden flex flex-col justify-between h-full hover:border-stone-600 transition-colors"
              >
                <div>
                  <div className="aspect-[16/10] overflow-hidden bg-stone-900">
                    <img
                      src={study.image}
                      alt={study.imageAlt}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>

                  <div className="p-6 sm:p-7">
                    <div className="flex items-center justify-between text-xs text-stone-400 mb-3">
                      <span className="font-semibold uppercase tracking-wider text-red-400">
                        {study.client}
                      </span>
                      <span>{study.industry}</span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-stone-200 transition-colors">
                      {study.headline}
                    </h3>
                    <p className="mt-2.5 text-[15px] text-stone-400 leading-[1.6]">
                      {study.summary}
                    </p>
                  </div>
                </div>

                <div className="px-6 sm:px-7 pb-6 sm:pb-7">
                  <div className="pt-5 border-t border-line-dark flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      {study.metrics.slice(0, 2).map((metric) => (
                        <div key={metric.label}>
                          <span className="font-display text-sm font-bold text-white">
                            {metric.value}
                          </span>{' '}
                          <span className="text-xs text-stone-400">
                            {metric.label}
                          </span>
                        </div>
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-white group-hover:text-red-400 transition-colors shrink-0">
                      Read
                      <FiArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
