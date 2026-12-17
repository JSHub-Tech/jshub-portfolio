import { FiArrowUpRight } from 'react-icons/fi';
import Container from '../ui/Container';
import Button from '../ui/Button';
import Reveal from '../ui/Reveal';

export default function CTASection({
  eyebrow = 'Ready to Start',
  title = 'Let’s build a marketing engine you can measure.',
  description = 'Share your goals and current channels. We’ll review your funnel and send back clear, actionable recommendations within 48 hours.',
}) {
  return (
    <section className="pb-20 sm:pb-24">
      <Container>
        <Reveal>
          <div className="rounded-2xl bg-canvas-dark text-white px-7 py-12 sm:px-14 sm:py-16 flex flex-col lg:flex-row lg:items-center justify-between gap-8 border border-line-dark">
            <div className="max-w-xl space-y-3">
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-red-400">
                {eyebrow}
              </p>
              <h2 className="text-2xl sm:text-4xl font-bold text-white leading-[1.12]">
                {title}
              </h2>
              <p className="text-[15px] sm:text-base text-stone-400 leading-[1.65]">
                {description}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <Button to="/contact" variant="brand" className="px-7 py-3.5">
                Book a Growth Audit
                <FiArrowUpRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
