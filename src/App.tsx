import { HeroSection } from './components/HeroSection';
import { SocialProof } from './components/SocialProof';
import { SelectedWork } from './components/SelectedWork';
import { ProcessSection } from './components/ProcessSection';
import { AboutSection } from './components/AboutSection';
import { ExperienceTimeline } from './components/ExperienceTimeline';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { Toaster } from './components/ui/sonner';

export default function App() {
  return (
    <div className="min-h-screen bg-[#050505] overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <SocialProof />
      <SelectedWork />
      <ProcessSection />
      <AboutSection />
      <ExperienceTimeline />
      <Footer />
      <Toaster position="top-right" theme="dark" />
    </div>
  );
}