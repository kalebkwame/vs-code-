import { Search, Megaphone, Monitor, TrendingUp, Sparkles } from "lucide-react";

const processSteps = [
  {
    title: "Discovery call",
    description:
      "We start with a focused conversation to understand your business goals, audience, and what growth should look like.",
    number: "1",
    cardClass: "bg-[#eaf4ff]",
    accentClass: "text-[#2b6cb0]",
  },
  {
    title: "Strategy and build",
    description:
      "We map out your website build priorities first, shaping the site structure, messaging, and conversion path, then align SEO and paid search around that foundation to fit your market and budget.",
    number: "2",
    cardClass: "bg-[#dceeff]",
    accentClass: "text-[#1d446f]",
  },
  {
    title: "Launch and improve",
    description:
      "We launch with clear reporting, then refine the campaign and website experience as results come in.",
    number: "3",
    cardClass: "bg-[#cfe6ff]",
    accentClass: "text-[#17324f]",
  },
];

const benefits = [
  "Data-driven SEO campaigns tailored to your industry",
  "Clear reporting and performance insights every month",
  "A local-first approach for Toronto and nearby markets",
];

export default function Home() {
  return (
    <main className="relative overflow-x-hidden bg-[#dceeff]">
      <section className="relative overflow-hidden bg-[#0f2b4d] px-6 py-24 text-white sm:px-10 lg:px-16">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(126,200,255,0.25),_transparent_40%)]" />
        <div className="absolute -right-10 top-10 h-56 w-56 rounded-full bg-[#7ec8ff]/20 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-40 w-40 rounded-full bg-[#5faee8]/20 blur-3xl" />
        <div className="relative mx-auto flex max-w-6xl flex-col gap-10">
          <div className="max-w-4xl space-y-6">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#7ec8ff]">
              Toronto SEO, Google Ads & Website Agency
            </p>
            <h1 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
              Grow your business with search marketing and websites that actually convert.
            </h1>
            <p className="max-w-2xl text-lg text-[#dceeff] sm:text-xl">
              KW Growth builds SEO strategies, paid search campaigns, and high-performing websites for local businesses that want more visibility, qualified leads, and a stronger online presence.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="/contact"
                className="rounded-full bg-[#7ec8ff] px-6 py-3 font-semibold text-[#0f2b4d] transition hover:bg-[#a8dcff]"
              >
                Book a Free Audit
              </a>
              <a
                href="/services"
                className="rounded-full border border-[#7ec8ff] px-6 py-3 font-semibold text-white transition hover:border-[#a8dcff] hover:text-[#a8dcff]"
              >
                Explore Services
              </a>
            </div>
          </div>

          <div className="rounded-2xl border border-[#274f74] bg-[#1b3b5a]/85 p-6 text-[#dceeff] shadow-[0_0_35px_rgba(126,200,255,0.16)]">
            <p className="text-lg font-semibold text-white">What you can expect</p>
            <p className="mt-2 max-w-2xl">
              Clear strategy, transparent communication, and practical growth advice tailored to your business goals.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#cfe6ff] px-6 py-20 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-6xl space-y-10">
          <div className="max-w-3xl space-y-4">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#2b6cb0]">
              How we work
            </p>
            <h2 className="text-3xl font-bold text-[#0f2b4d] sm:text-4xl">
              A clear path from first conversation to measurable growth.
            </h2>
            <p className="text-lg text-[#315d87]">
              We keep the process straightforward and collaborative so your SEO, paid search, and website build strategy feels structured from day one.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-3">
            {processSteps.map((step) => (
              <div key={step.title} className={`rounded-3xl border border-[#8fb9e7] ${step.cardClass} p-8 shadow-[0_0_30px_rgba(126,200,255,0.12)]`}>
                <p className={`text-sm font-semibold uppercase tracking-[0.3em] ${step.accentClass}`}>{step.number}</p>
                <h3 className="mt-4 text-2xl font-semibold text-[#0f2b4d]">{step.title}</h3>
                <p className="mt-3 text-[#315d87]">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#183854] px-6 py-20 sm:px-10 lg:px-16">
        <div className="mx-auto grid max-w-6xl gap-10 rounded-3xl border border-[#8fb9e7] bg-[#102b49] p-8 text-white shadow-[0_0_45px_rgba(126,200,255,0.16)] lg:grid-cols-[1.2fr_0.8fr] lg:p-12">
          <div className="space-y-4">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#7ec8ff]">What every engagement includes</p>
            <h2 className="text-3xl font-bold sm:text-4xl">
              Strategy, execution, and support that keeps momentum going.
            </h2>
            <p className="text-lg text-[#dceeff]">
              Every partnership is tailored to your audience, your goals, and the channels that will create the most impact.
            </p>
          </div>

          <div className="rounded-2xl bg-[#183854] p-6">
            <div className="mb-4 inline-flex rounded-2xl bg-[#eaf4ff] p-3 text-[#2b6cb0]">
              <TrendingUp size={24} />
            </div>
            <ul className="space-y-3 text-[#dceeff]">
              {benefits.map((benefit) => (
                <li key={benefit} className="flex gap-3">
                  <Sparkles size={18} className="mt-1 text-[#7ec8ff]" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-[#cfe6ff] px-6 py-20 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-4xl rounded-3xl border border-[#8fb9e7] bg-[#1d446f] p-8 text-center shadow-[0_0_40px_rgba(29,68,111,0.24)] text-white">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#2b6cb0]">Ready to grow?</p>
          <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
            Let’s build a search strategy that brings you more customers.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-[#dceeff]">
            Schedule a consultation and we’ll review your current SEO, ads, and website performance.
          </p>
          <a
            href="/contact"
            className="mt-8 inline-flex rounded-full bg-[#0f2b4d] px-6 py-3 font-semibold text-white transition hover:bg-[#17324f]"
          >
            Get Your Free Strategy Call
          </a>
        </div>
      </section>
    </main>
  );
}