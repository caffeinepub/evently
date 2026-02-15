import { Navbar } from './components/marketing/Navbar';
import { HeroSection } from './components/marketing/HeroSection';
import { ProgramSection } from './components/marketing/ProgramSection';
import { FeaturesSection } from './components/marketing/FeaturesSection';
import { DownloadSection } from './components/marketing/DownloadSection';
import { PartnerProgramSection } from './components/marketing/PartnerProgramSection';
import { ContactSection } from './components/marketing/ContactSection';
import { Footer } from './components/marketing/Footer';
import { Toaster } from '@/components/ui/sonner';

function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <HeroSection />
        <ProgramSection />
        <FeaturesSection />
        <DownloadSection />
        <PartnerProgramSection />
        <ContactSection />
      </main>
      <Footer />
      <Toaster />
    </div>
  );
}

export default App;
