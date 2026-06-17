import { Link } from "react-router-dom";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";

const stats = [
  { v: "15+", l: "Years collective experience" },
  { v: "100%", l: "On-time project delivery" },
  { v: "Zero", l: "Safety incidents" },
  { v: "40%", l: "Average energy cost reduction" },
];

const reasons = [
  {
    title: "Experienced Team",
    body: "Our team comprises certified Professional Engineers and Technicians with over 15 years of industry experience across commercial, industrial and residential sectors.",
  },
  {
    title: "State-of-the-Art Technology",
    body: "We leverage the latest advancements in electrical technology from smart grid systems to advanced energy management platforms delivering optimal solutions.",
  },
  {
    title: "Customer-Centric Approach",
    body: "We engage with clients at every stage tailoring our services to specific requirements and ensuring timely project delivery with exceptional service.",
  },
  {
    title: "Quality Assurance",
    body: "We adhere to the highest industry standards with rigorous quality control processes and a 6-month warranty on all contractual work.",
  },
  {
    title: "Commitment to Safety",
    body: "Our strict safety protocols regular audits and comprehensive training ensure a secure working environment with zero incidents across all project sites.",
  },
  {
    title: "Timely Project Delivery",
    body: "We employ advanced project management tools and methodologies to complete projects efficiently and on schedule minimizing disruption to your operations.",
  },
  {
    title: "Cost-Effective Solutions",
    body: "Through value engineering and optimized resource management we deliver exceptional value without compromising quality.",
  },
  {
    title: "Sustainability Focus",
    body: "We design energy-efficient systems and integrate renewable energy solutions that reduce carbon footprint and deliver long-term operational savings.",
  },
];

const compliance = [
  "IEE Wiring Regulations (BS 7671)",
  "International Electrotechnical Commission (IEC)",
  "National Fire Protection Association (NFPA)",
  "Occupational Health and Safety Act",
  "Environmental Management and Coordination Act",
  "Engineers Board of Kenya (EBK)",
];

export default function WhyUsPage() {
  return (
    <div className="min-h-screen bg-navy-deep text-foreground">
      <Nav />
      <main>
        {/* HERO */}
        <section className="relative overflow-hidden bg-[#262262] pt-36 pb-24 lg:pt-44 lg:pb-32">
          <div className="absolute inset-0 grid-pattern opacity-20" />
          <div className="absolute -top-20 -right-20 h-80 w-80 rounded-full bg-spark/30 blur-3xl" />
          <div className="absolute bottom-0 left-1/4 h-px w-1/2 bg-gradient-to-r from-transparent via-spark to-transparent" />
          <div className="relative mx-auto max-w-7xl px-4 md:px-6 lg:px-10">
            <div className="mb-6 inline-flex items-center gap-2">
              <span className="h-px w-8 bg-[#d35c3c]" />
              <h3
                className="font-display text-2xl font-semibold leading-snug"
                style={{ color: "#d35c3c" }}
              >
                Why Us
              </h3>
            </div>
            <h1 className="font-display text-4xl font-bold leading-tight text-white lg:text-6xl">
              Why Choose Ecospark?
            </h1>
            <p className="mt-6 max-w-2xl text-lg font-semibold text-white/80">
              Engineering excellence, uncompromising safety, relentless focus on
              client satisfaction.
            </p>
          </div>
        </section>

        {/* STATS STRIP */}
        <section className="bg-navy-deep py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-10">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {stats.map((s) => (
                <div
                  key={s.l}
                  className="rounded-xl border border-border border-l-4 border-l-spark bg-navy-elevated p-6 transition-colors hover:bg-navy"
                >
                  <div className="font-display text-3xl font-bold text-spark">
                    {s.v}
                  </div>
                  <p className="mt-2 text-sm font-bold leading-relaxed text-foreground/80">
                    {s.l}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* REASONS */}
        <section className="bg-navy py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-10">
            <div className="max-w-3xl">
              <div className="mb-6 inline-flex items-center gap-2">
                <span className="h-px w-8 bg-[#d35c3c]" />
                <h3
                  className="font-display text-2xl font-semibold leading-snug"
                  style={{ color: "#d35c3c" }}
                >
                  Why Ecospark
                </h3>
              </div>
              <h2 className="font-display text-3xl font-bold leading-tight text-[#262262] lg:text-4xl">
                Why Clients Choose Ecospark
              </h2>
            </div>
            <div className="mt-12 grid gap-6 sm:grid-cols-2">
              {reasons.map((r) => (
                <div
                  key={r.title}
                  className="rounded-xl border-l-4 border-l-[#d35c3c] bg-white p-6 shadow-sm"
                >
                  <h3 className="font-display text-xl font-bold text-[#d35c3c]">
                    {r.title}
                  </h3>
                  <p className="mt-2 text-base font-bold leading-relaxed text-[#262262]">
                    {r.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* OUR PROMISE */}
        <section className="bg-navy-deep py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-10">
            <div className="rounded-xl bg-gray-50 p-8 text-center md:p-12">
              <h2 className="font-display text-3xl font-bold leading-tight text-[#262262] lg:text-4xl">
                Our Promise to You
              </h2>
              <p className="mx-auto mt-6 max-w-3xl text-base font-bold leading-relaxed text-[#262262] lg:text-lg">
                When you partner with Ecospark Electricals you gain a trusted
                partner committed to your success. We don't just meet
                specifications we exceed expectations. We don't just complete
                projects we build lasting partnerships. We don't just install
                systems we engineer solutions for a sustainable future.
              </p>
            </div>
          </div>
        </section>

        {/* COMPLIANCE */}
        <section className="bg-navy py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-10">
            <div className="max-w-3xl">
              <div className="mb-6 inline-flex items-center gap-2">
                <span className="h-px w-8 bg-[#d35c3c]" />
                <h3
                  className="font-display text-2xl font-semibold leading-snug"
                  style={{ color: "#d35c3c" }}
                >
                  Standards
                </h3>
              </div>
              <h2 className="font-display text-3xl font-bold leading-tight text-[#262262] lg:text-4xl">
                Regulatory Compliance
              </h2>
              <p className="mt-4 text-base font-bold leading-relaxed text-[#262262] lg:text-lg">
                We strictly adhere to all relevant local and international
                standards.
              </p>
            </div>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {compliance.map((c) => (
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

        {/* CTA */}
        <section className="relative overflow-hidden bg-[#262262] py-20 lg:py-28">
          <div className="absolute inset-0 grid-pattern opacity-20" />
          <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-spark/30 blur-3xl" />
          <div className="relative mx-auto max-w-4xl px-4 text-center md:px-6 lg:px-10">
            <h2 className="font-display text-3xl font-bold leading-tight text-white lg:text-5xl">
              Ready to experience the Ecospark difference?
            </h2>
            <div className="mt-8 flex justify-center">
              <Link
                to="/contact"
                className="group inline-flex items-center gap-3 rounded-full spark-gradient px-8 py-4 text-base font-semibold text-white transition-all hover:scale-[1.03] hover:shadow-[0_20px_50px_-15px_var(--spark)]"
              >
                Get In Touch
                <span className="transition-transform group-hover:translate-x-1">
                  →
                </span>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
