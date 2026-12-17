import { motion } from 'framer-motion';
import { FiArrowUpRight, FiArrowDown } from 'react-icons/fi';
import Container from '../ui/Container';
import Button from '../ui/Button';

export default function HeroSection() {
  return (
    <section className="pt-10 pb-14 sm:pt-16 sm:pb-20 border-b border-line-light">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left editorial typography */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 space-y-7"
          >
            <div className="inline-flex items-center gap-2.5 text-xs font-medium uppercase tracking-[0.16em] text-ink-muted">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand opacity-70" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-brand" />
              </span>
              Digital Marketing Studio • Accepting New Partners
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-[4.6rem] font-bold text-ink leading-[0.98] tracking-[-0.035em]">
              We turn brand attention into{' '}
              <span className="font-serif italic font-normal text-brand">
                measurable revenue.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-ink-muted leading-[1.65] max-w-xl">
              JSHub is a creative-led digital marketing agency. We pair
              thumb-stopping campaign production with disciplined paid media,
              SEO, and conversion web design built for modern brands.
            </p>

            <div className="flex flex-col sm:flex-row gap-3.5 pt-2">
              <Button to="/contact" variant="brand" className="px-7 py-3.5">
                Book a Free Growth Audit
                <FiArrowUpRight className="w-4 h-4" />
              </Button>
              <Button to="/work" variant="secondary" className="px-7 py-3.5">
                View Campaign Work
              </Button>
            </div>
          </motion.div>

          {/* Right bespoke studio visual */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <figure className="rounded-2xl overflow-hidden bg-canvas-sand border border-line-light">
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src="/images/hero-studio.jpg"
                  alt="Editorial studio composition representing JSHub digital marketing and creative direction"
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="px-5 py-3.5 bg-white border-t border-line-light flex items-center justify-between text-xs text-ink-muted">
                <span>Creative Systems &amp; Paid Acquisition</span>
                <span className="font-medium text-ink">Lahore — Global</span>
              </figcaption>
            </figure>
          </motion.div>
        </div>

        {/* Bottom hairline anchor bar */}
        <div className="mt-14 pt-6 border-t border-line-light flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-ink-muted">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span>Paid Social &amp; Search</span>
            <span className="text-line-light" aria-hidden="true">/</span>
            <span>Short-Form Video &amp; Brand</span>
            <span className="text-line-light" aria-hidden="true">/</span>
            <span>SEO &amp; Conversion Funnels</span>
          </div>
          <a
            href="#capabilities"
            className="inline-flex items-center gap-1.5 font-medium text-ink hover:text-brand transition-colors"
          >
            Scroll to explore
            <FiArrowDown className="w-3.5 h-3.5" />
          </a>
        </div>
      </Container>
    </section>
  );
}
