import { ServicePageLayout } from "@/components/site/ServicePageLayout";

export default function AssetAssurance() {
  return (
    <ServicePageLayout
      title="Asset Assurance"
      subtitle="Ensuring reliable and efficient energy systems."
      introImage={{ src: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1600&q=80", alt: "Engineer testing electrical equipment" }}
      secondaryImage={{ src: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=1600&q=80", alt: "Electrical maintenance work" }}
      sections={[
        {
          title: "Electrical Maintenance",
          groups: [
            {
              label: "Preventive",
              items: [
                "Routine inspections and system testing",
                "Cleaning and calibration",
                "Early detection of potential issues",
                "Extended equipment lifespan",
              ],
            },
            {
              label: "Corrective",
              items: [
                "Rapid fault diagnosis",
                "Professional repair and replacement",
                "Upgrades and modernization",
                "System restoration",
              ],
            },
            {
              label: "Specialized",
              items: [
                "High-voltage system maintenance",
                "Critical infrastructure support",
                "Renewable energy system servicing",
                "Load balancing",
              ],
            },
          ],
        },
        {
          title: "Testing, Commissioning & Inspection",
          items: [
            "Advanced diagnostic testing",
            "Load testing for capacity verification",
            "Insulation resistance testing",
            "Power quality analysis",
            "Visual inspections of all components",
            "Safety device testing (breakers, fuses)",
            "Grounding and bonding checks",
            "Regulatory compliance inspections",
            "Arc flash hazard analysis",
            "Pre-commissioning and system integration validation",
            "Documentation and certification",
            "Client training and handover",
          ],
        },
        {
          title: "Infrared Thermography & Arc Flash Analysis",
          items: [
            "Thermal imaging of switchgear and panels",
            "Overheating detection before failure",
            "Arc flash hazard identification",
            "Detailed thermal reports with recommendations",
          ],
        },
        {
          title: "Emergency Response & 24/7 Support",
          items: [
            "24/7 availability and rapid dispatch",
            "Temporary and permanent solutions",
            "Minimized operational disruption",
            "Flexible maintenance contracts",
            "Priority response times",
          ],
        },
      ]}
    />
  );
}
