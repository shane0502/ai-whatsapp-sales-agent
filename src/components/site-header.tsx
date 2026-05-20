import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link href="/" className="text-base font-semibold text-slate-950">
          AI WhatsApp Sales Agent
        </Link>
        <Link
          href="/dashboard"
          className="rounded-md bg-brand-600 px-4 py-2 text-sm font-medium text-white"
        >
          Dashboard
        </Link>
      </div>
    </header>
  );
}
