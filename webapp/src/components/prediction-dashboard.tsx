"use client";

import { useMemo, useState } from "react";
import { generatePrediction, type GameType } from "@/lib/predictor";

type FormState = {
  gameType: GameType;
  recentOutcomes: string;
  bankroll: number;
  riskTolerance: number;
  roundsToSimulate: number;
};

const gameOptions: Array<{ value: GameType; label: string; hint: string }> = [
  {
    value: "Crash",
    label: "Crash Multiplier",
    hint: "Predicts the next cash-out window based on recent multipliers.",
  },
  {
    value: "Roulette",
    label: "Roulette Wheel",
    hint: "Works best when you provide a streak of last wheel outcomes.",
  },
  {
    value: "Dice",
    label: "Dice Roller",
    hint: "Crunches probabilities for high/low dice based games.",
  },
  {
    value: "Cards",
    label: "Card Draw",
    hint: "Tracks deck flow to project the next profitable pocket.",
  },
];

const defaultState: FormState = {
  gameType: "Crash",
  recentOutcomes: "2.1x, 1.6x, 1.2x, 4.8x, 3.3x",
  bankroll: 250,
  riskTolerance: 48,
  roundsToSimulate: 6,
};

export function PredictionDashboard() {
  const [form, setForm] = useState<FormState>(defaultState);

  const prediction = useMemo(() => generatePrediction(form), [form]);

  const handleChange = <K extends keyof FormState>(field: K, value: FormState[K]) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[360px_minmax(0,1fr)]">
      <section className="space-y-6 rounded-3xl border border-white/10 bg-white/80 p-6 shadow-xl shadow-black/5 backdrop-blur dark:bg-zinc-900/80">
        <header className="space-y-1">
          <p className="text-sm font-medium uppercase tracking-[0.22em] text-zinc-400">
            Simulator
          </p>
          <h2 className="text-2xl font-semibold leading-tight text-zinc-900 dark:text-white">
            Configure the prediction engine
          </h2>
        </header>

        <div className="space-y-5">
          <div className="space-y-2">
            <label htmlFor="gameType" className="text-sm font-medium text-zinc-700 dark:text-zinc-200">
              Game module
            </label>
            <div className="space-y-2">
              <select
                id="gameType"
                className="w-full rounded-xl border border-zinc-300 bg-white px-4 py-3 text-sm font-medium text-zinc-800 shadow-inner transition hover:border-zinc-400 focus:border-indigo-500 focus:outline-none focus:ring-4 focus:ring-indigo-200 dark:border-zinc-700 dark:bg-zinc-900 dark:text-white dark:focus:border-indigo-400 dark:focus:ring-indigo-600/30"
                value={form.gameType}
                onChange={(event) => handleChange("gameType", event.target.value as GameType)}
              >
                {gameOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              <p className="text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                {
                  gameOptions.find((option) => option.value === form.gameType)
                    ?.hint
                }
              </p>
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="recentOutcomes" className="text-sm font-medium text-zinc-700 dark:text-zinc-200">
              Recent outcomes
            </label>
            <textarea
              id="recentOutcomes"
              rows={4}
              className="w-full rounded-xl border border-zinc-300 bg-white px-4 py-3 text-sm leading-relaxed text-zinc-800 shadow-inner transition hover:border-zinc-400 focus:border-indigo-500 focus:outline-none focus:ring-4 focus:ring-indigo-200 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:focus:border-indigo-400 dark:focus:ring-indigo-600/30"
              value={form.recentOutcomes}
              onChange={(event) => handleChange("recentOutcomes", event.target.value)}
              placeholder="Enter the last draws, multipliers, or dice rolls."
            />
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Separate values with commas. Include streaks or any anomaly you spotted.
            </p>
          </div>

          <div className="space-y-4">
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-2">
                <label htmlFor="bankroll" className="text-sm font-medium text-zinc-700 dark:text-zinc-200">
                  Active bankroll
                </label>
                <div className="flex items-center gap-3 rounded-xl border border-zinc-300 bg-white px-4 py-3 text-sm text-zinc-800 shadow-inner hover:border-zinc-400 focus-within:border-indigo-500 focus-within:ring-4 focus-within:ring-indigo-200 dark:border-zinc-700 dark:bg-zinc-900 dark:text-white dark:focus-within:border-indigo-400 dark:focus-within:ring-indigo-600/30">
                  <span className="font-semibold text-indigo-600 dark:text-indigo-400">₵</span>
                  <input
                    id="bankroll"
                    type="number"
                    min={10}
                    max={100000}
                    value={form.bankroll}
                    onChange={(event) => handleChange("bankroll", Number(event.target.value))}
                    className="w-full bg-transparent text-sm outline-none placeholder:text-zinc-400"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="roundsToSimulate" className="text-sm font-medium text-zinc-700 dark:text-zinc-200">
                  Rounds to simulate
                </label>
                <input
                  id="roundsToSimulate"
                  type="number"
                  min={1}
                  max={30}
                  value={form.roundsToSimulate}
                  onChange={(event) => handleChange("roundsToSimulate", Number(event.target.value))}
                  className="w-full rounded-xl border border-zinc-300 bg-white px-4 py-3 text-sm text-zinc-800 shadow-inner transition hover:border-zinc-400 focus:border-indigo-500 focus:outline-none focus:ring-4 focus:ring-indigo-200 dark:border-zinc-700 dark:bg-zinc-900 dark:text-white dark:focus:border-indigo-400 dark:focus:ring-indigo-600/30"
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm font-medium text-zinc-700 dark:text-zinc-200">
                <label htmlFor="riskTolerance">Risk appetite</label>
                <span className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-300">
                  {form.riskTolerance}%
                </span>
              </div>
              <input
                id="riskTolerance"
                type="range"
                min={10}
                max={90}
                value={form.riskTolerance}
                onChange={(event) => handleChange("riskTolerance", Number(event.target.value))}
                className="w-full accent-indigo-500"
              />
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                Low values keep you conservative. High values search for high-risk plays.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-6 rounded-3xl border border-white/10 bg-zinc-950/90 p-6 text-white shadow-xl shadow-black/40 backdrop-blur">
        <header className="flex flex-col gap-2">
          <p className="text-sm uppercase tracking-[0.22em] text-indigo-300/80">
            Prediction Snapshot
          </p>
          <div>
            <h2 className="text-3xl font-semibold leading-tight">
              {prediction.nextOutcomeSuggestion}
            </h2>
            <p className="text-sm text-zinc-400">
              Confidence score {prediction.confidence}% • {prediction.riskProfile} mode
            </p>
          </div>
        </header>

        <div className="grid gap-4 sm:grid-cols-3">
          <InsightCard label="Projected Edge" value={`${prediction.edgePercentage}%`} tone="positive" />
          <InsightCard label="Volatility Index" value={`${prediction.volatilityScore}/100`} tone="neutral" />
          <InsightCard label="Bankroll Plan" value={prediction.bankrollRecommendation} tone="accent" />
        </div>

        <div className="space-y-3 rounded-2xl bg-zinc-900/70 p-5">
          <h3 className="text-sm font-semibold uppercase tracking-[0.24em] text-indigo-200/60">
            Signal heatmap
          </h3>
          <ul className="space-y-3">
            {prediction.heatmap.map((item) => (
              <li key={item.label} className="space-y-1">
                <div className="flex items-baseline justify-between text-xs uppercase text-zinc-400">
                  <span>{item.label}</span>
                  <span>{item.value}%</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-zinc-800">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-indigo-400 via-violet-400 to-fuchsia-400 transition-all"
                    style={{ width: `${item.value}%` }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-2 rounded-2xl bg-indigo-500/10 p-5 ring-1 ring-inset ring-indigo-500/30">
          <h3 className="text-sm font-semibold uppercase tracking-[0.24em] text-indigo-200/70">
            Tactical notes
          </h3>
          <ul className="space-y-2 text-sm leading-relaxed text-indigo-100">
            {prediction.notes.map((note) => (
              <li key={note} className="rounded-xl bg-indigo-500/10 px-3 py-2 ring-1 ring-inset ring-indigo-500/30">
                {note}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}

function InsightCard({
  label,
  value,
  tone,
}: {
  label: string;
  value: string;
  tone: "positive" | "neutral" | "accent";
}) {
  const color =
    tone === "positive"
      ? "from-emerald-400 via-emerald-500 to-teal-400 text-emerald-100"
      : tone === "accent"
        ? "from-indigo-400 via-violet-500 to-fuchsia-500 text-fuchsia-100"
        : "from-zinc-700 via-zinc-600 to-zinc-700 text-zinc-200";

  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/70 px-4 py-5">
      <div className="absolute inset-0 bg-gradient-to-br opacity-50 blur-md" />
      <div className="relative space-y-1">
        <p className="text-xs uppercase tracking-[0.24em] text-zinc-500">{label}</p>
        <p className={`text-base font-semibold ${color}`}>{value}</p>
      </div>
    </div>
  );
}
