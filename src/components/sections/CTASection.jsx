import { FiArrowUpRight } from 'react-icons/fi';
import { siteConfig } from '../../data/siteConfig';
import Container from '../ui/Container';
import Button from '../ui/Button';

export default function CTASection({
  eyebrow = 'Ready to Start',
  title = 'Let’s build a marketing plan that brings real sales.',
  description = 'Share your goals and current website or social pages. We’ll review everything and send simple steps to improve results within 48 hours.',
}) {
  return (
    <section className="bg-brand text-white py-14 sm:py-20 border-t border-brand-hover">
      <Container>
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-7 sm:gap-8">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-white/75">
              {eyebrow}
            </p>
            <h2 className="text-2xl sm:text-4xl lg:text-[2.75rem] font-bold text-white leading-[1.1] tracking-[-0.03em]">
              {title}
            </h2>
            <p className="text-[15px] sm:text-base text-white/85 leading-[1.65]">
              {description}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <Button
              to="/contact"
              variant="light"
              className="w-full sm:w-auto px-7 py-3.5"
            >
              Get a Free Marketing Review
              <FiArrowUpRight className="w-4 h-4" />
            </Button>
            <Button
              href={siteConfig.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="lightOutline"
              className="w-full sm:w-auto px-7 py-3.5"
            >
              Chat on WhatsApp
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
