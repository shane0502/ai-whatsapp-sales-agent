"use client";

import { useActionState } from "react";
import { generateAiDemoReply, type AiDemoState } from "@/app/dashboard/actions";

const initialState: AiDemoState = {};

export function AiReplyDemo() {
  const [state, formAction, isPending] = useActionState(
    generateAiDemoReply,
    initialState
  );

  return (
    <form action={formAction} className="mt-4 space-y-3">
      <textarea
        name="customerMessage"
        rows={4}
        maxLength={600}
        className="w-full resize-none rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 outline-none focus:border-brand-600"
        placeholder="Customer: Hi, do you have a dinner package for 20 people?"
      />
      <button
        type="submit"
        disabled={isPending}
        className="w-full rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {isPending ? "Generating..." : "Generate AI reply"}
      </button>
      {state.reply ? (
        <div className="rounded-lg bg-slate-950 px-4 py-3 text-sm text-white">
          {state.reply}
        </div>
      ) : null}
      {state.error ? (
        <p className="text-sm font-medium text-red-600">{state.error}</p>
      ) : null}
    </form>
  );
}
