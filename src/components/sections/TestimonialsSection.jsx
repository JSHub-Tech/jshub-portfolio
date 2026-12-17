import { motion } from 'framer-motion';
import { testimonials } from '../../data/testimonials';
import Container from '../ui/Container';
import SectionHeader from '../ui/SectionHeader';
import Reveal from '../ui/Reveal';

export default function TestimonialsSection() {
  return (
    <section className="py-20 sm:py-24 bg-canvas-sand border-y border-stone-300/70">
      <Container>
        <Reveal>
          <SectionHeader
            eyebrow="Client Perspective"
            title="Built on clarity, speed, and"
            highlight="accountability."
            className="mb-12"
          />
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((item, idx) => (
            <motion.blockquote
              key={item.author}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="rounded-3xl bg-white border border-stone-200 p-7 flex flex-col justify-between shadow-sm"
            >
              <div>
                <span className="font-serif text-5xl leading-none text-brand select-none block mb-2">
                  “
                </span>
                <p className="text-sm sm:text-base text-ink leading-relaxed">
                  {item.quote}
                </p>
              </div>
              <footer className="mt-6 pt-5 border-t border-stone-100">
                <p className="text-sm font-semibold text-ink">{item.author}</p>
                <p className="text-xs text-ink-muted mt-0.5">{item.role}</p>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </Container>
    </section>
  );
}
