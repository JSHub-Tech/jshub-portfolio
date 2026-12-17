import { motion } from 'framer-motion';
import { processSteps } from '../../data/process';
import Container from '../ui/Container';
import SectionHeader from '../ui/SectionHeader';
import Reveal from '../ui/Reveal';

export default function ProcessSection() {
  return (
    <section className="py-20 sm:py-28 border-b border-line-light">
      <Container>
        <Reveal>
          <SectionHeader
            eyebrow="03 / How We Work"
            title="A disciplined cadence from audit to scale."
            description="No bloated onboarding or vague timelines. Four focused stages built around weekly performance sprints."
            className="mb-14"
          />
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-line-light">
          {processSteps.map((item, idx) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: idx * 0.07 }}
              className="pt-8 pb-6 sm:pr-8 border-b sm:border-b-0 border-line-light flex flex-col justify-between space-y-6"
            >
              <div className="flex items-center gap-3">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-ink text-white font-display text-xs font-bold">
                  {item.step}
                </span>
                <span className="h-[1px] flex-1 bg-line-light hidden lg:block" />
              </div>

              <div className="space-y-2.5">
                <h3 className="text-lg font-bold text-ink">{item.title}</h3>
                <p className="text-[15px] text-ink-muted leading-[1.6]">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
