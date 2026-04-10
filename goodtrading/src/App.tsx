import { useState } from "react";
import HeroSection from "./components/HeroSection";
import ProblemSection from "./components/ProblemSection";
import RevelationSection from "./components/RevelationSection";
import DemoSection from "./components/DemoSection";
import OfferSection from "./components/OfferSection";
import AuthoritySection from "./components/AuthoritySection";
import TestimonialsSection from "./components/TestimonialsSection";
import FinalCTASection from "./components/FinalCTASection";
import ContactModal from "./components/ContactModal";

function SectionDivider() {
  return <div style={{ height: 1, background: "#141414", width: "100%" }} />;
}

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const handleCTA = () => setModalOpen(true);

  return (
    <div style={{ background: "#0a0a0a", minHeight: "100vh" }}>
      <HeroSection onCTA={handleCTA} />
      <SectionDivider />
      <ProblemSection />
      <SectionDivider />
      <RevelationSection />
      <SectionDivider />
      <DemoSection />
      <SectionDivider />
      <OfferSection onCTA={handleCTA} />
      <SectionDivider />
      <AuthoritySection />
      <SectionDivider />
      <TestimonialsSection />
      <SectionDivider />
      <FinalCTASection onCTA={handleCTA} />
      <ContactModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
}
