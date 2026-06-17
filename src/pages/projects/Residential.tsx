import { SectorPage } from "@/components/site/SectorPage";

export default function ResidentialProjects() {
  return (
    <SectorPage
      chip="Residential Sector"
      heading="Residential Sector Projects"
      subtext="Safe, modern electrical and smart-home solutions for homes, apartments and estates across Kenya"
      deliverHeading="What we deliver for residential clients"
      deliverables={[
        "New home wiring and lighting installations",
        "Smart home automation systems",
        "Solar PV and battery storage for homes",
        "Outdoor and landscape lighting",
        "Upgrades and renovations",
        "Emergency power systems (UPS, backup generators)",
        "Electric fencing for estates and gated communities",
        "CCTV and access control for homes",
      ]}
      projects={[
        {
          title: "Residential Energy Efficiency Audit",
          client: "Khaleel Homes",
          location: "Parklands, Nairobi",
          value: "KES 200,000",
          status: "Completed",
          scope:
            "Residential electrical and energy audit focusing on consumption analysis, system safety and efficiency improvement.",
          achievements: [
            "Detailed Energy Audit Report",
            "Power Quality Analysis Report",
            "Thermal Imaging Report",
            "Energy Saving Opportunities Register",
            "Implementation Roadmap with ROI Analysis",
          ],
        },
      ]}
      ctaLabel="Get a quote for your home"
      introImage={{ src: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1600&q=80", alt: "Modern residential apartment" }}
      secondaryImage={{ src: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?auto=format&fit=crop&w=1600&q=80", alt: "Home electrical wiring" }}
    />
  );
}
