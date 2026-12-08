"use client";

import { useId, useState } from "react";
import Link from "next/link";

// Plans by call volume. Minutes are estimated from missed calls at 2.5 minutes a call.
const MINUTES_PER_CALL = 2.5;
const PLANS = [
  { name: "Starter", price: 49, minutes: 60, blurb: "Low call volume, any time of day" },
  { name: "After-hours", price: 149, minutes: 100, blurb: "Nights and weekends" },
  { name: "Shop", price: 299, minutes: 400, blurb: "Overflow plus after-hours" },
  { name: "Full front desk", price: 499, minutes: 1200, blurb: "Every call, with calendar booking" },
];

function planFor(callsPerWeek: number) {
  const minutes = (callsPerWeek * 52 * MINUTES_PER_CALL) / 12;
  return PLANS.find((p) => minutes <= p.minutes) ?? PLANS[PLANS.length - 1];
}

const BOOKING_RATES = [
  { value: 10, label: "1 in 10" },
  { value: 4, label: "1 in 4" },
  { value: 3, label: "1 in 3" },
  { value: 2, label: "1 in 2" },
];

function dollars(n: number) {
  return "$" + Math.round(n).toLocaleString("en-US");
}

function toNumber(raw: string) {
  const n = Number.parseFloat(raw.replace(/[^0-9.]/g, ""));
  return Number.isFinite(n) && n >= 0 ? n : null;
}

export default function MissedCallCalculator() {
  const callsId = useId();
  const jobId = useId();
  const rateId = useId();
  const [calls, setCalls] = useState("");
  const [job, setJob] = useState("");
  const [oneIn, setOneIn] = useState(4);

  const callsPerWeek = toNumber(calls);
  const jobValue = toNumber(job);
  const ready = callsPerWeek !== null && jobValue !== null && calls !== "" && job !== "";

  const perWeek = ready ? (callsPerWeek * jobValue) / oneIn : 0;
  const perMonth = (perWeek * 52) / 12;
  const perYear = perWeek * 52;
  const plan = ready ? planFor(callsPerWeek) : PLANS[0];
  const jobsToCover = ready && jobValue > 0 ? Math.ceil(plan.price / jobValue) : null;

  const inputClass =
    "w-full rounded-md border border-[#e2e2e2] bg-white px-4 py-3 text-lg text-navy-900 outline-none transition-colors focus:border-brand focus:ring-2 focus:ring-brand/30";

  return (
    <section className="bg-white px-4 py-16 md:py-20">
      <div className="mx-auto max-w-5xl">
        <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-brand">
          Missed-call calculator
        </p>
        <h1 className="font-heading text-4xl font-bold tracking-[-0.02em] text-navy-900 md:text-5xl">
          What do the calls you miss cost you?
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-navy-900/70">
          Two numbers, your own. No signup. We multiply the calls that hit voicemail by what a
          normal job is worth, then count only the share that would have booked.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <form
            className="rounded-md border border-[#e2e2e2] bg-white p-6"
            onSubmit={(e) => e.preventDefault()}
          >
            <div>
              <label htmlFor={callsId} className="mb-2 block font-medium text-navy-900">
                About how many calls a week go to voicemail?
              </label>
              <input
                id={callsId}
                className={inputClass}
                inputMode="decimal"
                autoComplete="off"
                placeholder="12"
                value={calls}
                onChange={(e) => setCalls(e.target.value)}
              />
            </div>

            <div className="mt-6">
              <label htmlFor={jobId} className="mb-2 block font-medium text-navy-900">
                What is a normal job worth, in dollars?
              </label>
              <input
                id={jobId}
                className={inputClass}
                inputMode="decimal"
                autoComplete="off"
                placeholder="350"
                value={job}
                onChange={(e) => setJob(e.target.value)}
              />
            </div>

            <div className="mt-6">
              <label htmlFor={rateId} className="mb-2 block font-medium text-navy-900">
                How many of those callers would have booked?
              </label>
              <select
                id={rateId}
                className={inputClass}
                value={oneIn}
                onChange={(e) => setOneIn(Number(e.target.value))}
              >
                {BOOKING_RATES.map((r) => (
                  <option key={r.value} value={r.value}>
                    {r.label}
                  </option>
                ))}
              </select>
              <p className="mt-2 text-sm text-navy-900/60">
                This one is your call. We start at 1 in 4. Pick 1 in 10 if you want the cautious
                number.
              </p>
            </div>
          </form>

          <div className="rounded-md bg-navy-900 p-6 text-white" aria-live="polite">
            {ready ? (
              <>
                <p className="text-sm text-white/70">
                  {callsPerWeek} calls × {dollars(jobValue)} ÷ {oneIn}
                </p>
                <dl className="mt-4 space-y-4">
                  <div className="flex items-baseline justify-between gap-4 border-b border-white/15 pb-4">
                    <dt className="text-white/80">Each week</dt>
                    <dd className="font-heading text-3xl font-bold">{dollars(perWeek)}</dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 border-b border-white/15 pb-4">
                    <dt className="text-white/80">Each month</dt>
                    <dd className="font-heading text-3xl font-bold">{dollars(perMonth)}</dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4">
                    <dt className="text-white/80">Each year</dt>
                    <dd className="font-heading text-4xl font-bold">{dollars(perYear)}</dd>
                  </div>
                </dl>
                {jobsToCover !== null && (
                  <p className="mt-6 text-white/90">
                    At that volume the {plan.name} plan fits: {dollars(plan.price)} a month.{" "}
                    {jobsToCover === 1
                      ? "One job it saves in a month covers it."
                      : `${jobsToCover} jobs it saves in a month cover it.`}
                  </p>
                )}
              </>
            ) : (
              <p className="text-lg text-white/80">
                Enter your two numbers and the weekly, monthly and yearly totals show up here.
              </p>
            )}
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Link
            href="/demos"
            className="inline-flex items-center rounded-md bg-brand px-6 py-3 font-semibold text-white transition-colors hover:bg-brand-hover focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-2"
          >
            Call the live demo
          </Link>
          <a
            href="tel:+19497490001"
            className="inline-flex items-center rounded-md border border-[#e2e2e2] px-6 py-3 font-semibold text-navy-900 transition-colors hover:border-navy-900 focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-2"
          >
            Talk to Chad: (949) 749-0001
          </a>
        </div>
        <p className="mt-4 max-w-2xl text-sm text-navy-900/60">
          The demo answers as your shop. Enter your shop name and cell, call the number, and hear
          it take the call.
        </p>

        <div className="mt-14">
          <h2 className="font-heading text-xl font-bold text-navy-900">Plans</h2>
          <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PLANS.map((p) => (
              <li
                key={p.name}
                className={`rounded-md border p-5 ${
                  ready && p.name === plan.name ? "border-brand bg-brand-soft/30" : "border-[#e2e2e2] bg-white"
                }`}
              >
                <p className="font-heading text-lg font-bold text-navy-900">{p.name}</p>
                <p className="mt-1 font-heading text-3xl font-bold text-navy-900">
                  {dollars(p.price)}
                  <span className="text-base font-medium text-navy-900/60"> a month</span>
                </p>
                <p className="mt-2 text-navy-900/75">{p.blurb}</p>
                <p className="mt-1 text-sm text-navy-900/60">
                  {p.minutes.toLocaleString("en-US")} minutes of calls included
                </p>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-navy-900/70">
            Every plan starts with a free 14-day pilot. No setup fee, no contract. Go over your
            minutes and calls still get answered; if it happens two months in a row, we call you
            about the next plan. No surprise charges. Founding clients: the first 10 shops get half
            off their first 3 months.
          </p>
        </div>

        <div className="mt-10 rounded-md bg-soft p-6">
          <h2 className="font-heading text-xl font-bold text-navy-900">How we get the number</h2>
          <p className="mt-2 max-w-3xl text-navy-900/75">
            Calls to voicemail per week, times what a normal job is worth, divided by how many
            callers it takes to book one job. That is the weekly figure. Monthly is the weekly
            figure times 52 weeks, divided by 12 months. The plan shown assumes a call
            lasts about two and a half minutes. It is an estimate built on your own numbers and one
            assumption you choose, not a promise.
          </p>
        </div>
      </div>
    </section>
  );
}
