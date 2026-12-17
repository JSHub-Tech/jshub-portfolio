import SEO from '../components/seo/SEO';
import { agencyValues } from '../data/process';
import { siteConfig } from '../data/siteConfig';
import Container from '../components/ui/Container';
import SectionHeader from '../components/ui/SectionHeader';
import MetricsBar from '../components/sections/MetricsBar';
import ProcessSection from '../components/sections/ProcessSection';
import CTASection from '../components/sections/CTASection';

const aboutSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteConfig.domain}/` },
    { '@type': 'ListItem', position: 2, name: 'About', item: `${siteConfig.domain}/about` },
  ],
};

export default function AboutPage() {
  return (
    <>
      <SEO
        title="About Us"
        description="Meet JSHub—a Lahore-based digital marketing agency working directly with growing brands worldwide on paid ads, content, SEO, and web design."
        path="/about"
        keywords="about JSHub, digital marketing agency Lahore, marketing partner, transparent ad agency"
        schema={aboutSchema}
      />
      <section className="py-12 sm:py-16 border-b border-line-light bg-white">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-7">
              <SectionHeader
                eyebrow="About JSHub"
                title="A lean digital marketing agency built for clarity and speed."
              />
            </div>
            <div className="lg:col-span-5 space-y-4 text-[15px] sm:text-base text-ink-muted leading-relaxed">
              <p>
                Most agencies lock you into long contracts, send confusing reports,
                and pass your work to inexperienced staff. We started JSHub to offer
                a better option: experienced marketers and designers working directly
                alongside your team.
              </p>
              <p>
                Based in Lahore and working with growing brands worldwide, we bring
                paid ads, content creation, Google search, and website design together
                into one clear plan.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <MetricsBar />

      <section className="py-14 sm:py-20 lg:py-24 bg-white border-b border-line-light">
        <Container>
          <SectionHeader
            eyebrow="Our Principles"
            title="What guides every campaign we run."
            className="mb-10 sm:mb-12"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            {agencyValues.map((value) => (
              <div
                key={value.title}
                className="rounded-2xl bg-canvas border border-line-light p-6 sm:p-7 space-y-3"
              >
                <h3 className="text-lg font-bold text-ink">{value.title}</h3>
                <p className="text-sm sm:text-[15px] text-ink-muted leading-relaxed">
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
