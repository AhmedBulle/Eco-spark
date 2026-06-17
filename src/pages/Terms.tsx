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
    title: "Agreement to Terms",
    body: "By accessing our website or engaging our services you agree to be bound by these Terms and Conditions. If you disagree with any part of these terms please do not use our website or services.",
  },
  {
    title: "Services",
    intro: "Ecospark Electricals Ltd provides electrical engineering services including but not limited to:",
    items: [
      "Electrical design, consultancy and engineering",
      "Electrical installations for residential, commercial and industrial clients",
      "Energy management and renewable energy solutions",
      "Electrical maintenance and testing",
      "Security and surveillance systems",
      "Structured cabling and networking",
    ],
  },
  {
    title: "Quotations and Pricing",
    intro: "Our quotations and pricing are governed by the following conditions:",
    items: [
      "All quotations are valid for 30 days from date of issue",
      "Prices are subject to change without notice",
      "Final pricing may vary based on site conditions",
      "A deposit may be required before work commences",
      "All prices are in Kenya Shillings (KES) unless stated",
    ],
  },
  {
    title: "Project Execution",
    intro: "Project execution is subject to the following terms:",
    items: [
      "Work will commence upon signing of contract and receipt of deposit",
      "Project timelines are estimates and may vary due to factors beyond our control",
      "Client must provide safe and reasonable site access",
      "Any changes to scope of work must be agreed in writing",
      "Ecospark reserves the right to subcontract work",
    ],
  },
  {
    title: "Payment Terms",
    intro: "Payment terms for all projects are as follows:",
    items: [
      "Payment schedules will be outlined in the project contract",
      "Late payments may attract interest charges",
      "Ecospark reserves the right to suspend work for non-payment",
      "Final payment is due upon project completion",
      "Receipts will be issued for all payments",
    ],
  },
  {
    title: "Warranty",
    intro: "Our warranty covers contractual work as follows:",
    items: [
      "Ecospark provides a 6-month warranty on all contractual work",
      "Warranty covers defects in workmanship and materials",
      "Warranty does not cover damage caused by misuse, third party interference or acts of nature",
      "Warranty claims must be reported within the warranty period",
      "No-cost fault rectification during warranty period",
    ],
  },
  {
    title: "Health Safety and Environment",
    intro: "We are committed to maintaining safe and compliant project sites:",
    items: [
      "All work is carried out in compliance with relevant health and safety regulations",
      "Ecospark maintains zero incident culture across all project sites",
      "Client must inform Ecospark of any site-specific hazards before work commences",
      "Ecospark reserves the right to stop work if site conditions are deemed unsafe",
    ],
  },
  {
    title: "Intellectual Property",
    intro: "Intellectual property rights are governed as follows:",
    items: [
      "All designs, drawings and documents produced by Ecospark remain our intellectual property until full payment is received",
      "Client may not reproduce or share our designs without written consent",
      "Ecospark may use project photos and details for marketing purposes unless client objects in writing",
    ],
  },
  {
    title: "Limitation of Liability",
    intro: "Our liability is limited as follows:",
    items: [
      "Ecospark liability is limited to the value of the contract",
      "We are not liable for indirect or consequential losses",
      "We are not responsible for delays caused by factors beyond our control including weather, supply chain issues or client delays",
      "Client is responsible for obtaining necessary permits and approvals unless agreed otherwise",
    ],
  },
  {
    title: "Dispute Resolution",
    intro: "In the event of a dispute:",
    items: [
      "Any disputes will first be addressed through good-faith negotiation",
      "If unresolved disputes will be referred to mediation",
      "These terms are governed by the laws of Kenya",
      "Courts of Kenya shall have jurisdiction over disputes",
    ],
  },
  {
    title: "Changes to Terms",
    body: "We reserve the right to modify these terms at any time. Changes will be posted on this page with an updated date. Continued use of our services after changes constitutes acceptance of the new terms.",
  },
  {
    title: "Contact Us",
    intro: "For any questions regarding these Terms and Conditions:",
    contact: [
      "Email: ecosparkelectricalsltd@gmail.com",
      "Phone: +254728588881",
      "Address: Eastleigh 12th Street, General Waruingi Road, Nairobi, Kenya",
    ],
  },
];

export default function Terms() {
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
              Terms & Conditions
            </h1>
            <p className="mt-6 max-w-2xl text-lg font-semibold text-white/80">
              Please read these terms carefully before using our services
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
