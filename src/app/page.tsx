import { CustomCursor } from '@/components/custom-cursor';
import { Navigation } from '@/components/navigation';
import { HeroSection } from '@/components/hero-section';
import { CoreCovenantSection } from '@/components/core-covenant-section';
import { PhilosophySection } from '@/components/philosophy-section';
import { CommunitySection } from '@/components/community-section';
import { EducationRoadmapSection } from '@/components/education-roadmap-section';
import { TestimonialsSection } from '@/components/testimonials-section';
import { Footer } from '@/components/footer';

export default function Page() {
  return (
    <>
      <CustomCursor />
      <Navigation />
      <main className="overflow-x-hidden">
        <HeroSection />
        <CoreCovenantSection />
        <PhilosophySection />
        <CommunitySection />
        <EducationRoadmapSection />
        <TestimonialsSection />
      </main>
      <Footer />
    </>
  );
}
