import { SectorPage } from "@/components/site/SectorPage";

export default function IndustrialProjects() {
  return (
    <SectorPage
      chip="Industrial Sector"
      heading="Industrial Sector Projects"
      subtext="Heavy-duty power distribution, automation and renewable systems engineered for plants and industrial facilities"
      deliverHeading="What we deliver for industrial clients"
      deliverables={[
        "Factory and plant electrical systems",
        "Power distribution and control systems",
        "Motor control centres and VFDs",
        "Hazardous area electrical installations",
        "High-voltage installations and maintenance",
        "LV panel design and manufacturing",
        "Renewable energy systems for industrial use",
        "Infrared thermography and arc flash analysis",
        "Preventive and corrective maintenance programs",
        "24/7 emergency response support",
      ]}
      projects={[
        {
          title: "Power Quality Optimization & Energy Efficiency Audit",
          client: "Maslah Executive Suites",
          location: "Eastleigh, Nairobi",
          value: "KES 1,400,000",
          status: "Completed",
          achievements: [
            "Power Factor improved from 0.62 to 0.98",
            "40% reduction in electricity costs",
            "Harmonic distortion reduced by 70%",
            "ROI in under 14 months",
            "Utility penalties eliminated",
          ],
        },
        {
          title: "Full Electrical Infrastructure Design & Installation",
          client: "Maslah Executive Suites 2",
          location: "Eastleigh, Nairobi",
          value: "KES 7,400,000",
          status: "Completed",
          achievements: [
            "7-storey 36-unit building fully wired",
            "100% on-time delivery",
            "Zero safety incidents",
            "All systems passed first inspection",
          ],
        },
        {
          title: "Power Quality Optimization & Energy Efficiency Audit",
          client: "Legacy Towers",
          location: "Juja B, Eastleigh",
          value: "KES 200,000",
          status: "Completed",
          achievements: [
            "Detailed Energy Audit Report",
            "Power Quality Analysis",
            "Thermal Imaging Report",
            "Implementation Roadmap with ROI Analysis",
          ],
        },
      ]}
      ctaLabel="Get a quote for your facility"
      introImage={{ src: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1600&q=80", alt: "Industrial electrical plant" }}
      secondaryImage={{ src: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1600&q=80", alt: "Factory power distribution" }}
    />
  );
}
