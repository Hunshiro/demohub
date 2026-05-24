import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import HeroSection from "../components/sections/HeroSection";
import ExamPathsSection from "../components/sections/ExamPathsSection";
import FeaturesSection from "../components/sections/FeaturesSection";
import TestimonialsSection from "../components/sections/TestimonialsSection";

function LandingPage() {
  return (
    <div className="bg-background font-body text-on-surface selection:bg-primary/20">
      <Navbar />
      <main>
        <HeroSection />
        <ExamPathsSection />
        <FeaturesSection />
        <TestimonialsSection />
      </main>
      <Footer />
    </div>
  );
}

export default LandingPage;
