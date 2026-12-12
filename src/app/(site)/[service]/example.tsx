"use client";

import { useState } from "react";

type Props = {
  example: string;
  reference: string;
  steps: readonly (readonly [string, string, string])[];
};

export default function Example({ example, reference, steps }: Props) {
  const [index, setIndex] = useState(0);
  const [status, detail, action] = steps[index];

  return (
    <section aria-label={example} className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-white/10 to-white/[0.02] p-2 shadow-2xl">
      <div className="rounded-3xl border border-white/10 bg-[#0c0c0e] p-5 sm:p-8">
        <div className="flex items-center justify-between font-mono text-xs uppercase tracking-widest text-zinc-400">
          Interactive example <span>0{index + 1} / 0{steps.length}</span>
        </div>
        <h2 className="mt-6 text-2xl font-semibold tracking-tight">{example}</h2>
        <p className="mt-2 text-sm text-zinc-400">{reference}</p>
        <div className="my-6 flex gap-1.5" aria-hidden="true">
          {steps.map(([label], i) => (
            <span key={label} className={`h-1 flex-1 rounded-full ${i <= index ? "bg-white" : "bg-white/10"}`} />
          ))}
        </div>
        <div aria-live="polite" aria-atomic="true">
          <p className="font-semibold">{status}</p>
          <p className="mt-2 min-h-24 text-sm leading-6 text-zinc-400">{detail}</p>
        </div>
        <button type="button" className="btn-secondary mt-4 w-full" onClick={() => setIndex((index + 1) % steps.length)}>
          {action} <span aria-hidden="true">{index === steps.length - 1 ? "↺" : "→"}</span>
        </button>
      </div>
    </section>
  );
}
