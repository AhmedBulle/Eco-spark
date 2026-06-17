import { Link } from "react-router-dom";
import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react";

const socials = [
  { label: "LinkedIn", icon: Linkedin, href: "https://www.linkedin.com", color: "#0A66C2" },
  { label: "Twitter", icon: Twitter, href: "https://twitter.com", color: "#1DA1F2" },
  { label: "Facebook", icon: Facebook, href: "https://www.facebook.com", color: "#1877F2" },
  { label: "Instagram", icon: Instagram, href: "https://www.instagram.com", color: "#E4405F" },
];

const cols: { title: string; links: { label: string; to: string }[] }[] = [
  {
    title: "Company",
    links: [
      { label: "About", to: "/about" },
      { label: "Mission & Vision", to: "/about" },
      { label: "Careers", to: "/contact" },
      { label: "News", to: "/projects" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Intelligent Infrastructure", to: "/services/intelligent-infrastructure" },
      { label: "Energy Intelligence & Sustainability", to: "/services/energy-intelligence" },
      { label: "Asset Assurance", to: "/services/asset-assurance" },
      { label: "Security & Safety", to: "/services/security-safety" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Projects", to: "/projects" },
      { label: "Gallery", to: "/gallery" },
      { label: "Compliance", to: "/why-us" },
      { label: "Support", to: "/contact" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-[#262262] border-t border-white/10 text-white">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="max-w-md font-display text-base font-semibold leading-snug lg:text-lg">
              We specialize in comprehensive electrical designs and installation services tailored to meet the diverse
              needs of residential, commercial, and industrial projects.
            </p>
            <div className="mt-6 flex gap-3">
              {socials.map(({ label, icon: Icon, href, color }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="group grid h-10 w-10 place-items-center rounded-full border border-white/30 transition-all duration-300 hover:scale-110 hover:border-white hover:bg-white hover:shadow-lg"
                  style={{ color }}
                >
                  <Icon size={18} className="transition-transform duration-300 group-hover:scale-110" />
                </a>
              ))}
            </div>
          </div>
          {cols.map((c) => (
            <div key={c.title} className="lg:col-span-2">
              <h3 className="mt-6 font-display text-2xl font-semibold leading-snug" style={{ color: "#d35c3c" }}>
                {c.title}
              </h3>
              <ul className="mt-5 space-y-3">
                {c.links.map((l) => (
                  <li key={l.label}>
                    <Link to={l.to} className="text-sm font-semibold transition-opacity hover:opacity-80">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="lg:col-span-2">
            <h3 className="mt-6 font-display text-2xl font-semibold leading-snug" style={{ color: "#d35c3c" }}>
              Contact
            </h3>
            <ul className="mt-5 space-y-3 text-sm font-semibold">
              <li>+254728588881</li>
              <li>ecosparkelectricalsltd@gmail.com</li>
              <li>Eastleigh 12th Street, General Waruingi Road, Nairobi</li>
            </ul>
          </div>
        </div>
        <div
          className="mt-12 flex flex-col items-start justify-between gap-4 border-t pt-6 text-xs font-semibold sm:flex-row sm:items-center"
          style={{ borderColor: "rgba(255,255,255,0.3)" }}
        >
         <div className="flex flex-wrap items-center gap-x-2 text-sm text-white">
  <span>© 2025 Ecospark Electricals Ltd</span>
</div>
<div className="flex items-center gap-x-2 text-sm text-white">
  <Link to="/privacy-policy" className="hover:text-white transition-colors">
    Privacy Policy
  </Link>
  <span aria-hidden="true">·</span>
  <Link to="/terms" className="hover:text-white transition-colors">
    Terms & Conditions
  </Link>
</div>
        </div>
      </div>
    </footer>
  );
}
