import Link from "next/link";
import { signInWithEmail, signInWithGoogle } from "./actions";

type LoginPageProps = {
  searchParams: Promise<{
    error?: string;
    message?: string;
  }>;
};

const errorMessages: Record<string, string> = {
  "missing-email": "Email is required.",
  "email-login-failed": "Email login failed. Please try again.",
  "google-login-failed": "Google login failed. Please try again.",
  "missing-code": "Login callback is missing a code.",
  "auth-callback-failed": "Login link expired or opened in a different browser."
};

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const params = await searchParams;
  const errorMessage = params.error ? errorMessages[params.error] : "";

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-10">
      <section className="w-full max-w-md rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-sm font-semibold uppercase text-brand-600">
          AI WhatsApp Sales Agent
        </p>
        <h1 className="mt-3 text-2xl font-bold text-slate-950">
          Sign in to dashboard
        </h1>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          Use email magic link or Google login to access the MVP dashboard.
        </p>

        {params.message === "check-email" ? (
          <p className="mt-4 rounded-md bg-emerald-50 px-3 py-2 text-sm text-emerald-700">
            Check your email for the login link.
          </p>
        ) : null}

        {errorMessage ? (
          <p className="mt-4 rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">
            {errorMessage}
          </p>
        ) : null}

        <form action={signInWithEmail} className="mt-6 grid gap-3">
          <label className="text-sm font-medium text-slate-800" htmlFor="email">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            placeholder="you@example.com"
            className="rounded-md border border-slate-300 px-3 py-3 text-sm outline-none focus:border-brand-600"
          />
          <button
            type="submit"
            className="rounded-md bg-brand-600 px-4 py-3 text-sm font-semibold text-white"
          >
            Send magic link
          </button>
        </form>

        <form action={signInWithGoogle} className="mt-3">
          <button
            type="submit"
            className="w-full rounded-md border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-900"
          >
            Continue with Google
          </button>
        </form>

        <Link
          href="/dashboard?demo=1"
          className="mt-3 block rounded-md bg-slate-900 px-4 py-3 text-center text-sm font-semibold text-white"
        >
          Open demo dashboard
        </Link>
      </section>
    </main>
  );
}
