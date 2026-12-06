import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutBentoSection from './components/AboutBentoSection';
import MissionPillarsSection from './components/MissionPillarsSection';
import InitiativesGallerySection from './components/InitiativesGallerySection';
import CollaborationHubSection from './components/CollaborationHubSection';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAFBF9] text-[#0B131E]">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <AboutBentoSection />
        <MissionPillarsSection />
        <InitiativesGallerySection />
        <CollaborationHubSection />
      </main>
      <Footer />
    </div>
  );
}
