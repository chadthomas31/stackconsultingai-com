import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Phone,
  PhoneCall,
  Bot,
  Workflow,
  FileText,
  Search,
  ClipboardList,
  Hammer,
  Rocket,
  MapPin,
} from "lucide-react";

import CallOptions from "@/components/CallOptions";

export const metadata: Metadata = {
  title: "AI Consulting in Orange County | Stack Consulting AI",
  description:
    "Founder-led AI consulting in Orange County. We build voice agents, chatbots, and automations for SoCal small businesses. Real OC team, no offshore handoffs. Free assessment.",
  keywords: [
    "AI consulting Orange County",
    "AI consulting for small businesses",
    "AI consulting Irvine",
    "AI consulting Newport Beach",
    "AI consulting San Clemente",
    "AI automation Orange County",
    "AI agency Orange County",
    "small business AI consulting",
    "Southern California AI consultant",
    "OC AI consulting firm",
  ],
  alternates: {
    canonical:
      "https://stackconsultingai.com/services/ai-consulting-orange-county",
  },
  openGraph: {
    title: "AI Consulting for Small Businesses in Orange County",
    description:
      "Founder-led AI consulting in Orange County. We build voice agents, chatbots, and automations for SoCal small businesses. No offshore handoffs.",
    url: "https://stackconsultingai.com/services/ai-consulting-orange-county",
    type: "website",
  },
};

const ocCities = [
  "Irvine",
  "Newport Beach",
  "Costa Mesa",
  "Mission Viejo",
  "San Clemente",
  "Aliso Viejo",
  "Laguna Niguel",
  "Dana Point",
  "Lake Forest",
  "Santa Ana",
  "Anaheim",
  "Huntington Beach",
];

const cityPages = [
  {
    name: "Irvine",
    href: "/services/ai-consulting-irvine",
    note: "About 25 minutes from us. Professional offices around Spectrum and Quail Hill, and medical practices near UCI.",
  },
  {
    name: "Newport Beach",
    href: "/services/ai-consulting-newport-beach",
    note: "About 30 minutes away. We meet at Fashion Island, in Corona del Mar, or at your office.",
  },
  {
    name: "Costa Mesa",
    href: "/services/ai-consulting-costa-mesa",
    note: "About 35 minutes away. Restaurants, retail and design studios around SOCO and The LAB.",
  },
  {
    name: "Mission Viejo",
    href: "/services/ai-consulting-mission-viejo",
    note: "About 15 minutes away. Offices and service businesses along Crown Valley.",
  },
  {
    name: "San Clemente",
    href: "/services/ai-consulting-san-clemente",
    note: "Our home base. Coffee at Bear Coast or HJ Patty's to talk through a project.",
  },
];

const otherCities = ocCities.filter(
  (city) => !cityPages.some((c) => c.name === city),
);

const whatWeBuild = [
  {
    icon: PhoneCall,
    title: "AI receptionist and answering service",
    description:
      "Answers every call, books the appointment and texts you the details. Call (949) 749-0001 to hear the one that answers our own line.",
    href: "/services/ai-receptionist-orange-county",
  },
  {
    icon: Workflow,
    title: "Business automation",
    description:
      "Connect your CRM, calendar, email and accounting so leads, invoices and follow-ups move without anyone copying them between tabs.",
    href: "/services/business-automation-orange-county",
  },
  {
    icon: FileText,
    title: "Website and automation audit",
    description:
      "We review your site, forms and phone path and list the leaks, starting with where callers and form leads go unanswered.",
    href: "/services/website-automation-audit-orange-county",
  },
  {
    icon: Bot,
    title: "Trade demos you can call",
    description:
      "HVAC, plumbing, auto and medspa call flows, each built for the questions that trade's callers actually ask.",
    href: "/demos",
  },
];

const realResults = [
  {
    metric: "40%",
    label: "More booked appointments",
    detail:
      "Fix It San Clemente shipped a custom booking system + automated follow-ups. Appointments up 40% inside 90 days.",
  },
  {
    metric: "2x",
    label: "Lead volume",
    detail:
      "Strategic Sync rebuilt their site, automation flow, and inbound IVR. Leads doubled within the first quarter.",
  },
  {
    metric: "<5 min",
    label: "Speed-to-lead",
    detail:
      "Inbound forms now trigger an AI follow-up call within 5 minutes. Conversion rates jumped vs. the 24-hour email reply they had before.",
  },
];

const processSteps = [
  {
    icon: Search,
    step: "01",
    title: "Free AI Assessment",
    description:
      "30-minute call. We map your current workflows, find the highest-ROI place to start, and tell you honestly if AI is the right move yet. No pitch deck.",
  },
  {
    icon: ClipboardList,
    step: "02",
    title: "Fixed-Price Scope",
    description:
      "We write a one-page scope with deliverables, tools, timeline, and a fixed price. You approve before any code gets written.",
  },
  {
    icon: Hammer,
    step: "03",
    title: "Build & Test",
    description:
      "Most projects ship in 2\u20136 weeks. We build on your stack, test against your real data, and document everything as we go so your team isn't locked out later.",
  },
  {
    icon: Rocket,
    step: "04",
    title: "Launch & Hand Over",
    description:
      "Deploy, train your team, monitor for 30 days. Repo and credentials go to you. We stay on a small monthly retainer if you want ongoing support \u2014 not required.",
  },
];

const faqs = [
  {
    q: "Are you actually in Orange County, or just SEO-targeting OC?",
    a: "We're based in South Orange County (San Clemente area) and serve clients across all of OC: Irvine, Newport Beach, Costa Mesa, Mission Viejo, Aliso Viejo, Laguna Niguel, Dana Point, Lake Forest, Santa Ana, Anaheim, Huntington Beach. Local meetings welcome. Same time zone always.",
  },
  {
    q: "What does a typical AI project cost for a small business?",
    a: "AI integrations and automations are usually $2,000\u2013$15,000 depending on scope. AI receptionists start with a free 14-day pilot, then $49\u2013$499 a month with no setup fee. Websites with built-in AI start around $3,000. Want advice before committing to a project? Consulting is $150 an hour, and the first 30-minute call is free. Projects get a fixed quote up front, so there are no open-ended hourly bills.",
  },
  {
    q: "My business feels too small for AI. Are you still a fit?",
    a: "Small businesses are the whole reason we exist. The AI consultancies pitching enterprises ignore companies under 50 employees because the deals are too small for them. We've built voice agents, automations, and AI chatbots for shops with 2\u201320 employees. Most of our clients fit that profile.",
  },
];

const SERVICE_URL =
  "https://stackconsultingai.com/services/ai-consulting-orange-county";

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${SERVICE_URL}#service`,
  name: "AI Consulting for Small Businesses in Orange County",
  description:
    "Founder-led AI consulting, voice agents, chatbots, and workflow automation for small businesses across Orange County and Southern California.",
  provider: {
    "@type": "LocalBusiness",
    "@id": "https://stackconsultingai.com/#organization",
    name: "Stack Consulting AI",
  },
  areaServed: [
    {
      "@type": "AdministrativeArea",
      name: "Orange County, California",
    },
    ...ocCities.map((city) => ({
      "@type": "City",
      name: city,
      containedInPlace: {
        "@type": "AdministrativeArea",
        name: "Orange County, California",
      },
    })),
  ],
  serviceType: "AI Consulting",
  category: "Business Consulting",
  audience: {
    "@type": "BusinessAudience",
    audienceType: "Small Business",
  },
  offers: [
    {
      "@type": "Offer",
      description: "Free 30-minute AI assessment for Orange County small businesses.",
      priceCurrency: "USD",
      price: "0",
    },
    {
      "@type": "Offer",
      name: "AI consulting hour",
      description: "Hourly AI consulting with Chad McCluskey.",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: "150",
        priceCurrency: "USD",
        unitCode: "HUR",
      },
    },
  ],
  url: SERVICE_URL,
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: f.a,
    },
  })),
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://stackconsultingai.com/",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Services",
      item: "https://stackconsultingai.com/services",
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "AI Consulting Orange County",
      item: SERVICE_URL,
    },
  ],
};

export default function OcAiConsultingPage() {
  return (
    <main className="min-h-screen bg-white">

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      {/* Hero */}
      <section className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-soft via-white to-white" />
        <div className="max-w-6xl mx-auto px-4">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex items-center gap-2 text-sm text-muted-foreground">
              <li>
                <Link href="/" className="hover:text-brand transition-colors">
                  Home
                </Link>
              </li>
              <li>/</li>
              <li>
                <Link
                  href="/services"
                  className="hover:text-brand transition-colors"
                >
                  Services
                </Link>
              </li>
              <li>/</li>
              <li className="text-navy-900 font-medium">
                AI Consulting Orange County
              </li>
            </ol>
          </nav>

          {/* Kicker */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-border bg-white text-navy-900 text-xs font-medium mb-8">
            <MapPin className="w-3.5 h-3.5 text-brand" />
            <span>Orange County · AI Consulting · Founder-led</span>
          </div>

          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-navy-900 leading-[1.05] mb-6 max-w-5xl">
            AI consulting for small businesses{" "}
            <span className="text-brand">in Orange County.</span>
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mb-10 leading-relaxed">
            We build the voice agents, chatbots, and automations that actually
            move the needle for OC small businesses. Real Southern California
            team. Founder writes the code. No offshore handoffs.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 items-start mb-10">
            <Link
              href="/#assessment"
              className="btn-cta-call inline-flex items-center gap-2 text-base"
            >
              <Phone className="w-4 h-4" />
              Get your free AI assessment
            </Link>
            <Link
              href="/#contact"
              className="btn-ghost inline-flex items-center gap-2 text-base"
            >
              Talk to Chad
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <p className="text-sm text-muted-foreground">
            10+ Southern California businesses shipping on this stack since 2025.
          </p>
        </div>
      </section>

      {/* Reality check */}
      <section className="py-20 bg-soft">
        <div className="max-w-4xl mx-auto px-4">
          <span className="section-kicker">The reality</span>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-navy-900 mt-3 mb-6 tracking-tight">
            You&rsquo;ve been pitched by 3 &ldquo;AI agencies&rdquo; this month.
            They all sound the same.
          </h2>
          <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
            One promised &ldquo;AI transformation in 90 days,&rdquo; quietly
            outsourcing the build to an overseas dev shop. One sent a 40-slide
            strategy deck and a $25,000 retainer ask before anything ships. One
            wanted you on a six-month engagement before they&rsquo;d demo
            anything live.
          </p>
          <p className="text-lg text-navy-900 font-semibold leading-relaxed">
            We do the opposite. Free assessment. Live demo on the homepage you
            can call right now. Fixed scope, fixed price, working pilot in 2&ndash;6
            weeks. You own the code.
          </p>
        </div>
      </section>

      {/* Pick your city */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4">
          <div className="max-w-3xl mb-10">
            <span className="section-kicker">Where we work</span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-navy-900 mt-3 mb-4 tracking-tight">
              Pick your city
            </h2>
            <p className="text-lg text-muted-foreground">
              We&rsquo;re based in San Clemente and meet Orange County clients in
              person. Each city page covers the businesses we see there and where
              we meet.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {cityPages.map((c) => (
              <Link
                key={c.href}
                href={c.href}
                className="group p-6 rounded-md bg-white border border-border hover:border-navy-900/30 transition-all duration-300 hover:shadow-[0_8px_32px_rgba(0,18,46,0.10)]"
              >
                <div className="flex items-center gap-2 mb-2">
                  <MapPin className="w-4 h-4 text-brand" />
                  <h3 className="font-heading text-lg font-semibold text-navy-900 group-hover:text-brand">
                    {c.name}
                  </h3>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {c.note}
                </p>
              </Link>
            ))}
            <Link
              href="/services/ai-receptionist-orange-county"
              className="group p-6 rounded-md bg-navy-900 text-white border border-navy-900"
            >
              <div className="flex items-center gap-2 mb-2">
                <PhoneCall className="w-4 h-4 text-brand-soft" />
                <h3 className="font-heading text-lg font-semibold">
                  Just need the phones answered?
                </h3>
              </div>
              <p className="text-sm text-white/75 leading-relaxed">
                See the AI receptionist and answering service we build for Orange
                County businesses.
              </p>
            </Link>
          </div>
          <p className="text-sm text-muted-foreground mt-8">
            We also work with clients in {otherCities.join(", ")}, and across
            Southern California.
          </p>
        </div>
      </section>

      {/* What we actually build */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <span className="section-kicker">What we build</span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-navy-900 mt-3 mb-4 tracking-tight">
              What Orange County businesses hire us for
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Most projects start with one of these four.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {whatWeBuild.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.title}
                  href={item.href}
                  className="group p-6 rounded-md bg-white border border-border hover:border-navy-900/30 transition-all duration-300 hover:shadow-[0_8px_32px_rgba(0,18,46,0.10)]"
                >
                  <div className="p-2.5 rounded-md bg-brand-soft text-brand w-fit mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-heading text-lg font-semibold text-navy-900 mb-2 group-hover:text-brand">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {item.description}
                  </p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Real results */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <span className="section-kicker">Proof</span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-navy-900 mt-3 mb-4 tracking-tight">
              Real OC clients. Real numbers.
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Specific outcomes, not hand-wavy &ldquo;AI transformation.&rdquo;
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {realResults.map((r) => (
              <div
                key={r.label}
                className="p-8 rounded-md bg-white border border-border text-center"
              >
                <div className="font-heading text-5xl font-bold text-brand mb-2">
                  {r.metric}
                </div>
                <div className="font-heading text-lg font-semibold text-navy-900 mb-3">
                  {r.label}
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {r.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 bg-soft">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <span className="section-kicker">How it works</span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-navy-900 mt-3 mb-4 tracking-tight">
              From free assessment to live system in 2&ndash;6 weeks
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {processSteps.map((s) => {
              const Icon = s.icon;
              return (
                <div
                  key={s.step}
                  className="relative p-8 rounded-md bg-white border border-border"
                >
                  <span className="absolute top-4 right-4 font-heading text-5xl font-bold text-brand-soft">
                    {s.step}
                  </span>
                  <div className="p-2.5 rounded-md bg-brand-soft text-brand w-fit mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-heading text-lg font-semibold text-navy-900 mb-2">
                    {s.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {s.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-soft">
        <div className="max-w-3xl mx-auto px-4">
          <div className="text-center mb-12">
            <span className="section-kicker">FAQ</span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-navy-900 mt-3 mb-4 tracking-tight">
              Questions OC small businesses ask before hiring us
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((f) => (
              <details
                key={f.q}
                className="group rounded-md bg-white border border-border p-5 open:border-brand/40 transition-colors"
              >
                <summary className="cursor-pointer list-none font-heading font-semibold text-navy-900 flex items-start justify-between gap-4">
                  <span>{f.q}</span>
                  <span
                    aria-hidden
                    className="text-brand transition-transform group-open:rotate-45 mt-0.5 text-xl leading-none"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                  {f.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-navy-900 mb-6 tracking-tight">
            Ready to see what AI can actually do for your OC business?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto">
            Free 30-minute AI assessment. We map your workflows, find the
            highest-ROI place to start, and give you an honest answer &mdash; even
            if that answer is &ldquo;not yet.&rdquo;
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/#assessment"
              className="btn-cta-call inline-flex items-center justify-center gap-2 text-base"
            >
              <Phone className="w-4 h-4" />
              Book your free AI assessment
            </Link>
            <CallOptions label="Talk to Chad" variant="ghost" />
          </div>
          <p className="text-xs text-muted-foreground mt-6">
            Phone: (949) 749-0001 · Or pick a meeting platform above
          </p>
        </div>
      </section>

    </main>
  );
}
