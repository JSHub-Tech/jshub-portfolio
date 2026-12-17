import { FiArrowUpRight } from 'react-icons/fi';
import Container from '../ui/Container';
import Button from '../ui/Button';
import Reveal from '../ui/Reveal';

export default function CTASection({
  eyebrow = 'Ready to Grow?',
  title = 'Let’s build a marketing engine you can actually measure.',
  description = 'Tell us about your brand and goals. We’ll review your current funnel and share clear recommendations within 48 hours.',
}) {
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-canvas-dark text-white px-7 py-12 sm:px-14 sm:py-16 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-brand/30 blur-3xl"
            />
            <div className="relative z-10 max-w-xl space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-red-400">
                {eyebrow}
              </p>
              <h2 className="text-2xl sm:text-4xl font-bold text-white leading-tight">
                {title}
              </h2>
              <p className="text-sm sm:text-base text-stone-300 leading-relaxed">
                {description}
              </p>
            </div>

            <div className="relative z-10 flex flex-col sm:flex-row gap-3 shrink-0">
              <Button to="/contact" variant="brand" className="px-7 py-3.5">
                Start a Conversation
                <FiArrowUpRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
