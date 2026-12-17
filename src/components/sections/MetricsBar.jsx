import Container from '../ui/Container';
import { agencyMetrics } from '../../data/process';
import Reveal from '../ui/Reveal';

export default function MetricsBar() {
  return (
    <section className="bg-brand text-white py-12 border-y border-brand-hover">
      <Container>
        <Reveal>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {agencyMetrics.map((metric) => (
              <div key={metric.label} className="space-y-1">
                <p className="font-display text-3xl sm:text-4xl font-extrabold text-white">
                  {metric.value}
                </p>
                <p className="text-xs sm:text-sm uppercase tracking-wider text-white/80">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
