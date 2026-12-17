import Container from '../components/ui/Container';
import SectionHeader from '../components/ui/SectionHeader';
import WorkShowcase from '../components/sections/WorkShowcase';
import CTASection from '../components/sections/CTASection';

export default function WorkPage() {
  return (
    <>
      <section className="pt-16 pb-12 border-b border-stone-200/80">
        <Container>
          <SectionHeader
            eyebrow="Portfolio & Blueprints"
            title="How we structure campaigns that scale."
            description="Explore our campaign architectures across paid social, search SEO, brand launches, and e-commerce retention."
          />
        </Container>
      </section>

      <WorkShowcase showFilters showHeader={false} />
      <CTASection />
    </>
  );
}
