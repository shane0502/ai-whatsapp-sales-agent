import { redirect } from "next/navigation";
import { AiReplyDemo } from "@/components/ai-reply-demo";
import { SiteHeader } from "@/components/site-header";
import { createSupabaseAuthClient } from "@/lib/supabase/auth";

const metrics = [
  { label: "New leads", value: "12" },
  { label: "AI replies", value: "48" },
  { label: "Follow-ups", value: "7" },
  { label: "Conversion", value: "18%" }
];

const leads = [
  {
    name: "Aisha Catering",
    status: "New",
    note: "Asked about event package pricing"
  },
  {
    name: "Studio Client",
    status: "Follow-up",
    note: "Needs proposal by tomorrow"
  }
];

const navItems = ["Leads", "Chat", "AI settings", "Analytics"];

type DashboardPageProps = {
  searchParams: Promise<{
    demo?: string;
  }>;
};

export default async function DashboardPage({ searchParams }: DashboardPageProps) {
  const params = await searchParams;

  if (params.demo !== "1") {
    const supabase = await createSupabaseAuthClient();
    const {
      data: { user }
    } = await supabase.auth.getUser();

    if (!user) {
      redirect("/login");
    }
  }

  return (
    <main className="min-h-screen bg-slate-50">
      <SiteHeader />
      <section className="mx-auto grid max-w-6xl gap-5 px-4 py-6 md:grid-cols-[220px_1fr]">
        <aside className="rounded-lg border border-slate-200 bg-white p-3">
          <p className="px-2 pb-3 text-xs font-semibold uppercase text-slate-500">
            Workspace
          </p>
          <nav className="grid gap-1">
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(" ", "-")}`}
                className="rounded-md px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
              >
                {item}
              </a>
            ))}
          </nav>
        </aside>

        <div>
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-slate-950">Dashboard</h1>
            <p className="mt-2 text-sm text-slate-600">
              MVP skeleton for leads, chat, AI settings, and analytics.
            </p>
          </div>

          <div
            id="analytics"
            className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
          >
            {metrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-lg border border-slate-200 bg-white p-4"
              >
                <p className="text-sm text-slate-600">{metric.label}</p>
                <p className="mt-2 text-3xl font-bold text-slate-950">
                  {metric.value}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-5 grid gap-5 lg:grid-cols-[1fr_1fr]">
            <section
              id="leads"
              className="rounded-lg border border-slate-200 bg-white"
            >
              <div className="border-b border-slate-200 px-4 py-3">
                <h2 className="text-sm font-semibold text-slate-950">
                  Leads
                </h2>
              </div>
              <div className="divide-y divide-slate-200">
                {leads.map((lead) => (
                  <div key={lead.name} className="px-4 py-4">
                    <div className="flex items-center justify-between gap-3">
                      <p className="font-medium text-slate-950">{lead.name}</p>
                      <span className="rounded-md bg-slate-100 px-2 py-1 text-xs font-medium text-slate-700">
                        {lead.status}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-slate-600">{lead.note}</p>
                  </div>
                ))}
              </div>
            </section>

            <section
              id="chat"
              className="rounded-lg border border-slate-200 bg-white p-4"
            >
              <h2 className="text-sm font-semibold text-slate-950">Chat</h2>
              <div className="mt-4 space-y-3">
                <div className="rounded-lg bg-slate-100 px-4 py-3 text-sm text-slate-700">
                  Customer asks about pricing and availability.
                </div>
                <div className="ml-auto rounded-lg bg-brand-600 px-4 py-3 text-sm text-white">
                  AI drafts a concise qualification reply.
                </div>
              </div>
              <AiReplyDemo />
            </section>
          </div>

          <section
            id="ai-settings"
            className="mt-5 rounded-lg border border-slate-200 bg-white p-4"
          >
            <h2 className="text-sm font-semibold text-slate-950">
              AI settings
            </h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {["Business context", "Reply tone", "Languages"].map((item) => (
                <div key={item} className="rounded-lg bg-slate-50 p-4">
                  <p className="text-sm font-medium text-slate-800">{item}</p>
                  <p className="mt-2 text-sm text-slate-500">
                    Placeholder for MVP setup.
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}
