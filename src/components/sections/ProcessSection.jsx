import { motion } from 'framer-motion';
import { processSteps } from '../../data/process';
import Container from '../ui/Container';
import SectionHeader from '../ui/SectionHeader';

export default function ProcessSection() {
  return (
    <section className="py-14 sm:py-20 lg:py-24 border-b border-line-light">
      <Container>
        <SectionHeader
          layout="split"
          eyebrow="02 / How We Work"
          title="A simple step-by-step plan from review to growth."
          description="No long onboarding or confusing timelines. Four clear steps focused on getting results week by week."
          className="mb-10 sm:mb-12"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {processSteps.map((item, idx) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className="rounded-2xl bg-white border border-line-light p-6 sm:p-7 flex flex-col justify-between space-y-5 sm:space-y-6"
            >
              <div className="flex items-center gap-3">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-ink text-white font-display text-xs font-bold shrink-0">
                  {item.step}
                </span>
                <span className="h-[1px] flex-1 bg-line-light" />
              </div>

              <div className="space-y-2">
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
