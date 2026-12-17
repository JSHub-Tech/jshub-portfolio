import SEO from '../components/seo/SEO';
import { siteConfig } from '../data/siteConfig';
import Container from '../components/ui/Container';
import SectionHeader from '../components/ui/SectionHeader';

const clauses = [
  {
    heading: '1. Acceptance of Terms',
    body: `By accessing ${siteConfig.domain}, you agree to be bound by these Terms of Service and applicable laws. If you do not agree with any part of these terms, please refrain from using this website.`,
  },
  {
    heading: '2. Scope of Website & Services',
    body: 'Information presented on this website—including service descriptions, case study blueprints, and projected outcomes—is for informational purposes. Specific deliverables, timelines, and pricing for client engagements are governed by a separate written Statement of Work (SOW) or service agreement.',
  },
  {
    heading: '3. Intellectual Property',
    body: 'All branding, logos, copy, and layout assets on this site remain the intellectual property of JSHub Digital Marketing Agency unless otherwise noted. Clients retain full ownership of their own ad accounts and final paid campaign deliverables as outlined in their service agreement.',
  },
  {
    heading: '4. Marketing Performance Disclaimer',
    body: 'While we apply proven performance marketing, SEO, and creative frameworks, digital advertising and search rankings depend on market conditions, budgets, product-market fit, and platform algorithms. Past campaign metrics or sample blueprints do not guarantee identical future results.',
  },
  {
    heading: '5. Limitation of Liability',
    body: 'JSHub shall not be liable for any indirect, incidental, or consequential damages arising from your use of this website or reliance on informational content published here.',
  },
  {
    heading: '6. Contact',
    body: `Questions regarding these terms may be sent to ${siteConfig.email}.`,
  },
];

export default function TermsPage() {
  return (
    <>
      <SEO
        title="Terms of Service"
        description="Read the website Terms of Service for JSHub Digital Marketing Agency."
        path="/terms"
      />
      <section className="py-12 sm:py-20">
      <Container>
        <div className="max-w-3xl">
          <SectionHeader
            eyebrow="Legal"
            title="Terms of Service"
            description="Last updated: December 2026"
            className="mb-8 sm:mb-12"
          />

          <div className="space-y-6 sm:space-y-8 rounded-2xl sm:rounded-3xl bg-white border border-stone-200 p-5 sm:p-8 lg:p-10 break-words">
            {clauses.map((clause) => (
              <div key={clause.heading} className="space-y-2">
                <h2 className="text-lg font-bold text-ink">{clause.heading}</h2>
                <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                  {clause.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
    </>
  );
}
