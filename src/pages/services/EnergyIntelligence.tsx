import { ServicePageLayout } from "@/components/site/ServicePageLayout";

export default function EnergyIntelligence() {
  return (
    <ServicePageLayout
      title="Energy Intelligence & Sustainability"
      subtitle="Maximizing efficiency for a sustainable future."
      introImage={{ src: "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1600&q=80", alt: "Solar panels on rooftop" }}
      secondaryImage={{ src: "https://images.unsplash.com/photo-1558449028-b53a39d100fc?auto=format&fit=crop&w=1600&q=80", alt: "Smart home tablet control" }}
      sections={[
        {
          title: "Energy Management Solutions",
          items: [
            "Comprehensive energy audits and assessments",
            "Real-time monitoring with IoT devices",
            "Cloud-based platforms and data analytics",
            "Building Management Systems (BMS)",
            "LED lighting retrofits — up to 75% energy savings",
            "Variable Frequency Drives (VFDs)",
            "Load balancing and demand-side management",
          ],
        },
        {
          title: "Renewable Energy Systems",
          items: [
            "High-efficiency solar PV systems",
            "Grid-tied, off-grid and hybrid configurations",
            "Battery storage integration",
            "Wind energy consultation and installation",
            "Hybrid wind-solar systems",
            "Up to 40% reduction in electricity bills",
            "Government rebate and tax credit assistance",
          ],
        },
        {
          title: "Smart Home Automation",
          items: [
            "Remote monitoring via smartphone",
            "Unified control of lighting, HVAC, appliances",
            "Voice integration (Alexa, Google Assistant)",
            "Smart locks with keyless entry",
            "Programmable thermostats and geofencing",
            "Custom routines and automated scheduling",
          ],
        },
        {
          title: "Energy Audits & Optimization",
          items: [
            "Detailed power quality analysis",
            "Load profiling and demand assessment",
            "Harmonic distortion identification",
            "Power factor evaluation",
            "Thermal imaging inspection",
            "Carbon footprint reduction planning",
            "LEED and green certification support",
          ],
        },
        {
          title: "Power Quality Analysis",
          items: [
            "Voltage profile assessment",
            "Current harmonics analysis",
            "Transient and surge analysis",
            "Infrared thermography",
            "Detailed reporting with actionable recommendations",
          ],
        },
      ]}
    />
  );
}
