import { useState } from "react";
import { Link } from "react-router-dom";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import galleryElectrical from "@/assets/gallery-electrical.jpg";
import gallerySolar from "@/assets/gallery-solar.jpg";
import galleryCctv from "@/assets/gallery-cctv.jpg";
import galleryCabling from "@/assets/gallery-cabling.jpg";
import projectAutomation from "@/assets/project-automation.jpg";
import projectInfrastructure from "@/assets/project-infrastructure.jpg";
import projectSolar from "@/assets/project-solar.jpg";
import heroPower from "@/assets/hero-power.jpg";

const categories = ["All", "Electrical", "Solar", "CCTV", "Cabling", "Infrastructure"] as const;
type Category = (typeof categories)[number];

const items: { src: string; category: Exclude<Category, "All">; caption: string }[] = [
  { src: galleryElectrical, category: "Electrical", caption: "Electrical Installation Works" },
  { src: gallerySolar, category: "Solar", caption: "Solar PV System Installation" },
  { src: galleryCctv, category: "CCTV", caption: "CCTV Surveillance System" },
  { src: galleryCabling, category: "Cabling", caption: "Structured Cabling Network" },
  { src: projectAutomation, category: "Electrical", caption: "Smart Automation Project" },
  { src: projectInfrastructure, category: "Infrastructure", caption: "Infrastructure Development" },
  { src: projectSolar, category: "Solar", caption: "Renewable Energy Project" },
  { src: heroPower, category: "Infrastructure", caption: "Power Distribution System" },
];

export default function Gallery() {
  const [active, setActive] = useState<Category>("All");
  const visible = active === "All" ? items : items.filter((i) => i.category === active);

  return (
    <div className="min-h-screen bg-navy-deep">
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
                Gallery
              </h3>
            </div>
            <h1 className="font-display text-4xl font-bold leading-tight text-white lg:text-6xl">
              Our Work in Pictures
            </h1>
            <p className="mt-6 max-w-2xl text-lg font-semibold text-white/80">
              Real projects. Real results. Across Kenya.
            </p>
          </div>
        </section>

        {/* FILTER + GRID */}
        <section className="bg-navy-deep py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="flex flex-wrap gap-3">
              {categories.map((c) => {
                const isActive = c === active;
                return (
                  <button
                    key={c}
                    onClick={() => setActive(c)}
                    className={
                      "h-11 rounded-full px-5 text-sm font-semibold transition-colors " +
                      (isActive
                        ? "bg-[#d35c3c] text-white"
                        : "border border-[#262262] text-[#262262] hover:bg-[#d35c3c] hover:text-white")
                    }
                  >
                    {c}
                  </button>
                );
              })}
            </div>

            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {visible.map((it) => (
                <figure
                  key={it.src + it.caption}
                  className="group relative overflow-hidden rounded-xl shadow-sm"
                >
                  <img
                    src={it.src}
                    alt={it.caption}
                    loading="lazy"
                    className="aspect-square w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 flex flex-col items-start justify-end gap-2 bg-[#262262]/70 p-5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#d35c3c]">
                      {it.category}
                    </span>
                    <figcaption className="font-display text-base font-semibold text-white">
                      {it.caption}
                    </figcaption>
                  </div>
                </figure>
              ))}
            </div>

            {/* UPLOAD NOTE */}
            <div className="mt-12 rounded-xl bg-gray-50 p-8 text-center">
              <h3 className="font-display text-2xl font-bold text-[#262262]">
                More projects being added
              </h3>
              <p className="mx-auto mt-3 max-w-2xl text-sm font-semibold leading-relaxed text-[#262262] lg:text-base">
                We continuously update this gallery as projects are completed. Check back regularly
                for the latest work from our team across Kenya.
              </p>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-[#262262] py-16 lg:py-20">
          <div className="mx-auto max-w-7xl px-6 text-center lg:px-10">
            <h2 className="font-display text-3xl font-bold leading-tight text-white lg:text-4xl">
              Seen enough? Lets build something together.
            </h2>
            <Link
              to="/contact"
              className="mt-8 inline-flex h-12 items-center gap-2 rounded-full btn-blue px-7 text-sm font-semibold transition-transform hover:scale-[1.03]"
            >
              Start a Project <span aria-hidden>→</span>
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
