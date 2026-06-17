import { Link } from "react-router-dom";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";


const stats = [
  { v: "15+", l: "Years collective experience" },
  { v: "100%", l: "On-time project delivery" },
  { v: "0", l: "Safety incidents across all sites" },
  { v: "40%", l: "Average energy cost reduction" },
];

const team = [
  {
    name: "Idris Dekow Maay",
    role: "Senior Electrical Engineer | Energy Manager & Auditor",
    bio: "With over 15 years of progressive experience, Idris is our technical visionary. His proven track record includes 40% energy cost reductions and 35% downtime improvements through strategic electrical and solar hybrid implementations.",
    avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80",
    creds: [
      "BSc Electrical & Electronics Engineering",
      "Certified Energy Manager (AEE)",
      "ISO 9001 Lead Auditor",
      "EBK/IEK Member",
      "ECA EEA",
    ],
  },
];

const certs = [
  "Engineers Board of Kenya (EBK)",
  "Institute of Engineers of Kenya (IEK)",
  "Association of Energy Engineers (AEE)",
  "Certified Energy Manager (CEM)",
  "Cisco Certified Network Associate (CCNA)",
  "Electrical Contractors Association Energy Efficiency Advisor (ECA EEA)",
];

const values = [
  {
    icon: "✦",
    title: "Innovation",
    body: "Embracing cutting-edge technologies to deliver groundbreaking solutions that set new industry standards.",
  },
  {
    icon: "◆",
    title: "Quality",
    body: "Adhering to the highest standards of workmanship and materials in every aspect of our work.",
  },
  {
    icon: "●",
    title: "Reliability",
    body: "Ensuring consistent and dependable service delivery you can count on every time.",
  },
  {
    icon: "♥",
    title: "Customer-Centric",
    body: "Prioritizing client satisfaction and building long-lasting relationships through exceptional service.",
  },
  {
    icon: "❖",
    title: "Sustainability",
    body: "Promoting environmentally friendly practices and energy-efficient solutions for a greener future.",
  },
  {
    icon: "▲",
    title: "Safety",
    body: "Prioritizing safety at every stage of our work, protecting our team, clients, and communities.",
  },
];

export default function About() {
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
                About Us
              </h3>
            </div>
            <h1 className="font-display text-4xl font-bold leading-tight text-white lg:text-6xl">
              About Ecospark Electricals.
            </h1>
            <p className="mt-6 max-w-2xl text-lg font-semibold text-white/80">
              Powering the Future, Delivering Excellence
            </p>
          </div>
        </section>

        {/* COMPANY STORY */}
        <section className="bg-navy-deep py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="grid gap-10 lg:grid-cols-2 lg:gap-16 items-center">
              <div>
                <div className="mb-6 inline-flex items-center gap-2">
                  <span className="h-px w-8 bg-[#d35c3c]" />
                  <h3 className="font-display text-2xl font-semibold leading-snug" style={{ color: "#d35c3c" }}>
                    Our Story
                  </h3>
                </div>
                <h2 className="font-display text-3xl font-bold leading-tight text-foreground lg:text-4xl">
                  Your strategic partner in electrical infrastructure.
                </h2>
                <p className="mt-6 text-base font-bold leading-relaxed text-[#262262] lg:text-lg">
                  Ecospark Electricals Ltd was founded with a singular vision: to revolutionize Kenya's electrical
                  services industry by combining deep technical expertise with unwavering commitment to innovation,
                  reliability, and sustainability. We are more than electrical contractors — we are your strategic
                  partner in building and maintaining critical electrical infrastructure that powers homes, businesses,
                  industries, and communities across Kenya and beyond.
                </p>
              </div>
              <div className="overflow-hidden rounded-2xl shadow-sm">
                <img
                  src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1600&q=80"
                  alt="Construction team working together"
                  loading="lazy"
                  className="h-64 w-full object-cover lg:h-80"
                />
              </div>
            </div>

            {/* STATS */}
            <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {stats.map((s) => (
                <div
                  key={s.l}
                  className="rounded-xl border border-border border-l-4 border-l-spark bg-navy-elevated p-6 transition-colors hover:bg-navy"
                >
                  <div className="font-display text-3xl font-bold text-spark">{s.v}</div>
                  <p className="mt-2 text-sm font-bold leading-relaxed text-foreground/80">{s.l}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* LEADERSHIP */}
        <section className="bg-navy py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="max-w-3xl">
              <div className="mb-6 inline-flex items-center gap-2">
                <span className="h-px w-8 bg-[#d35c3c]" />
                <h3 className="font-display text-2xl font-semibold leading-snug" style={{ color: "#d35c3c" }}>
                  Leadership Team
                </h3>
              </div>
              <h2 className="font-display text-3xl font-bold leading-tight text-[#262262] lg:text-4xl">
                Experience That Powers Performance
              </h2>
              <p className="mt-4 text-base font-bold leading-relaxed text-[#262262] lg:text-lg">
                Our management team comprises a working director with 15+ years of industry experience.
              </p>
            </div>

            <div className="mt-12 grid gap-6 lg:grid-cols-1 max-w-xl mx-auto">
              {team.map((m) => (
                <article
                  key={m.name}
                  className="flex flex-col rounded-xl border border-border border-l-4 border-l-spark bg-navy-elevated p-6 transition-colors hover:bg-navy"
                >
                  <div className="relative mb-4 h-14 w-14 overflow-hidden rounded-full bg-spark/15">
                    <img
                      src={m.avatar}
                      alt=""
                      aria-hidden="true"
                      className="absolute inset-0 h-full w-full object-cover opacity-40"
                    />
                    <div className="absolute inset-0 grid place-items-center font-display text-xl font-bold text-spark">
                      {m.name
                        .split(" ")
                        .map((n) => n[0])
                        .slice(0, 2)
                        .join("")}
                    </div>
                  </div>
                  <h3 className="font-display text-xl font-bold" style={{ color: "#d35c3c" }}>
                    {m.name}
                  </h3>
                  <div className="mt-1 text-sm font-bold uppercase tracking-[0.15em]" style={{ color: "#262262" }}>
                    {m.role}
                  </div>
                  <p className="mt-4 text-sm font-bold leading-relaxed text-[#262262]">{m.bio}</p>
                  <div className="mt-5 border-t border-border pt-4">
                    <div className="text-xs font-bold uppercase tracking-widest text-[#262262]">Credentials</div>
                    <ul className="mt-2 space-y-1.5">
                      {m.creds.map((c) => (
                        <li key={c} className="flex gap-2 text-sm font-semibold text-[#262262]">
                          <span className="text-spark">›</span> {c}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CERTIFICATIONS */}
        <section className="bg-navy-deep py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="max-w-3xl">
              <div className="mb-6 inline-flex items-center gap-2">
                <span className="h-px w-8 bg-[#d35c3c]" />
                <h3 className="font-display text-2xl font-semibold leading-snug" style={{ color: "#d35c3c" }}>
                  Credentials
                </h3>
              </div>
              <h2 className="font-display text-3xl font-bold leading-tight text-[#262262] lg:text-4xl">
                Professional Affiliations & Certifications
              </h2>
            </div>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {certs.map((c) => (
                <div
                  key={c}
                  className="flex items-center gap-3 rounded-xl border border-border border-l-4 border-l-spark bg-navy-elevated p-5"
                >
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-spark/15 text-sm font-bold text-spark">
                    ✓
                  </span>
                  <span className="text-sm font-bold text-[#262262]">{c}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CORE VALUES */}
        <section className="bg-navy py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="max-w-3xl">
              <div className="mb-6 inline-flex items-center gap-2">
                <span className="h-px w-8 bg-[#d35c3c]" />
                <h3 className="font-display text-2xl font-semibold leading-snug" style={{ color: "#d35c3c" }}>
                  What Drives Us
                </h3>
              </div>
              <h2 className="font-display text-3xl font-bold leading-tight text-[#262262] lg:text-4xl">
                Our Core Values
              </h2>
            </div>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {values.map((v) => (
                <div
                  key={v.title}
                  className="rounded-xl border border-border border-l-4 border-l-spark bg-navy-elevated p-6 transition-colors hover:bg-navy"
                >
                  <div className="grid h-12 w-12 place-items-center rounded-full bg-spark/15 text-xl text-spark">
                    {v.icon}
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold" style={{ color: "#d35c3c" }}>
                    {v.title}
                  </h3>
                  <p className="mt-2 text-sm font-bold leading-relaxed text-[#262262]">{v.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="relative overflow-hidden bg-[#262262] py-20 lg:py-28">
          <div className="absolute inset-0 grid-pattern opacity-20" />
          <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-spark/30 blur-3xl" />
          <div className="relative mx-auto max-w-4xl px-6 text-center lg:px-10">
            <h2 className="font-display text-3xl font-bold leading-tight text-white lg:text-5xl">
              Ready to <span className="text-spark">work with us</span>?
            </h2>
            <p className="mt-4 text-base font-semibold text-white/80 lg:text-lg">
              Let's discuss how Ecospark can power your next project.
            </p>
            <div className="mt-8 flex justify-center">
              <Link
                to="/contact"
                className="group inline-flex items-center gap-3 rounded-full spark-gradient px-8 py-4 text-base font-semibold text-white transition-all hover:scale-[1.03] hover:shadow-[0_20px_50px_-15px_var(--spark)]"
              >
                Get In Touch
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
