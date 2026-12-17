import SEO from '../components/seo/SEO';
import { siteConfig } from '../data/siteConfig';
import Container from '../components/ui/Container';
import SectionHeader from '../components/ui/SectionHeader';
import ContactForm from '../components/sections/ContactForm';
import ContactInfoCards from '../components/sections/ContactInfoCards';
import FaqSection from '../components/sections/FaqSection';

const contactSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteConfig.domain}/` },
    { '@type': 'ListItem', position: 2, name: 'Contact', item: `${siteConfig.domain}/contact` },
  ],
};

export default function ContactPage() {
  return (
    <>
      <SEO
        title="Contact Us"
        description="Get in touch with JSHub for a free 48-hour marketing review, paid ads setup, social media, SEO, or website inquiry via form, email, or WhatsApp."
        path="/contact"
        keywords="contact JSHub, hire digital marketing agency, free marketing review, WhatsApp marketing agency"
        schema={contactSchema}
      />
      <section className="py-12 sm:py-16 border-b border-line-light bg-white">
        <Container>
          <SectionHeader
            layout="split"
            eyebrow="Contact Us"
            title="Let’s talk about your next growth milestone."
            description="Share your goals using the form below or message us directly on WhatsApp. We respond to all inquiries within one business day."
          />
        </Container>
      </section>

      <section className="py-12 sm:py-16 lg:py-20 border-b border-line-light">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <div className="lg:col-span-7">
              <ContactForm />
            </div>
            <div className="lg:col-span-5">
              <ContactInfoCards />
            </div>
          </div>
        </Container>
      </section>

      <FaqSection />
    </>
  );
}
