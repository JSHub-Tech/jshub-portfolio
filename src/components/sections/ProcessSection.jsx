import { motion } from 'framer-motion';
import { processSteps } from '../../data/process';
import Container from '../ui/Container';
import SectionHeader from '../ui/SectionHeader';
import Reveal from '../ui/Reveal';

export default function ProcessSection() {
  return (
    <section className="py-20 sm:py-24">
      <Container>
        <Reveal>
          <SectionHeader
            eyebrow="How We Work"
            title="A clear process from"
            highlight="audit to scale."
            description="No bloated onboarding or vague timelines. Just disciplined execution built around weekly growth sprints."
            className="mb-12"
          />
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {processSteps.map((item, idx) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              whileHover={{ y: -4 }}
              className="rounded-3xl bg-white border border-stone-200/90 p-7 flex flex-col justify-between space-y-6 hover:border-ink/30 transition-colors"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-canvas-dark text-white font-display text-xs font-bold">
                  {item.step}
                </span>
                <span className="h-[1px] flex-1 ml-4 bg-stone-200" />
              </div>
              <div className="space-y-2">
                <h3 className="text-lg font-bold text-ink">{item.title}</h3>
                <p className="text-sm text-ink-muted leading-relaxed">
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
