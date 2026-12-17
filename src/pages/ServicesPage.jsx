import Container from '../components/ui/Container';
import SectionHeader from '../components/ui/SectionHeader';
import ServicesGrid from '../components/sections/ServicesGrid';
import ProcessSection from '../components/sections/ProcessSection';
import CTASection from '../components/sections/CTASection';

export default function ServicesPage() {
  return (
    <>
      <section className="pt-16 pb-12 border-b border-stone-200/80 bg-white">
        <Container>
          <SectionHeader
            eyebrow="Our Capabilities"
            title="Full-funnel digital marketing, built under one roof."
            description="From paid customer acquisition and short-form video to SEO and conversion landing pages—choose a focused sprint or an integrated growth retainer."
          />
        </Container>
      </section>

      <ServicesGrid detailed />
      <div className="bg-white border-t border-stone-200/80">
        <ProcessSection />
      </div>
      <CTASection
        title="Not sure which channel to prioritize first?"
        description="Book a free 48-hour funnel audit. We’ll review your ad account, website, and positioning and tell you where the fastest ROI is."
      />
    </>
  );
}
