import Container from '../ui/Container';
import { operatingStandards } from '../../data/process';
import Reveal from '../ui/Reveal';

export default function MetricsBar() {
  return (
    <section className="bg-canvas-sand border-y border-line-light py-16 sm:py-20">
      <Container>
        <Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-stone-300/80">
            {operatingStandards.map((item, idx) => (
              <div
                key={item.label}
                className={`py-6 md:py-0 ${
                  idx === 0
                    ? 'md:pr-8'
                    : idx === 1
                    ? 'md:px-8'
                    : 'md:pl-8'
                }`}
              >
                <p className="text-xs font-medium uppercase tracking-[0.16em] text-brand mb-3">
                  {item.label}
                </p>
                <h3 className="font-display text-xl font-bold text-ink mb-2">
                  {item.title}
                </h3>
                <p className="text-[15px] text-ink-muted leading-[1.6]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
