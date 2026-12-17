import SEO from '../components/seo/SEO';
import { services } from '../data/services';
import { siteConfig } from '../data/siteConfig';
import Container from '../components/ui/Container';
import SectionHeader from '../components/ui/SectionHeader';
import ServicesGrid from '../components/sections/ServicesGrid';
import ProcessSection from '../components/sections/ProcessSection';
import CTASection from '../components/sections/CTASection';

const servicesSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteConfig.domain}/` },
        { '@type': 'ListItem', position: 2, name: 'Services', item: `${siteConfig.domain}/services` },
      ],
    },
    {
      '@type': 'Service',
      serviceType: 'Digital Marketing Services',
      provider: {
        '@type': 'Organization',
        name: siteConfig.legalName,
        url: siteConfig.domain,
      },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'JSHub Digital Marketing Services',
        itemListElement: services.map((s) => ({
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: s.title,
            description: s.shortDescription,
          },
        })),
      },
    },
  ],
};

export default function ServicesPage() {
  return (
    <>
      <SEO
        title="Digital Marketing Services"
        description="Explore JSHub services: paid ads on Meta, Google & TikTok, short-form video, SEO, brand design, high-converting websites, and email marketing."
        path="/services"
        keywords="digital marketing services, Meta ads management, Google search SEO, social media agency, landing page design"
        schema={servicesSchema}
      />
      <section className="py-12 sm:py-16 border-b border-line-light bg-white">
        <Container>
          <SectionHeader
            layout="split"
            eyebrow="Our Services"
            title="Everything you need to market your business, in one place."
            description="From paid ads and short-form video to Google search and high-converting websites—start with one project or a monthly plan."
          />
        </Container>
      </section>

      <ServicesGrid detailed />
      <div className="bg-white border-t border-line-light">
        <ProcessSection />
      </div>
      <CTASection
        title="Not sure where to start first?"
        description="Request a free 48-hour marketing review. We’ll look at your website, social pages, and ads and show you the fastest way to get results."
      />
    </>
  );
}
