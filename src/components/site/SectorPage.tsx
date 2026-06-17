import { Link } from "react-router-dom";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";

export type SectorProject = {
  title: string;
  client: string;
  location: string;
  value: string;
  status: string;
  scope?: string;
  achievements: string[];
};

export type SectorPageProps = {
  chip: string;
  heading: string;
  subtext: string;
  deliverHeading: string;
  deliverables: string[];
  projects: SectorProject[];
  ctaLabel: string;
  introImage?: { src: string; alt: string };
  secondaryImage?: { src: string; alt: string };
};

export function SectorPage({
  chip,
  heading,
  subtext,
  deliverHeading,
  deliverables,
  projects,
  ctaLabel,
  introImage,
  secondaryImage,
}: SectorPageProps) {
  return (
    <div className="min-h-screen bg-navy-deep text-foreground">
      <Nav />
      <main>
        {/* HERO */}
        <section className="relative bg-[#262262] pt-32 pb-20 lg:pt-40 lg:pb-28">
          <div className="absolute inset-0 grid-pattern opacity-20" />
          <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
            <div className="mb-4 inline-flex items-center gap-2 text-2xl font-bold uppercase tracking-[0.25em] text-spark">
              <span className="h-px w-8 bg-spark" /> {chip}
            </div>
            <h1 className="font-display text-4xl font-bold leading-tight text-white lg:text-6xl">
              {heading}
            </h1>
            <p className="mt-6 max-w-3xl text-base font-bold leading-relaxed text-white/80 lg:text-lg">
              {subtext}
            </p>
          </div>
        </section>

        {/* DELIVERABLES */}
        <section className="bg-navy-deep py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-10">
            {introImage && (
              <div className="mb-10 rounded-xl overflow-hidden shadow-sm">
                <img
                  src={introImage.src}
                  alt={introImage.alt}
                  loading="lazy"
                  className="w-full object-cover h-48 sm:h-64 lg:h-80"
                />
              </div>
            )}
            <div className="grid gap-10 lg:grid-cols-2 lg:gap-16 items-start">
              <div>
                <div className="mb-4 inline-flex items-center gap-2 text-2xl font-bold uppercase tracking-[0.25em] text-spark">
                  <span className="h-px w-8 bg-spark" /> What We Deliver
                </div>
                <h2 className="font-display text-3xl font-bold leading-tight text-foreground lg:text-4xl">
                  {deliverHeading}
                </h2>
                <p className="mt-6 text-base font-bold leading-relaxed text-foreground/80 lg:text-lg">
                  Our certified engineers tailor each scope of work to the site, the brief and the
                  long-term operating goals — built to be safe, efficient and reliable.
                </p>
                {secondaryImage && (
                  <div className="mt-6 rounded-xl overflow-hidden shadow-sm">
                    <img
                      src={secondaryImage.src}
                      alt={secondaryImage.alt}
                      loading="lazy"
                      className="w-full object-cover h-48 sm:h-56 lg:h-80"
                    />
                  </div>
                )}
              </div>

              <div className="space-y-3">
                {deliverables.map((d) => (
                  <div
                    key={d}
                    className="rounded-xl border-l-4 border-l-spark bg-white p-5 shadow-sm transition-colors hover:bg-gray-50"
                  >
                    <p className="text-sm font-bold leading-relaxed text-[#262262]">{d}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* FEATURED PROJECTS */}
        <section className="bg-navy-deep pb-16 lg:pb-24">
          <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-10">
            <div className="mb-10">
              <div className="mb-4 inline-flex items-center gap-2 text-2xl font-bold uppercase tracking-[0.25em] text-spark">
                <span className="h-px w-8 bg-spark" /> Featured Projects
              </div>
              <h2 className="font-display text-3xl font-bold leading-tight text-foreground lg:text-4xl">
                Recent work in this sector
              </h2>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              {projects.map((p) => (
                <article
                  key={p.title + p.client}
                  className="rounded-xl border-l-4 border-l-[#d35c3c] bg-white p-6 shadow-sm transition-all hover:shadow-md lg:p-8"
                >
                  <div className="flex flex-wrap items-center justify-end gap-3">
                    <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-green-700">
                      {p.status}
                    </span>
                  </div>

                  <h3 className="mt-2 font-display text-xl font-bold leading-snug text-[#262262] lg:text-2xl">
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

                  {p.scope && (
                    <p className="mt-4 text-sm font-medium leading-relaxed text-[#262262]">
                      {p.scope}
                    </p>
                  )}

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
              {ctaLabel}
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
