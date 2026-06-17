import { Link } from "react-router-dom";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { ArrowLeft } from "lucide-react";

type ServiceSection = {
  title: string;
  items?: string[];
  groups?: { label: string; items: string[] }[];
};

interface Props {
  title: string;
  subtitle: string;
  sections: ServiceSection[];
  introImage?: { src: string; alt: string };
  secondaryImage?: { src: string; alt: string };
}

export function ServicePageLayout({ title, subtitle, sections, introImage, secondaryImage }: Props) {
  return (
    <div className="min-h-screen bg-background">
      <Nav />

      {/* Hero */}
      <section className="relative overflow-hidden bg-[#262262] pt-36 pb-20 lg:pt-44 lg:pb-28">
        <div className="absolute inset-0 grid-pattern opacity-30" />
        <div className="absolute -right-20 top-20 h-72 w-72 rounded-full bg-[#d35c3c]/15 blur-[120px]" />
        <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
          <Link
            to="/services"
            className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-[#d35c3c] hover:opacity-80"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Services
          </Link>
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-10 bg-[#d35c3c]" />
            <h3 className="font-display text-2xl font-semibold leading-snug" style={{ color: "#d35c3c" }}>
              Our Services
            </h3>
          </div>
          <h1 className="font-display text-4xl font-bold leading-tight text-white lg:text-6xl">{title}</h1>
          <p className="mt-4 max-w-2xl text-lg font-semibold text-white/80">{subtitle}</p>
        </div>
      </section>

      {/* Sections */}
      <section className="bg-white py-16 md:py-20 lg:py-28">
        <div className="mx-auto max-w-5xl space-y-10 px-4 md:px-6 lg:px-10">
          {(introImage || secondaryImage) && (
            <div className="grid gap-6 sm:grid-cols-2">
              {introImage && (
                <div className="rounded-xl overflow-hidden shadow-sm">
                  <img src={introImage.src} alt={introImage.alt} loading="lazy" className="w-full object-cover h-48 sm:h-56 lg:h-80" />
                </div>
              )}
              {secondaryImage && (
                <div className="rounded-xl overflow-hidden shadow-sm">
                  <img src={secondaryImage.src} alt={secondaryImage.alt} loading="lazy" className="w-full object-cover h-48 sm:h-56 lg:h-80" />
                </div>
              )}
            </div>
          )}
          {sections.map((s, i) => (
            <div
              key={s.title}
              className="rounded-2xl border border-l-4 border-l-[#d35c3c] border-[#262262]/10 bg-white p-8 shadow-sm lg:p-10"
            >
              <div className="mb-6 flex items-center gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#d35c3c] text-lg font-bold text-white">
                  {i + 1}
                </span>
                <h3 className="font-display text-2xl font-bold text-[#d35c3c] lg:text-3xl">{s.title}</h3>
              </div>

              {s.items && (
                <ul className="grid gap-3 sm:grid-cols-2">
                  {s.items.map((it) => (
                    <li key={it} className="flex gap-3 text-sm font-bold leading-relaxed text-[#262262]">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#d35c3c]" />
                      {it}
                    </li>
                  ))}
                </ul>
              )}

              {s.groups && (
                <div className="space-y-6">
                  {s.groups.map((g) => (
                    <div key={g.label}>
                      <h4 className="mb-3 text-sm font-bold uppercase tracking-widest text-[#d35c3c]">{g.label}</h4>
                      <ul className="grid gap-3 sm:grid-cols-2">
                        {g.items.map((it) => (
                          <li key={it} className="flex gap-3 text-sm font-bold leading-relaxed text-[#262262]">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#d35c3c]" />
                            {it}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-navy-deep py-20">
        <div className="absolute inset-0 grid-pattern opacity-30" />
        <div className="relative mx-auto max-w-4xl px-6 text-center lg:px-10">
          <h2 className="font-display text-3xl font-bold text-white lg:text-4xl">Let's discuss your project</h2>
          <p className="mt-4 text-base font-semibold text-white/80">
            Talk to our engineers and get a tailored solution.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center gap-3 rounded-full bg-[#d35c3c] px-7 py-4 text-base font-semibold text-white transition-opacity hover:opacity-90"
            >
              Contact Us →
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center gap-3 rounded-full border border-[#d35c3c] px-7 py-4 text-base font-semibold text-[#d35c3c] transition-colors hover:bg-[#d35c3c] hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" /> All Services
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
