import { ServicePageLayout } from "@/components/site/ServicePageLayout";

export default function IntelligentInfrastructure() {
  return (
    <ServicePageLayout
      title="Intelligent Infrastructure"
      subtitle="Building the foundation for a connected world."
      introImage={{ src: "https://images.unsplash.com/photo-1621905251918-48416bd8575a?auto=format&fit=crop&w=1600&q=80", alt: "Electrical panel installation" }}
      secondaryImage={{ src: "https://images.unsplash.com/photo-1544724569-5f546fd6f2b5?auto=format&fit=crop&w=1600&q=80", alt: "Structured network cabling" }}
      sections={[
        {
          title: "Electrical Design Consultancy & Engineering",
          items: [
            "Expert advice during project planning",
            "Feasibility studies and cost analysis",
            "Technical and economic feasibility assessment",
            "Risk analysis and mitigation strategies",
            "Compliance assessments (IEE, BS 7674, NFPA)",
            "Conceptual design and equipment selection",
            "Detailed design with technical drawings",
            "Power distribution system design",
            "Value engineering for cost optimization",
            "Component selection (cables, breakers, transformers)",
          ],
        },
        {
          title: "Electrical Installations",
          items: [
            "Complete electrical system design and installation",
            "Indoor and outdoor lighting solutions (LED, smart)",
            "Lighting motion detection systems",
            "Emergency power systems (UPS, backup generators)",
            "Renewable energy system installations",
            "Advanced control systems for automation",
            "High-voltage installations",
            "Testing and commissioning",
          ],
          groups: [
            {
              label: "Residential",
              items: [
                "New home wiring and lighting",
                "Upgrades and renovations",
                "Smart home automation",
                "Outdoor and landscape lighting",
              ],
            },
            {
              label: "Commercial",
              items: [
                "Office building wiring",
                "Retail store electrical systems",
                "Commercial kitchen installations",
                "Data centre installations",
              ],
            },
            {
              label: "Industrial",
              items: [
                "Factory and plant electrical systems",
                "Power distribution and control systems",
                "Motor control centres and VFDs",
                "Hazardous area installations",
              ],
            },
          ],
        },
        {
          title: "High-Voltage & Low-Voltage Systems",
          items: [
            "High-voltage installations and maintenance",
            "LV panel design and manufacturing",
            "Power distribution networks",
            "Load calculations and demand analysis",
            "Earthing and lightning protection systems",
            "Emergency and backup power integration",
          ],
        },
        {
          title: "LV Panel Design & Manufacturing",
          items: [
            "Custom design and fabrication of main distribution panels",
            "Manufacturing of sub-distribution boards",
            "Fabrication of consumer units",
            "Quality testing and factory acceptance testing (FAT)",
            "Labeling and documentation",
          ],
        },
        {
          title: "Structured Cabling & Networking",
          items: [
            "Cat5e, Cat6, Cat6a, Cat7 copper cabling",
            "Fibre optic cabling — single-mode and multi-mode",
            "LAN and WAN network infrastructure",
            "Data centre cabling and server rack solutions",
            "Wi-Fi network design and deployment",
            "Compliance with TIA/EIA and ISO/IEC standards",
          ],
        },
        {
          title: "Fire Alarm & Life Safety Systems",
          items: [
            "Fire alarm system design and installation",
            "Emergency lighting systems",
            "Life safety compliance inspections",
            "System testing and commissioning",
          ],
        },
        {
          title: "Energy-Efficient & Sustainable Designs",
          items: [
            "Integration of renewable energy systems",
            "Smart energy management systems",
            "Advanced software simulation and optimization",
            "LEED and green certification support",
          ],
        },
      ]}
    />
  );
}
