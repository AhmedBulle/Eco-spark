import { Link } from "react-router-dom";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { Cable, Leaf, ShieldCheck, Camera, ArrowRight } from "lucide-react";

type Section = {
  title: string;
  items?: string[];
  groups?: { label: string; items: string[] }[];
};

type Pillar = {
  to: string;
  icon: typeof Cable;
  title: string;
  desc: string;
  image: string;
  sections: Section[];
};

const pillars: Pillar[] = [
  {
    to: "/services/intelligent-infrastructure",
    icon: Cable,
    title: "Intelligent Infrastructure",
    desc: "End-to-end electrical design, installation and cabling solutions for residential, commercial and industrial projects.",
    image: "https://images.unsplash.com/photo-1621905251918-48416bd8575a?auto=format&fit=crop&w=1600&q=80",
    sections: [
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
        ],
      },
      {
        title: "Electrical Installations",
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
              "Motor control centres",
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
    ],
  },
  {
    to: "/services/energy-intelligence",
    icon: Leaf,
    title: "Energy Intelligence & Sustainability",
    desc: "Smart energy management, renewable systems and automation solutions that cut costs and reduce carbon footprint.",
    image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1600&q=80",
    sections: [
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
    ],
  },
  {
    to: "/services/asset-assurance",
    icon: ShieldCheck,
    title: "Asset Assurance",
    desc: "Preventive maintenance, testing, commissioning and 24/7 emergency response to keep your systems running.",
    image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1600&q=80",
    sections: [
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
    ],
  },
  {
    to: "/services/security-safety",
    icon: Camera,
    title: "Security & Safety",
    desc: "Surveillance, access control, electric fencing and integrated security solutions for complete protection.",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=1600&q=80",
    sections: [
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
    ],
  },
];

function slugId(to: string) {
  return to.split("/").pop()!;
}

export default function Services() {
  return (
    <div className="min-h-screen bg-navy-deep text-foreground">
      <Nav />
      <main>
        {/* HERO */}
        <section className="relative overflow-hidden bg-[#262262] pt-36 pb-24 lg:pt-44 lg:pb-32">
          <div className="absolute inset-0 grid-pattern opacity-20" />
          <div className="absolute -top-20 -right-20 h-80 w-80 rounded-full bg-spark/30 blur-3xl" />
          <div className="absolute bottom-0 left-1/4 h-px w-1/2 bg-gradient-to-r from-transparent via-spark to-transparent" />
          <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
            <div className="mb-6 inline-flex items-center gap-2">
              <span className="h-px w-8 bg-[#d35c3c]" />
              <h3 className="font-display text-2xl font-semibold leading-snug" style={{ color: "#d35c3c" }}>
                What We Do
              </h3>
            </div>
            <h1 className="font-display text-4xl font-bold leading-tight text-white lg:text-6xl">Our Services.</h1>
            <p className="mt-6 max-w-2xl text-lg font-semibold text-white/80">
              Comprehensive electrical solutions across four strategic pillars
            </p>
          </div>
        </section>

        {/* PILLAR OVERVIEW */}
        <section className="bg-white py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="max-w-3xl">
              <div className="mb-4 inline-flex items-center gap-2">
                <span className="h-px w-8 bg-[#262262]" />
                <h3 className="font-display text-2xl font-semibold leading-snug" style={{ color: "#d35c3c" }}>
                  Four Pillars
                </h3>
              </div>
              <h2 className="font-display text-3xl font-bold leading-tight text-[#262262] lg:text-4xl">
                A complete service ecosystem.
              </h2>
              <p className="mt-4 text-base font-semibold leading-relaxed text-[#262262] lg:text-lg">
                From design and installation through to monitoring, maintenance and security — every pillar is
                engineered to work together.
              </p>
            </div>

            <div className="mt-12 grid gap-6 sm:grid-cols-2">
              {pillars.map((p) => {
                const Icon = p.icon;
                return (
                  <a
                    key={p.to}
                    href={`#${slugId(p.to)}`}
                    className="group flex flex-col overflow-hidden rounded-xl border border-l-4 border-l-[#d35c3c] border-[#262262]/10 bg-white shadow-sm transition-shadow hover:shadow-md"
                  >
                    <img
                      src={p.image}
                      alt={p.title}
                      loading="lazy"
                      className="w-full h-48 object-cover rounded-t-xl"
                    />
                    <div className="flex flex-1 flex-col p-6">
                      <div className="mb-4 grid h-12 w-12 place-items-center rounded-full bg-[#d35c3c]/15 text-[#d35c3c]">
                        <Icon className="h-6 w-6" strokeWidth={1.6} />
                      </div>
                      <h3 className="font-display text-xl font-bold text-[#d35c3c]">{p.title}</h3>
                      <p className="mt-2 flex-1 text-sm font-bold leading-relaxed text-[#262262]">{p.desc}</p>
                      <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-[#d35c3c]">
                        Learn More
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>
        </section>

        {/* PILLAR DETAIL SECTIONS */}
        {pillars.map((p, idx) => {
          const Icon = p.icon;
          return (
            <section
              key={p.to}
              id={slugId(p.to)}
              className={`${idx % 2 === 0 ? "bg-gray-50" : "bg-white"} scroll-mt-24 py-16 lg:py-24`}
            >
              <div className="mx-auto max-w-7xl px-6 lg:px-10">
                <div className="max-w-3xl">
                  <div className="mb-4 inline-flex items-center gap-2">
                    <span className="h-px w-8 bg-[#d35c3c]" />
                    <h3 className="font-display text-2xl font-semibold leading-snug" style={{ color: "#d35c3c" }}>
                      Pillar 0{idx + 1}
                    </h3>
                  </div>
                  <div className="flex items-start gap-5">
                    <div className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-[#d35c3c]/15 text-[#d35c3c]">
                      <Icon className="h-7 w-7" strokeWidth={1.6} />
                    </div>
                    <div>
                      <h2 className="font-display text-3xl font-bold leading-tight text-[#262262] lg:text-4xl">
                        {p.title}
                      </h2>
                      <p className="mt-3 text-base font-bold leading-relaxed text-[#262262] lg:text-lg">{p.desc}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-10 grid gap-6 lg:grid-cols-2">
                  {p.sections.map((s, i) => (
                    <article
                      key={s.title}
                      className="rounded-xl border border-l-4 border-l-[#d35c3c] border-[#262262]/10 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
                    >
                      <div className="mb-4 flex items-center gap-3">
                        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#d35c3c]/15 text-sm font-bold text-[#d35c3c]">
                          {i + 1}
                        </span>
                        <h3 className="font-display text-lg font-bold text-[#d35c3c] lg:text-xl">{s.title}</h3>
                      </div>

                      {s.items && (
                        <ul className="space-y-2">
                          {s.items.map((it) => (
                            <li key={it} className="flex gap-2 text-sm font-bold leading-relaxed text-[#262262]">
                              <span className="text-[#d35c3c]">›</span> {it}
                            </li>
                          ))}
                        </ul>
                      )}

                      {s.groups && (
                        <div className="space-y-5">
                          {s.groups.map((g) => (
                            <div key={g.label}>
                              <div className="mb-2 text-xs font-bold uppercase tracking-widest text-[#d35c3c]">
                                {g.label}
                              </div>
                              <ul className="space-y-2">
                                {g.items.map((it) => (
                                  <li key={it} className="flex gap-2 text-sm font-bold leading-relaxed text-[#262262]">
                                    <span className="text-[#d35c3c]">›</span> {it}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      )}
                    </article>
                  ))}
                </div>

                <div className="mt-8">
                  <Link
                    to={p.to}
                    className="inline-flex items-center gap-2 rounded-full border border-[#d35c3c] px-5 py-2.5 text-sm font-bold uppercase tracking-widest text-[#d35c3c] transition-colors hover:bg-[#d35c3c] hover:text-white"
                  >
                    View dedicated page
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </section>
          );
        })}

        {/* CTA */}
        <section className="relative overflow-hidden bg-[#262262] py-20 lg:py-28">
          <div className="absolute inset-0 grid-pattern opacity-20" />
          <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#d35c3c]/30 blur-3xl" />
          <div className="relative mx-auto max-w-4xl px-6 text-center lg:px-10">
            <h2 className="font-display text-3xl font-bold leading-tight text-white lg:text-5xl">
              Ready to get started ?
            </h2>
            <p className="mt-4 text-base font-semibold text-white/80 lg:text-lg">
              Talk to our engineers about your next project.
            </p>
            <div className="mt-8 flex justify-center">
              <Link
                to="/contact"
                className="group inline-flex items-center gap-3 rounded-full bg-[#d35c3c] px-8 py-4 text-base font-semibold text-white transition-opacity hover:opacity-90"
              >
                Contact Us
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
