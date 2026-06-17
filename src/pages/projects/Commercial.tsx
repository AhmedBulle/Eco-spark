import { SectorPage } from "@/components/site/SectorPage";

export default function CommercialProjects() {
  return (
    <SectorPage
      chip="Commercial Sector"
      heading="Commercial Sector Projects"
      subtext="End-to-end electrical, lighting, CCTV and structured cabling for offices, retail and hospitality spaces"
      deliverHeading="What we deliver for commercial clients"
      deliverables={[
        "Office building wiring and lighting",
        "Retail store electrical systems",
        "Commercial kitchen installations",
        "Data centre and server room installations",
        "Structured cabling and networking (Cat6, fibre optic)",
        "CCTV surveillance and access control",
        "Energy audits and power quality optimization",
        "Smart building automation",
        "Fire alarm systems",
      ]}
      projects={[
        {
          title: "Hospitality Energy Audit & Efficiency Assessment",
          client: "Sheraton Legacy Hotels",
          location: "Mombasa",
          value: "KES 150,000",
          status: "Completed",
          achievements: [
            "Comprehensive Hotel Energy Audit Report",
            "Energy Conservation Measures Register",
            "Power Quality Analysis Report",
            "Implementation Roadmap with ROI Analysis",
          ],
        },
        {
          title: "Energy Audit & Electrical Upgrade",
          client: "Sheraton Beach Villagio Hotel",
          location: "Mombasa",
          value: "KES 1,200,000",
          status: "Completed",
          achievements: [
            "All electrical faults rectified",
            "Improved system reliability",
            "Enhanced safety compliance",
            "Reduced energy consumption",
          ],
        },
        {
          title: "Energy Audit Design & Electrical Upgrade",
          client: "Iman Restaurant",
          location: "Isiolo",
          value: "KES 1,400,000",
          status: "Completed",
          achievements: [
            "New LV board with PFC and Harmonic Filter installed",
            "All faults rectified",
            "Reduced energy consumption",
            "Enhanced safety",
          ],
        },
      ]}
      ctaLabel="Get a quote for your business"
      introImage={{ src: "https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=1600&q=80", alt: "Modern office building" }}
      secondaryImage={{ src: "https://images.unsplash.com/photo-1444201983204-c43cbd584d93?auto=format&fit=crop&w=1600&q=80", alt: "Hotel commercial building" }}
    />
  );
}
