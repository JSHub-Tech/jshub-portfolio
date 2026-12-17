import { motion } from 'framer-motion';
import { FiArrowUpRight, FiArrowDown } from 'react-icons/fi';
import Container from '../ui/Container';
import Button from '../ui/Button';

const heroPillars = [
  { label: 'Paid Ads', value: 'Meta, Google & TikTok Ads' },
  { label: 'Creative', value: 'Reels, UGC & Brand Design' },
  { label: 'Websites & Emails', value: 'SEO, Landing Pages & Email' },
];

export default function HeroSection() {
  return (
    <section className="pt-8 pb-10 sm:pt-12 sm:pb-14 lg:pt-14 lg:pb-16 border-b border-line-light">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-center">
          {/* Left editorial typography + balanced pillars */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 flex flex-col justify-between space-y-6 sm:space-y-8"
          >
            <div className="space-y-5 sm:space-y-6">
              <div className="inline-flex items-center gap-2 text-[11px] sm:text-xs font-medium uppercase tracking-[0.12em] sm:tracking-[0.16em] text-ink-muted">
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand opacity-70" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-brand" />
                </span>
                <span>Digital Marketing Studio • Accepting New Partners</span>
              </div>

              <h1 className="text-[2.25rem] sm:text-5xl md:text-6xl xl:text-[4.65rem] font-bold text-ink leading-[1.02] sm:leading-[0.98] tracking-[-0.035em]">
                We turn brand attention into{' '}
                <span className="font-serif italic font-normal text-brand">
                  measurable revenue.
                </span>
              </h1>

              <p className="text-[15px] sm:text-lg text-ink-muted leading-[1.65] max-w-2xl">
                JSHub is a creative-led digital marketing agency. We pair
                thumb-stopping campaign production with disciplined paid media,
                SEO, and conversion web design built for modern brands.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <Button
                  to="/contact"
                  variant="brand"
                  className="w-full sm:w-auto px-7 py-3.5"
                >
                  Get a Free Marketing Review
                  <FiArrowUpRight className="w-4 h-4" />
                </Button>
                <Button
                  to="/services"
                  variant="secondary"
                  className="w-full sm:w-auto px-7 py-3.5"
                >
                  Explore Services
                </Button>
              </div>
            </div>

            {/* Structured 3-column capability strip inside Hero left */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5 pt-6 sm:pt-7 border-t border-line-light">
              {heroPillars.map((pillar) => (
                <div key={pillar.label}>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand">
                    {pillar.label}
                  </p>
                  <p className="mt-1 text-sm font-medium text-ink">
                    {pillar.value}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right bespoke studio visual: landscape on mobile/tablet, taller 10/11 on desktop */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <figure className="rounded-2xl overflow-hidden bg-canvas-sand border border-line-light">
              <div className="aspect-[4/3] sm:aspect-[16/10] lg:aspect-[10/11] overflow-hidden">
                <img
                  src="/images/hero-studio.jpg"
                  alt="Editorial studio composition representing JSHub digital marketing and creative direction"
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="px-4 sm:px-5 py-3.5 bg-white border-t border-line-light flex items-center justify-between gap-3 text-xs text-ink-muted">
                <span>Ad Creative &amp; Paid Campaigns</span>
                <a
                  href="#capabilities"
                  className="inline-flex items-center gap-1 font-medium text-ink hover:text-brand transition-colors shrink-0"
                >
                  Explore
                  <FiArrowDown className="w-3.5 h-3.5" />
                </a>
              </figcaption>
            </figure>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
