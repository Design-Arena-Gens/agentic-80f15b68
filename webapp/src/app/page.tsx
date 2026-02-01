import type { ReactNode } from "react";
import { PredictionDashboard } from "@/components/prediction-dashboard";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen max-w-6xl flex-col gap-16 px-6 pb-16 pt-20 sm:px-10 lg:px-14">
      <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/90 p-10 shadow-2xl shadow-indigo-500/5 backdrop-blur dark:bg-zinc-950/80">
        <div className="absolute inset-y-0 right-0 w-1/2 bg-[radial-gradient(circle_at_top,_rgba(99,102,241,0.18),_transparent_60%)] blur-3xl" />
        <div className="relative z-10 max-w-3xl space-y-6">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-indigo-500">
            EdgePulse Studio
          </p>
          <h1 className="text-4xl font-semibold leading-snug text-zinc-900 dark:text-white sm:text-5xl">
            Predict casino game momentum in seconds.
          </h1>
          <p className="max-w-2xl text-lg leading-relaxed text-zinc-600 dark:text-zinc-300">
            Feed your latest streaks, bankroll posture, and appetite for risk. EdgePulse
            crunches a deterministic signal model to surface the highest probability play
            and wraps it with bankroll instructions and tactical notes.
          </p>
          <div className="flex flex-wrap items-center gap-3 text-sm text-zinc-500 dark:text-zinc-400">
            <Badge>Real-time signal heatmaps</Badge>
            <Badge>Bankroll playbooks</Badge>
            <Badge>Risk-adjusted edge finder</Badge>
          </div>
        </div>
      </section>

      <PredictionDashboard />

      <section className="grid gap-6 rounded-3xl border border-white/10 bg-white/70 p-8 shadow-xl shadow-black/5 backdrop-blur dark:bg-zinc-950/80 lg:grid-cols-3">
        <PlaybookCard
          title="Adaptive bankroll lanes"
          description="Auto scales unit size as your appetite shifts, keeping exposure synced to projected edge."
        />
        <PlaybookCard
          title="Momentum aware filters"
          description="Recent draw behaviour is fingerprinted to weight low, mid, and high volatility plays."
        />
        <PlaybookCard
          title="Lock-in triggers"
          description="Notes highlight exact checkpoints to secure profits as soon as the market gives them."
        />
      </section>
    </main>
  );
}

function Badge({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-full border border-indigo-500/40 bg-indigo-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.24em] text-indigo-600 dark:border-indigo-400/40 dark:text-indigo-300">
      {children}
    </span>
  );
}

function PlaybookCard({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <article className="space-y-3 rounded-2xl border border-zinc-200/60 bg-white/90 p-6 shadow-inner shadow-indigo-500/5 dark:border-zinc-800/60 dark:bg-zinc-900/60">
      <h3 className="text-lg font-semibold text-zinc-900 dark:text-white">{title}</h3>
      <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{description}</p>
    </article>
  );
}
