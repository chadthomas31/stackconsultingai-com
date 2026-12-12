import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const URL = "https://stackconsultingai.com/services/ai-search-visibility";
const LAST_CHECKED = "December 12, 2026";

export const metadata: Metadata = {
  title: "AI Search Visibility for Local Businesses | Stack Consulting AI",
  description:
    "Get your local business named when customers ask ChatGPT, Claude, Gemini, or Perplexity who to hire. Free first check, then $297 or $497 a month, no contract. Orange County, CA.",
  alternates: { canonical: URL },
  openGraph: {
    title: "AI Search Visibility for Local Businesses | Stack Consulting AI",
    description:
      "We check whether ChatGPT and Claude name your business, fix what we can, and report every month. Free first check.",
    url: URL,
    type: "website",
  },
};

const steps = [
  {
    title: "1. Run the test",
    body: "We ask ChatGPT, Claude, Perplexity, and Google's AI the questions your customers ask, like \"best HVAC company in Mission Viejo.\" You see who gets named, and whether you are one of them.",
  },
  {
    title: "2. Give the AI the facts",
    body: "A short file for AI tools (llms.txt), a facts page written for AI assistants, and an honest comparison page for your trade and city. We tell Bing and Brave your site exists and check that your site does not block AI tools.",
  },
  {
    title: "3. Get the outside proof",
    body: "AI tools decide mostly from what other people say about you. We help you ask real customers for honest reviews and ask the \"best of\" lists that left you out to add you.",
  },
  {
    title: "4. Ask how they found you",
    body: "We add one question to your contact form or phone script: \"How did you find us?\" with an AI option. Then you hear it in your customers' own words.",
  },
  {
    title: "5. Report every month",
    body: "One page: the questions, the date, which AI named you and who else it named, what we did, and what is next.",
  },
];

const plans = [
  {
    name: "Starter",
    price: "$297",
    features: [
      "The test every month: 10 customer questions in ChatGPT, Claude, Perplexity, and Google's AI, with screenshots",
      "First month: llms.txt, a facts page for AI assistants, and one comparison page",
      "Bing and Brave told your site exists; AI tools checked for access",
      "\"How did you find us?\" added to your form or phone script",
      "A review request message ready to send after each job",
      "One-page monthly report",
    ],
  },
  {
    name: "Growth",
    price: "$497",
    features: [
      "Everything in Starter",
      "Two new answer pages a month, written from your real facts",
      "\"You left us off\" emails to the lists for your trade and city (sent with your OK)",
      "Your name, address, and phone checked monthly on Google, Bing, Apple Maps, and Yelp",
      "Review requests set up to go out automatically after each job",
    ],
  },
];

const faqs = [
  {
    q: "Can you guarantee ChatGPT will recommend my business?",
    a: "No. Nobody controls what ChatGPT, Claude, or Google's AI say. We promise the work and a monthly report that shows, question by question, whether you were named.",
  },
  {
    q: "How much does AI search visibility cost?",
    a: "The first check is free. After that it is $297 a month (Starter) or $497 a month (Growth), with no contract.",
  },
  {
    q: "How long until an AI names my business?",
    a: "It depends on how much other people already say about you online. Search engines can take weeks to read new pages. We re-run the same questions every month so you can see what changed.",
  },
  {
    q: "Do I need a new website?",
    a: "No. We add a few pages and a small text file to the site you have. If someone else manages your site, we send them the files.",
  },
  {
    q: "Will you write reviews for me?",
    a: "No. We only help you ask real customers for honest reviews. Fake reviews break the rules of every review site and AI tools tend to discount them.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "AI Search Visibility",
      serviceType: "AI search visibility (answer engine optimization) for local businesses",
      url: URL,
      provider: {
        "@type": "ProfessionalService",
        name: "Stack Consulting AI",
        url: "https://stackconsultingai.com",
        telephone: "+1-949-749-0001",
      },
      areaServed: ["Orange County, CA", "Southern California", "United States"],
      offers: [
        { "@type": "Offer", name: "Free AI visibility check", price: "0", priceCurrency: "USD" },
        { "@type": "Offer", name: "Starter", price: "297", priceCurrency: "USD", description: "Per month, no contract" },
        { "@type": "Offer", name: "Growth", price: "497", priceCurrency: "USD", description: "Per month, no contract" },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export default function AiSearchVisibilityPage() {
  return (
    <main className="min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="pt-32 pb-16 px-4 bg-gradient-to-br from-primary/10 via-background to-background">
        <div className="max-w-4xl mx-auto">
          <nav aria-label="Breadcrumb" className="mb-8 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-primary">Home</Link> /{" "}
            <Link href="/services" className="hover:text-primary">Services</Link> /{" "}
            <span className="text-foreground font-medium">AI Search Visibility</span>
          </nav>
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Get named when customers ask AI who to hire
          </h1>
          <p className="text-xl text-muted-foreground mb-4 max-w-3xl">
            Stack Consulting AI checks whether ChatGPT, Claude, Gemini, and Perplexity name your
            local business, fixes what can be fixed, and reports every month. The first check is
            free; after that it is $297 or $497 a month with no contract.
          </p>
          <p className="text-muted-foreground mb-8 max-w-3xl">
            More people now ask an AI &ldquo;who should I hire?&rdquo; where they used to search
            Google. The AI usually names about three companies. Most local businesses have never
            checked whether they are one of them.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="/book"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold text-lg hover:bg-primary/90"
            >
              Get a free AI visibility check
              <ArrowRight className="w-5 h-5" />
            </Link>
            <a
              href="tel:+19497490001"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-secondary text-secondary-foreground rounded-lg font-semibold text-lg hover:bg-secondary/80"
            >
              Call (949) 749-0001
            </a>
          </div>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-8">What we do each month</h2>
          <div className="space-y-6">
            {steps.map((s) => (
              <div key={s.title} className="p-6 rounded-xl bg-card border border-border">
                <h3 className="text-lg font-semibold mb-2">{s.title}</h3>
                <p className="text-muted-foreground">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-secondary/30">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-2">Plans</h2>
          <p className="text-muted-foreground mb-8">
            Free first check. Monthly after that, no contract. Prices last checked {LAST_CHECKED}.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {plans.map((p) => (
              <div key={p.name} className="p-8 rounded-xl bg-card border border-border">
                <h3 className="text-2xl font-bold">{p.name}</h3>
                <p className="text-3xl font-bold my-4">
                  {p.price}
                  <span className="text-base font-normal text-muted-foreground"> / month</span>
                </p>
                <ul className="space-y-3">
                  {p.features.map((f) => (
                    <li key={f} className="flex gap-3 text-sm">
                      <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-4">What we will not do</h2>
          <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
            <li>Promise that an AI will name you. We promise the work and the report.</li>
            <li>Write, buy, or trade reviews.</li>
            <li>Put anything on your site that is not true, or anything without a date on it.</li>
            <li>Bash your competitors. Comparison pages use their real, public details.</li>
          </ul>
        </div>
      </section>

      <section className="py-16 px-4 bg-secondary/30">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-8">Questions</h2>
          <div className="space-y-6">
            {faqs.map((f) => (
              <div key={f.q}>
                <h3 className="text-lg font-semibold mb-2">{f.q}</h3>
                <p className="text-muted-foreground">{f.a}</p>
              </div>
            ))}
          </div>
          <p className="text-sm text-muted-foreground mt-12">
            Written by Chad McCluskey, founder of Stack Consulting AI. Last checked {LAST_CHECKED}.
          </p>
        </div>
      </section>
    </main>
  );
}
