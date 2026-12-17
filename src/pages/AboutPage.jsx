import { agencyValues } from '../data/process';
import Container from '../components/ui/Container';
import SectionHeader from '../components/ui/SectionHeader';
import MetricsBar from '../components/sections/MetricsBar';
import ProcessSection from '../components/sections/ProcessSection';
import CTASection from '../components/sections/CTASection';

export default function AboutPage() {
  return (
    <>
      <section className="pt-16 pb-16 border-b border-stone-200/80 bg-white">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7">
              <SectionHeader
                eyebrow="About JSHub"
                title="A lean digital marketing agency built for clarity and speed."
              />
            </div>
            <div className="lg:col-span-5 space-y-4 text-base text-ink-muted leading-relaxed">
              <p>
                Most agencies hide behind bloated retainers, vague reports, and
                hand-offs to junior generalists. We started JSHub to offer a sharper
                alternative: senior creative and performance execution working
                directly alongside your team.
              </p>
              <p>
                Based in Lahore and partnering with ambitious brands worldwide, we
                combine paid media, content production, SEO, and conversion web
                design into one cohesive growth system.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <MetricsBar />

      <section className="py-20 sm:py-24 bg-white border-b border-stone-200/80">
        <Container>
          <SectionHeader
            eyebrow="Our Principles"
            title="What guides every campaign we run."
            className="mb-12"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {agencyValues.map((value) => (
              <div
                key={value.title}
                className="rounded-2xl bg-canvas border border-stone-200/90 p-7 space-y-3"
              >
                <h3 className="text-lg font-bold text-ink">{value.title}</h3>
                <p className="text-sm text-ink-muted leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <ProcessSection />
      <CTASection />
    </>
  );
}
