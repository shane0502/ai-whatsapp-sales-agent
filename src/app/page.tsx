import Link from "next/link";
import { SiteHeader } from "@/components/site-header";

const features = [
  {
    title: "AI auto reply",
    body: "Reply to WhatsApp leads instantly with short, sales-focused answers."
  },
  {
    title: "Lead capture",
    body: "Extract name, phone, intent, timeline, and next action from chats."
  },
  {
    title: "CRM logging",
    body: "Keep every qualified lead and message activity organized."
  },
  {
    title: "Follow-up automation",
    body: "Trigger reminders and workflows through n8n without manual work."
  }
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white">
      <SiteHeader />
      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-[1.1fr_0.9fr] md:items-center md:py-16">
        <div>
          <p className="mb-3 text-sm font-semibold uppercase text-brand-600">
            AI sales assistant for WhatsApp
          </p>
          <h1 className="max-w-3xl text-4xl font-bold text-slate-950 md:text-6xl">
            Turn WhatsApp chats into qualified leads.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
            A lean AI agent that replies fast, captures buyer intent, logs CRM
            activity, and triggers follow-ups for small teams.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/dashboard"
              className="rounded-md bg-brand-600 px-5 py-3 text-center text-sm font-semibold text-white"
            >
              View MVP Dashboard
            </Link>
            <a
              href="mailto:hello@example.com"
              className="rounded-md border border-slate-300 bg-white px-5 py-3 text-center text-sm font-semibold text-slate-900"
            >
              Request Demo
            </a>
          </div>
        </div>

        <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 shadow-sm">
          <div className="space-y-3">
            <div className="max-w-[82%] rounded-lg bg-slate-100 px-4 py-3 text-sm text-slate-700">
              Hi, do you offer catering for 30 people this Friday?
            </div>
            <div className="ml-auto max-w-[88%] rounded-lg bg-brand-600 px-4 py-3 text-sm text-white">
              Yes. What time and location should we prepare the quote for?
            </div>
            <div className="rounded-lg border border-slate-200 p-4">
              <p className="text-sm font-semibold text-slate-950">
                Lead captured
              </p>
              <p className="mt-1 text-sm text-slate-600">
                Catering inquiry - 30 pax - Follow up today
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <h2 className="text-2xl font-bold text-slate-950">
            Built for fast-moving small teams
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">
            The MVP focuses on the core sales workflow: answer faster, qualify
            leads, save activity, and follow up before interest goes cold.
          </p>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto grid max-w-6xl gap-3 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-lg border border-slate-200 p-5"
            >
              <h3 className="text-sm font-semibold text-slate-950">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                {feature.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-slate-200 bg-slate-50">
        <div className="mx-auto grid max-w-6xl gap-5 px-4 py-12 md:grid-cols-3">
          <div className="md:col-span-2">
            <h2 className="text-2xl font-bold text-slate-950">
              Simple pricing for validation
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">
              Start with one practical plan for early customers. Add Stripe and
              advanced tiers after usage data is clear.
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-white p-5">
            <p className="text-sm font-semibold text-slate-950">MVP Plan</p>
            <p className="mt-3 text-3xl font-bold text-slate-950">$29/mo</p>
            <p className="mt-2 text-sm text-slate-600">
              AI replies, lead capture, CRM logging, and follow-up triggers.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-12 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-2xl font-bold text-slate-950">
              Ready to demo the MVP?
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Open the dashboard skeleton and connect integrations next.
            </p>
          </div>
          <Link
            href="/dashboard"
            className="rounded-md bg-brand-600 px-5 py-3 text-center text-sm font-semibold text-white"
          >
            Open Dashboard
          </Link>
        </div>
      </section>
    </main>
  );
}
