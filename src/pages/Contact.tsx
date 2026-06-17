import { useState } from "react";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";

const contactCards = [
  { icon: "📞", title: "Phone", value: "+254728588881" },
  { icon: "✉", title: "Email", value: "ecosparkelectricalsltd@gmail.com" },
  { icon: "📍", title: "Address", value: "Eastleigh 12th Street, General Waruingi Road, Nairobi" },
  { icon: "🌐", title: "Website", value: "www.ecosparkelectricicals.co.ke" },
];

const promises = [
  { v: "100%", l: "On-Time Delivery" },
  { v: "0", l: "Safety Incidents" },
  { v: "6 Months", l: "Warranty on All Works" },
];

export default function Contact() {
  const [form, setForm] = useState({
    fullName: "",
    company: "",
    email: "",
    phone: "",
    service: "",
    description: "",
  });

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Enquiry from ${form.fullName}`);
    const body = encodeURIComponent(
      `Name: ${form.fullName}\nCompany: ${form.company}\nEmail: ${form.email}\nPhone: ${form.phone}\nService: ${form.service}\n\n${form.description}`
    );
    window.location.href = `mailto:ecosparkelectricalsltd@gmail.com?subject=${subject}&body=${body}`;
  };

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
                Contact Us
              </h3>
            </div>
            <h1 className="font-display text-4xl font-bold leading-tight text-white lg:text-6xl">
              Get In Touch
            </h1>
            <p className="mt-6 max-w-2xl text-lg font-semibold text-white/80">
              Partner with Ecospark. Power your Future.
            </p>
          </div>
        </section>

        {/* TWO COLUMN */}
        <section className="bg-navy-deep py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="grid gap-10 lg:grid-cols-2 lg:gap-12">
              {/* LEFT - FORM */}
              <div className="rounded-xl border border-border border-l-4 border-l-spark bg-navy-elevated p-6 lg:p-8">
                <div className="mb-6 inline-flex items-center gap-2">
                  <span className="h-px w-8 bg-[#d35c3c]" />
                  <h3 className="font-display text-2xl font-semibold leading-snug" style={{ color: "#d35c3c" }}>
                    Send a Message
                  </h3>
                </div>
                <form onSubmit={onSubmit} className="space-y-4">
                  <div>
                    <label className="text-sm font-bold text-[#262262]">Full Name *</label>
                    <input
                      required
                      name="fullName"
                      value={form.fullName}
                      onChange={onChange}
                      maxLength={100}
                      className="mt-1 w-full rounded-lg border border-border bg-white px-4 py-3 text-sm text-[#262262] outline-none focus:border-spark"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-bold text-[#262262]">Company Name</label>
                    <input
                      name="company"
                      value={form.company}
                      onChange={onChange}
                      maxLength={100}
                      className="mt-1 w-full rounded-lg border border-border bg-white px-4 py-3 text-sm text-[#262262] outline-none focus:border-spark"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-bold text-[#262262]">Email Address *</label>
                    <input
                      required
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={onChange}
                      maxLength={255}
                      className="mt-1 w-full rounded-lg border border-border bg-white px-4 py-3 text-sm text-[#262262] outline-none focus:border-spark"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-bold text-[#262262]">Phone Number</label>
                    <input
                      name="phone"
                      value={form.phone}
                      onChange={onChange}
                      maxLength={30}
                      className="mt-1 w-full rounded-lg border border-border bg-white px-4 py-3 text-sm text-[#262262] outline-none focus:border-spark"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-bold text-[#262262]">Service Interested In</label>
                    <select
                      name="service"
                      value={form.service}
                      onChange={onChange}
                      className="mt-1 w-full rounded-lg border border-border bg-white px-4 py-3 text-sm text-[#262262] outline-none focus:border-spark"
                    >
                      <option value="">Select a service</option>
                      <option>Intelligent Infrastructure</option>
                      <option>Energy Intelligence & Sustainability</option>
                      <option>Asset Assurance</option>
                      <option>Security & Safety</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-sm font-bold text-[#262262]">Project Description</label>
                    <textarea
                      name="description"
                      value={form.description}
                      onChange={onChange}
                      rows={5}
                      maxLength={2000}
                      className="mt-1 w-full rounded-lg border border-border bg-white px-4 py-3 text-sm text-[#262262] outline-none focus:border-spark"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full rounded-full bg-[#d35c3c] px-8 py-4 text-base font-semibold text-white transition-all hover:scale-[1.02] hover:shadow-[0_20px_50px_-15px_var(--spark)]"
                  >
                    Send Message →
                  </button>
                </form>
              </div>

              {/* RIGHT - INFO */}
              <div className="space-y-4">
                <div className="mb-2 inline-flex items-center gap-2">
                  <span className="h-px w-8 bg-[#d35c3c]" />
                  <h3 className="font-display text-2xl font-semibold leading-snug" style={{ color: "#d35c3c" }}>
                    Contact Details
                  </h3>
                </div>
                {contactCards.map((c) => (
                  <div
                    key={c.title}
                    className="flex items-start gap-4 rounded-xl border border-border border-l-4 border-l-spark bg-navy-elevated p-5"
                  >
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-spark/15 text-lg text-spark">
                      {c.icon}
                    </span>
                    <div>
                      <div className="font-display text-base font-bold" style={{ color: "#d35c3c" }}>
                        {c.title}
                      </div>
                      <div className="mt-1 text-sm font-bold text-[#262262]">{c.value}</div>
                    </div>
                  </div>
                ))}

                <div className="rounded-xl border border-border border-l-4 border-l-spark bg-navy-elevated p-6">
                  <div className="font-display text-lg font-bold" style={{ color: "#d35c3c" }}>
                    Office Hours
                  </div>
                  <ul className="mt-3 space-y-2 text-sm font-bold text-[#262262]">
                    <li className="flex gap-2"><span className="text-spark">›</span> Monday to Friday: 8:00 AM — 6:00 PM</li>
                    <li className="flex gap-2"><span className="text-spark">›</span> Saturday: 9:00 AM — 2:00 PM</li>
                    <li className="flex gap-2"><span className="text-spark">›</span> Sunday: Emergency calls only</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* MAP */}
        <section className="bg-navy py-16 lg:py-20">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="mb-6 inline-flex items-center gap-2">
              <span className="h-px w-8 bg-[#d35c3c]" />
              <h3 className="font-display text-2xl font-semibold leading-snug" style={{ color: "#d35c3c" }}>
                Find Us
              </h3>
            </div>
            <div className="mb-6 rounded-xl overflow-hidden shadow-sm">
              <img
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=80"
                alt="Modern office in Nairobi"
                loading="lazy"
                className="w-full h-64 lg:h-80 object-cover"
              />
            </div>
            <div className="overflow-hidden rounded-xl border border-border">
              <iframe
                title="Ecospark Location"
                src="https://www.google.com/maps?q=Eastleigh,+Nairobi,+Kenya&output=embed"
                width="100%"
                height="400"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </section>

        {/* PROMISE STRIP */}
        <section className="bg-navy-deep py-12 lg:py-16">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="grid gap-4 sm:grid-cols-3">
              {promises.map((p) => (
                <div
                  key={p.l}
                  className="rounded-xl border border-border border-l-4 border-l-spark bg-navy-elevated p-6 text-center"
                >
                  <div className="font-display text-3xl font-bold text-spark">{p.v}</div>
                  <p className="mt-2 text-sm font-bold leading-relaxed text-[#262262]">{p.l}</p>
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
              Ready to <span className="text-spark">Power Your Future</span>?
            </h2>
            <p className="mt-4 text-base font-semibold text-white/80 lg:text-lg">
              When you partner with Ecospark Electricals you gain a trusted partner committed to your success.
              Engineering excellence, uncompromising safety, relentless focus on client satisfaction.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
