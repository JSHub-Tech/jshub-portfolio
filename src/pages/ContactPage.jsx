import Container from '../components/ui/Container';
import SectionHeader from '../components/ui/SectionHeader';
import ContactForm from '../components/sections/ContactForm';
import ContactInfoCards from '../components/sections/ContactInfoCards';
import FaqSection from '../components/sections/FaqSection';

export default function ContactPage() {
  return (
    <>
      <section className="pt-16 pb-12 border-b border-stone-200/80 bg-white">
        <Container>
          <SectionHeader
            eyebrow="Contact Us"
            title="Let’s talk about your next growth milestone."
            description="Share your goals using the form below or message us directly on WhatsApp. We respond to all inquiries within one business day."
          />
        </Container>
      </section>

      <section className="py-16 sm:py-20 border-b border-stone-200/80">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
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
