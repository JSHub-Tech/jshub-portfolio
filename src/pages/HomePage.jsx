import HeroSection from '../components/sections/HeroSection';
import ChannelMarquee from '../components/sections/ChannelMarquee';
import ServicesGrid from '../components/sections/ServicesGrid';
import WorkShowcase from '../components/sections/WorkShowcase';
import MetricsBar from '../components/sections/MetricsBar';
import ProcessSection from '../components/sections/ProcessSection';
import TestimonialsSection from '../components/sections/TestimonialsSection';
import FaqSection from '../components/sections/FaqSection';
import CTASection from '../components/sections/CTASection';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ChannelMarquee />
      <ServicesGrid />
      <WorkShowcase limit={3} />
      <MetricsBar />
      <ProcessSection />
      <TestimonialsSection />
      <FaqSection />
      <CTASection />
    </>
  );
}
