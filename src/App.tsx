import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ScrollToTop from "@/components/ScrollToTop";
import { LoadingScreen } from "@/components/LoadingScreen";
import Home from "@/pages/Home";
import About from "@/pages/About";
import Services from "@/pages/Services";
import IntelligentInfrastructure from "@/pages/services/IntelligentInfrastructure";
import EnergyIntelligence from "@/pages/services/EnergyIntelligence";
import AssetAssurance from "@/pages/services/AssetAssurance";
import SecuritySafety from "@/pages/services/SecuritySafety";
import Projects from "@/pages/Projects";
import ResidentialProjects from "@/pages/projects/Residential";
import CommercialProjects from "@/pages/projects/Commercial";
import IndustrialProjects from "@/pages/projects/Industrial";
import Contact from "@/pages/Contact";
import WhyUsPage from "@/pages/WhyUs";
import PrivacyPolicy from "@/pages/PrivacyPolicy";
import Terms from "@/pages/Terms";
import Gallery from "@/pages/Gallery";

export function App() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      {loading && <LoadingScreen onReady={() => setLoading(false)} />}
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/residential" element={<ResidentialProjects />} />
          <Route path="/projects/commercial" element={<CommercialProjects />} />
          <Route path="/projects/industrial" element={<IndustrialProjects />} />
          <Route path="/services/intelligent-infrastructure" element={<IntelligentInfrastructure />} />
          <Route path="/services/energy-intelligence" element={<EnergyIntelligence />} />
          <Route path="/services/asset-assurance" element={<AssetAssurance />} />
          <Route path="/services/security-safety" element={<SecuritySafety />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/why-us" element={<WhyUsPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/gallery" element={<Gallery />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}