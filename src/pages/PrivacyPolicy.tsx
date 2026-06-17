import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";

type Section =
  | {
      title: string;
      body: string;
      intro?: string;
      items?: string[];
      contact?: string[];
    }
  | {
      title: string;
      intro: string;
      items: string[];
      body?: string;
      contact?: string[];
    }
  | {
      title: string;
      intro: string;
      contact: string[];
      body?: string;
      items?: string[];
    };

const sections: Section[] = [
  {
    title: "Introduction",
    body: "Ecospark Electricals Ltd is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose and safeguard your information when you visit our website www.ecosparkelectricals.co.ke or contact us for our services.",
  },
  {
    title: "Information We Collect",
    intro: "Personal Information:",
    items: [
      "Full name and company name",
      "Email address and phone number",
      "Physical address and location",
      "Project details and requirements",
      "Any information you provide via our contact form",
    ],
  },
  {
    title: "How We Use Your Information",
    intro: "We use the information we collect to:",
    items: [
      "To respond to your enquiries and provide quotes",
      "To deliver our electrical engineering services",
      "To send project updates and communications",
      "To improve our website and services",
      "To comply with legal obligations",
      "To send service-related notifications",
    ],
  },
  {
    title: "Information Sharing",
    intro: "We do not sell, trade or rent your personal information to third parties. We may share your information with:",
    items: [
      "Trusted service partners who assist in our operations",
      "Legal authorities when required by law",
      "Professional advisors such as lawyers and accountants",
    ],
  },
  {
    title: "Data Security",
    body: "We implement appropriate technical and organizational security measures to protect your personal information against unauthorized access, alteration, disclosure or destruction. All data is stored securely and access is restricted to authorized personnel only.",
  },
  {
    title: "Cookies",
    body: "Our website may use cookies to enhance your browsing experience. You can choose to disable cookies through your browser settings. Note that some features of the website may not function properly without cookies.",
  },
  {
    title: "Third Party Links",
    body: "Our website may contain links to third party websites. We are not responsible for the privacy practices of those websites and encourage you to read their privacy policies.",
  },
  {
    title: "Your Rights",
    intro: "You have the right to:",
    items: [
      "Access the personal information we hold about you",
      "Request correction of inaccurate information",
      "Request deletion of your personal information",
      "Withdraw consent at any time",
      "Lodge a complaint with relevant authorities",
    ],
  },
  {
    title: "Children's Privacy",
    body: "Our services are not directed to individuals under the age of 18. We do not knowingly collect personal information from children.",
  },
  {
    title: "Changes to This Policy",
    body: "We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new policy on this page with an updated date.",
  },
  {
    title: "Contact Us",
    intro: "If you have any questions about this Privacy Policy please contact us:",
    contact: [
      "Email: ecosparkelectricalsltd@gmail.com",
      "Phone: +254728588881",
      "Address: Eastleigh 12th Street, General Waruingi Road, Nairobi, Kenya",
    ],
  },
];

export default function PrivacyPolicy() {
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
                Legal
              </h3>
            </div>
            <h1 className="font-display text-4xl font-bold leading-tight text-white lg:text-6xl">
              Privacy Policy
            </h1>
            <p className="mt-6 max-w-2xl text-lg font-semibold text-white/80">
              How we collect, use and protect your information
            </p>
            <p className="mt-4 text-sm font-semibold text-white/60">Last updated: January 2025</p>
          </div>
        </section>

        {/* CONTENT */}
        <section className="bg-navy-deep py-16 lg:py-24">
          <div className="mx-auto max-w-4xl px-6 lg:px-10">
            <div className="space-y-6">
              {sections.map((s) => (
                <article
                  key={s.title}
                  className="rounded-xl border border-border border-l-4 border-l-spark bg-white p-6 shadow-sm transition-colors hover:bg-gray-50"
                >
                  <h2 className="font-display text-xl font-bold text-[#262262] lg:text-2xl">
                    {s.title}
                  </h2>

                  {s.body && (
                    <p className="mt-4 text-sm font-bold leading-relaxed text-[#262262]/90 lg:text-base">
                      {s.body}
                    </p>
                  )}

                  {s.intro && (
                    <p className="mt-4 text-sm font-bold leading-relaxed text-[#262262]/90 lg:text-base">
                      {s.intro}
                    </p>
                  )}

                  {s.items && s.items.length > 0 && (
                    <ul className="mt-3 space-y-2">
                      {s.items.map((item) => (
                        <li key={item} className="flex gap-2 text-sm font-semibold leading-relaxed text-[#262262]">
                          <span className="text-spark">›</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}

                  {s.contact && s.contact.length > 0 && (
                    <div className="mt-4 space-y-1">
                      {s.contact.map((line) => (
                        <p key={line} className="text-sm font-semibold leading-relaxed text-[#262262]">
                          {line}
                        </p>
                      ))}
                    </div>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
