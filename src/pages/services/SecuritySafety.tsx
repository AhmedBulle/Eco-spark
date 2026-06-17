import { ServicePageLayout } from "@/components/site/ServicePageLayout";

export default function SecuritySafety() {
  return (
    <ServicePageLayout
      title="Security & Safety"
      subtitle="24/7 protection for your assets, people and property."
      introImage={{ src: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=1600&q=80", alt: "CCTV camera system" }}
      secondaryImage={{ src: "https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=1600&q=80", alt: "Biometric access control" }}
      sections={[
        {
          title: "Surveillance Systems",
          items: [
            "HD, 4K Ultra HD and IP cameras",
            "PTZ (Pan-Tilt-Zoom) for wide-area coverage",
            "Night vision infrared cameras",
            "Indoor and outdoor weather-resistant options",
            "Live video feeds on smartphones, tablets, PCs",
            "Cloud-based storage for secure backup",
            "Facial recognition technology",
            "Object tracking and license plate recognition",
            "Behavioral analysis for anomaly detection",
          ],
        },
        {
          title: "Access Control Systems",
          items: [
            "Biometric, RFID and keypad systems",
            "Smart locks with real-time video verification",
            "Automated entry and exit logging",
            "Seamless integration with existing security",
          ],
        },
        {
          title: "Integrated Security Solutions",
          items: [
            "Unified surveillance and access control",
            "Mobile app integration for real-time alerts",
            "Centralized monitoring capabilities",
            "Alarm integration and tamper detection",
          ],
        },
        {
          title: "Electric Fencing Solutions",
          items: [
            "High-voltage deterrence with adjustable settings",
            "Galvanized corrosion-resistant wires",
            "Smart monitoring with real-time alerts",
            "Compatible with perimeter walls and standalone fencing",
            "Applications: Residential, Commercial, Industrial, Agricultural",
            "Compliance with international safety standards",
          ],
        },
      ]}
    />
  );
}
