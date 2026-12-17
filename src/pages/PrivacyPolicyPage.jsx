import { siteConfig } from '../data/siteConfig';
import Container from '../components/ui/Container';
import SectionHeader from '../components/ui/SectionHeader';

const sections = [
  {
    heading: '1. Information We Collect',
    body: 'When you contact JSHub Digital Marketing Agency via email, WhatsApp, or our inquiry form, you may provide personal or business details such as your name, email address, company name, website URL, and project requirements. We only collect information you voluntarily share with us.',
  },
  {
    heading: '2. How We Use Your Information',
    body: 'We use the information you provide solely to respond to your inquiry, prepare campaign proposals or audits, communicate regarding ongoing services, and improve our website experience. We never sell or rent your personal data to third parties.',
  },
  {
    heading: '3. Analytics & Cookies',
    body: 'This website may use privacy-friendly or standard web analytics and advertising pixels (such as Google Analytics or Meta Pixel) only if configured for performance measurement. You can control or disable cookies at any time through your browser settings.',
  },
  {
    heading: '4. Third-Party Links & Services',
    body: 'Our site contains links to external platforms such as WhatsApp, LinkedIn, Instagram, YouTube, and X. When you interact with those platforms, their respective privacy policies govern your data.',
  },
  {
    heading: '5. Data Retention & Your Rights',
    body: 'You may request access to, correction of, or deletion of any inquiry correspondence we hold by emailing us directly. We retain project communications only as long as necessary to serve our clients or satisfy legal obligations.',
  },
  {
    heading: '6. Contact Us',
    body: `If you have questions about this Privacy Policy or how your data is handled, please contact us at ${siteConfig.email}.`,
  },
];

export default function PrivacyPolicyPage() {
  return (
    <section className="py-16 sm:py-24">
      <Container>
        <div className="max-w-3xl">
          <SectionHeader
            eyebrow="Legal"
            title="Privacy Policy"
            description="Last updated: December 2026"
            className="mb-12"
          />

          <div className="space-y-8 rounded-3xl bg-white border border-stone-200 p-7 sm:p-10">
            <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
              {siteConfig.legalName} (“JSHub”, “we”, “our”) respects your privacy
              and is committed to protecting the information you share when
              visiting {siteConfig.domain}.
            </p>

            {sections.map((section) => (
              <div key={section.heading} className="space-y-2">
                <h2 className="text-lg font-bold text-ink">{section.heading}</h2>
                <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                  {section.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
