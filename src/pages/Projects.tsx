import { useState } from "react";
import { Link } from "react-router-dom";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";

type Project = {
  title: string;
  client: string;
  location: string;
  value: string;
  category: string;
  status: string;
  scope: string;
  achievements: string[];
};

const projects: Project[] = [
  {
    title: "Power Quality Optimization & Energy Efficiency Audit",
    client: "Maslah Executive Suites",
    location: "Section 3, Eastleigh, Nairobi",
    value: "KES 1,400,000",
    category: "Energy Audit",
    status: "Completed",
    scope:
      "Comprehensive electrical and energy audit covering detailed power quality analysis, load profiling and demand assessment, harmonic distortion identification, power factor evaluation, thermal imaging inspection of switchgear and distribution panels, analysis of utility bills and identification of energy saving opportunities. Followed by implementation of Power Factor Correction system, Active Harmonic Filters and real-time power quality monitoring setup.",
    achievements: [
      "Power Factor improved from 0.62 to 0.98",
      "40% reduction in monthly electricity costs",
      "Harmonic distortion reduced by 70%",
      "Utility penalties eliminated",
      "ROI achieved in under 14 months",
    ],
  },
  {
    title: "Full Electrical Infrastructure Design, Supply, Installation & Commissioning",
    client: "Maslah Executive Suites 2",
    location: "Section 3, Eastleigh, Nairobi",
    value: "KES 7,400,000",
    category: "Electrical Installation",
    status: "Completed",
    scope:
      "Complete electrical system design and installation for a 7-storey residential building with 36 four-bedroomed units. Included load calculations, power distribution network, fire alarm system, lighting design with energy-efficient LED solutions, emergency lighting, earthing and lightning protection, LV panel manufacturing, sub-distribution boards for each floor, consumer units for individual apartments and full commissioning.",
    achievements: [
      "100% on-time project delivery",
      "Zero safety incidents during installation",
      "All systems passed inspection on first attempt",
      "Client satisfaction with quality and workmanship",
    ],
  },
  {
    title: "Power Quality Optimization & Energy Efficiency Audit",
    client: "Legacy Towers",
    location: "Juja B, Eastleigh, Nairobi",
    value: "KES 200,000",
    category: "Energy Audit",
    status: "Completed",
    scope:
      "Electrical and energy audit covering preliminary site assessment, review of historical utility bills, analysis of energy consumption patterns, load profiling, power quality analysis including voltage profile assessment, current harmonics analysis, power factor evaluation, transient and surge analysis and thermal imaging of electrical distribution systems.",
    achievements: [
      "Detailed Energy Audit Report delivered",
      "Power Quality Analysis Report",
      "Thermal Imaging Report",
      "Energy Saving Opportunities Register",
      "Implementation Roadmap with ROI Analysis",
    ],
  },
  {
    title: "Hospitality Energy Audit & Efficiency Assessment",
    client: "Sheraton Legacy Hotels",
    location: "Mombasa",
    value: "KES 150,000",
    category: "Hospitality",
    status: "Completed",
    scope:
      "Comprehensive audit of electrical systems including pre-audit consultation, analysis of historical energy consumption, load profiling, power quality analysis, thermal imaging, assessment of HVAC systems, lighting controls and backup systems with energy optimization and performance improvement recommendations.",
    achievements: [
      "Comprehensive Hotel Energy Audit Report",
      "Energy Conservation Measures Register",
      "Operational Recommendations delivered",
      "Power Quality Analysis Report",
      "Implementation Roadmap with ROI Analysis",
    ],
  },
  {
    title: "Energy Audit & Electrical Upgrade Implementation",
    client: "Sheraton Beach Villagio Hotel",
    location: "Mombasa",
    value: "KES 1,200,000",
    category: "Hospitality",
    status: "Completed",
    scope:
      "Phase 1 — comprehensive electrical audit including power quality analysis, identification of system deficiencies, thermal imaging of all equipment, assessment of protection systems and backup power evaluation. Phase 2 — electrical system rectification including fault correction, wiring and termination fixes, replacement of faulty components, upgrade of undersized cables and distribution panels, improvement of earthing and bonding systems and load balancing.",
    achievements: [
      "All electrical faults rectified",
      "Improved system reliability and uptime",
      "Enhanced safety compliance",
      "Reduced energy consumption",
      "Client satisfaction with system performance",
      "Implementation Roadmap with ROI Analysis",
    ],
  },
  {
    title: "Residential Energy Efficiency & Power Quality Audit",
    client: "Khaleel Homes",
    location: "Parklands, Nairobi",
    value: "KES 200,000",
    category: "Residential",
    status: "Completed",
    scope:
      "Residential electrical and energy audit covering preliminary site assessment, review of historical utility bills, analysis of energy consumption patterns and trends, load profiling, full power quality analysis including voltage assessment, harmonics analysis, thermal imaging and assessment of lighting and HVAC systems.",
    achievements: [
      "Detailed Energy Audit Report",
      "Power Quality Analysis Report",
      "Thermal Imaging Report",
      "Energy Saving Opportunities Register",
      "Implementation Roadmap with ROI Analysis",
    ],
  },
  {
    title: "Energy Audit, Design & Electrical Upgrade Implementation",
    client: "Iman Restaurant",
    location: "Isiolo",
    value: "KES 1,400,000",
    category: "Commercial",
    status: "Completed",
    scope:
      "Phase 1 — comprehensive electrical audit including power quality analysis, load profiling, thermal imaging, assessment of protection systems and identification of safety hazards. Phase 2 — complete system redesign and rectification including power distribution network design, upgrade of cables and distribution panels, supply and installation of new LV board with Power Factor Correction and Harmonic Filter, insulation resistance testing, load balancing and final commissioning with as-built drawings.",
    achievements: [
      "All electrical faults rectified",
      "Improved system reliability and uptime",
      "Reduced energy consumption",
      "New LV board with PFC and Harmonic Filter installed",
      "Enhanced safety compliance",
      "Implementation Roadmap with ROI Analysis",
    ],
  },
];

const categories = [
  "All",
  "Energy Audit",
  "Electrical Installation",
  "Hospitality",
  "Residential",
  "Commercial",
];

const stats = [
  { value: "7", label: "Projects Completed" },
  { value: "KES 11.15M+", label: "Total Project Value" },
  { value: "100%", label: "On-Time Delivery" },
  { value: "Zero", label: "Safety Incidents" },
];

export default function Projects() {
  const [active, setActive] = useState("All");
  const visible = projects.filter((p) => active === "All" || p.category === active);

  return (
    <div className="min-h-screen bg-navy-deep text-foreground">
      <Nav />
      <main>
        {/* HERO */}
        <section className="relative bg-[#262262] pt-32 pb-20 lg:pt-40 lg:pb-28">
          <div className="absolute inset-0 grid-pattern opacity-20" />
          <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
            <div className="mb-4 inline-flex items-center gap-2 text-2xl font-bold uppercase tracking-[0.25em] text-spark">
              <span className="h-px w-8 bg-spark" /> Featured Work
            </div>
            <h1 className="font-display text-4xl font-bold leading-tight text-white lg:text-6xl">
              Our Projects
            </h1>
            <p className="mt-6 max-w-2xl text-base font-bold leading-relaxed text-white/80 lg:text-lg">
              Delivering Excellence Across Kenya
            </p>
          </div>
        </section>

        {/* BANNER */}
        <section className="bg-navy-deep pt-10 lg:pt-14">
          <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-10">
            <div className="rounded-xl overflow-hidden shadow-sm">
              <img
                src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1600&q=80"
                alt="Construction project site"
                loading="lazy"
                className="w-full h-48 sm:h-56 lg:h-64 object-cover"
              />
            </div>
          </div>
        </section>

        {/* STATS */}
        <section className="bg-navy-deep py-16 lg:py-20">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="rounded-xl border-l-4 border-l-[#d35c3c] bg-white p-6 shadow-sm transition-colors hover:bg-gray-50"
                >
                  <div className="font-display text-2xl font-bold text-[#d35c3c] lg:text-3xl">
                    {s.value}
                  </div>
                  <div className="mt-2 text-sm font-bold leading-snug text-[#262262]">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FILTER + GRID */}
        <section className="bg-navy-deep pb-20 lg:pb-28">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="flex flex-wrap gap-3">
              {categories.map((cat) => {
                const isActive = active === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setActive(cat)}
                    className={
                      "rounded-full px-5 py-2 text-sm font-semibold transition-all " +
                      (isActive
                        ? "bg-[#d35c3c] text-white"
                        : "border border-[#262262] bg-white text-[#262262] hover:bg-gray-50")
                    }
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <div className="mt-10 grid gap-6 lg:grid-cols-2">
              {visible.map((p) => (
                <article
                  key={p.title + p.client}
                  className="rounded-xl border-l-4 border-l-[#d35c3c] bg-white p-6 shadow-sm transition-all hover:shadow-md lg:p-8"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="rounded-full bg-[#d35c3c]/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#d35c3c]">
                      {p.category}
                    </span>
                    <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-green-700">
                      {p.status}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-bold leading-snug text-[#262262] lg:text-2xl">
                    {p.title}
                  </h3>
                  <div className="mt-1 text-base font-bold text-[#d35c3c]">{p.client}</div>

                  <div className="mt-4 grid grid-cols-1 gap-3 border-y border-gray-100 py-3 sm:grid-cols-2">
                    <div>
                      <div className="text-xs uppercase tracking-wider text-gray-500">
                        Location
                      </div>
                      <div className="mt-0.5 text-sm font-semibold text-[#262262]">
                        {p.location}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs uppercase tracking-wider text-gray-500">Value</div>
                      <div className="mt-0.5 text-sm font-semibold text-[#262262]">{p.value}</div>
                    </div>
                  </div>

                  <p className="mt-4 text-sm font-medium leading-relaxed text-[#262262]">
                    {p.scope}
                  </p>

                  <div className="mt-5">
                    <div className="text-xs font-bold uppercase tracking-wider text-[#d35c3c]">
                      Key Achievements
                    </div>
                    <ul className="mt-2 space-y-1.5">
                      {p.achievements.map((a) => (
                        <li
                          key={a}
                          className="flex gap-2 text-sm font-medium leading-relaxed text-[#262262]"
                        >
                          <span className="font-bold text-[#d35c3c]">›</span>
                          <span>{a}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="relative bg-[#262262] py-20 lg:py-28">
          <div className="absolute inset-0 grid-pattern opacity-20" />
          <div className="relative mx-auto max-w-4xl px-6 text-center lg:px-10">
            <h2 className="font-display text-3xl font-bold leading-tight text-white lg:text-5xl">
              Ready to Start Your Project?
            </h2>
            <p className="mt-4 text-base font-bold text-white/80 lg:text-lg">
              Partner with Ecospark. Power your Future.
            </p>
            <Link
              to="/contact"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#d35c3c] px-7 py-4 text-base font-semibold text-white transition-transform hover:scale-[1.03]"
            >
              Get In Touch <span aria-hidden>→</span>
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
