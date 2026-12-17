import SEO from '../components/seo/SEO';
import { faqs } from '../data/testimonials';
import HeroSection from '../components/sections/HeroSection';
import ChannelMarquee from '../components/sections/ChannelMarquee';
import ServicesGrid from '../components/sections/ServicesGrid';
import MetricsBar from '../components/sections/MetricsBar';
import ProcessSection from '../components/sections/ProcessSection';
import TestimonialsSection from '../components/sections/TestimonialsSection';
import FaqSection from '../components/sections/FaqSection';
import CTASection from '../components/sections/CTASection';

const homeSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.answer,
    },
  })),
};

export default function HomePage() {
  return (
    <>
      <SEO
        description="JSHub is a digital marketing agency helping businesses grow with Meta, Google & TikTok ads, short-form video, SEO, and high-converting websites."
        path="/"
        keywords="digital marketing agency, paid ads, Meta ads, Google ads, social media marketing, SEO, web design, JSHub, Lahore"
        schema={homeSchema}
      />
      <HeroSection />
      <ChannelMarquee />
      <ServicesGrid />
      <MetricsBar />
      <ProcessSection />
      <TestimonialsSection />
      <FaqSection />
      <CTASection />
    </>
  );
}
