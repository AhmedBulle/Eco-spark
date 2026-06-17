import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import logo from "@/assets/ecospark-logo.png";

const links: { to: string; label: string }[] = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/projects", label: "Projects" },
  { to: "/why-us", label: "Why Us" },
  { to: "/gallery", label: "Gallery" },
  { to: "/contact", label: "Contact" },
];

export function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
        <Link to="/" className="flex items-center gap-3">
          <img
            src={logo}
            alt="Ecospark Electricals"
            width={240}
            height={80}
            className="h-14 w-auto lg:h-20 mix-blend-multiply"
          />
        </Link>

        <div className="hidden items-center gap-8 lg:flex">
          <nav className="flex items-center gap-6">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className="text-sm font-semibold text-[#262262] transition-colors hover:text-spark"
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-full btn-blue px-4 py-2 text-xs font-semibold transition-transform hover:scale-[1.03]"
          >
            Get Consultation
            <span aria-hidden>→</span>
          </Link>
        </div>

        <button aria-label="Toggle menu" onClick={() => setOpen((v) => !v)} className="lg:hidden text-[#262262]">
          <div className="space-y-1.5">
            <span className="block h-0.5 w-6 bg-[#262262]" />
            <span className="block h-0.5 w-6 bg-[#262262]" />
            <span className="block h-0.5 w-4 bg-spark" />
          </div>
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-gray-100 bg-white">
          <div className="flex flex-col gap-1 px-6 py-4">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-3 text-sm font-semibold text-[#262262] hover:bg-gray-50 hover:text-spark"
              >
                {l.label}
              </Link>
            ))}
            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center rounded-full btn-blue px-5 py-3 text-sm font-semibold"
            >
              Get Consultation
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
