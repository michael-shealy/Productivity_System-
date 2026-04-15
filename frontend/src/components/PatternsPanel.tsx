"use client";

import { useState } from "react";
import type { AIObservation, DismissReason, ObservationCategory } from "@/lib/supabase/types";

type PatternsPanelProps = {
  observations: AIObservation[];
  onDismiss: (id: string, reason: DismissReason, note?: string) => void;
  onUndismiss: (id: string) => void;
};

const CATEGORY_COLORS: Record<ObservationCategory, { bg: string; text: string; border: string }> = {
  habit_trend: { bg: "bg-pal-1/15", text: "text-pal-1-text", border: "border-pal-1/40" },
  identity_pattern: { bg: "bg-pal-3/15", text: "text-pal-3-text", border: "border-pal-3/40" },
  schedule_insight: { bg: "bg-pal-6/15", text: "text-pal-6-text", border: "border-pal-6/40" },
  reflection_theme: { bg: "bg-pal-4/15", text: "text-pal-4-text", border: "border-pal-4/40" },
  energy_pattern: { bg: "bg-pal-5/15", text: "text-pal-5-text", border: "border-pal-5/40" },
  growth_signal: { bg: "bg-pal-2/15", text: "text-pal-2-text", border: "border-pal-2/40" },
  task_trend: { bg: "bg-pal-6/15", text: "text-pal-6-text", border: "border-pal-6/40" },
};

const CATEGORY_LABELS: Record<ObservationCategory, string> = {
  habit_trend: "Habit Trend",
  identity_pattern: "Identity Pattern",
  schedule_insight: "Schedule Insight",
  reflection_theme: "Reflection Theme",
  energy_pattern: "Energy Pattern",
  growth_signal: "Growth Signal",
  task_trend: "Task Trend",
};

const SCOPE_LABELS: Record<string, string> = {
  daily: "Daily",
  weekly: "Weekly",
  quarterly: "Quarterly",
};

const DEPTH_LABELS: Record<string, string> = {
  "7day": "7-day",
  "30day": "30-day",
  full: "Full",
};

function formatAge(dateRef: string): string {
  const ref = new Date(dateRef + "T12:00:00");
  const now = new Date();
  const days = Math.floor((now.getTime() - ref.getTime()) / (1000 * 60 * 60 * 24));
  if (days === 0) return "today";
  if (days === 1) return "1 day ago";
  return `${days} days ago`;
}

function ConfidenceLabel({ confidence }: { confidence: number }) {
  if (confidence >= 4) {
    return <span className="text-xs text-tertiary-text">High confidence</span>;
  }
  if (confidence === 3) {
    return <span className="text-xs text-th-text-muted">Moderate</span>;
  }
  return <span className="text-xs text-th-text-faint">Low confidence</span>;
}

function DismissForm({
  onConfirm,
  onCancel,
}: {
  onConfirm: (reason: DismissReason, note?: string) => void;
  onCancel: () => void;
}) {
  const [reason, setReason] = useState<DismissReason | null>(null);
  const [note, setNote] = useState("");

  return (
    <div className="mt-3 space-y-2 rounded-lg border border-th-border-subtle bg-surface p-3">
      <p className="text-xs font-medium text-th-text-secondary">Why is this observation off?</p>
      <div className="flex flex-wrap gap-2">
        {(["intentional", "outdated", "incorrect"] as DismissReason[]).map((r) => (
          <button
            key={r}
            type="button"
            onClick={() => setReason(r)}
            className={`rounded-full border px-3 py-1 text-xs transition ${
              reason === r
                ? "border-tertiary-border bg-tertiary-soft text-tertiary-text"
                : "border-th-border-subtle text-th-text-muted hover:text-th-text"
            }`}
          >
            {r === "intentional" ? "Intentional choice" : r === "outdated" ? "Outdated" : "Incorrect"}
          </button>
        ))}
      </div>
      <input
        type="text"
        value={note}
        onChange={(e) => setNote(e.target.value)}
        placeholder="Optional note..."
        className="w-full rounded-lg border border-th-border-subtle bg-surface-inset px-3 py-1.5 text-xs text-th-text placeholder:text-th-text-dim"
      />
      <div className="flex gap-2">
        <button
          type="button"
          disabled={!reason}
          onClick={() => reason && onConfirm(reason, note || undefined)}
          className="rounded-full border border-tertiary-border bg-tertiary-soft px-3 py-1 text-xs text-tertiary-text transition hover:bg-tertiary-soft/80 disabled:opacity-40"
        >
          Confirm
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="rounded-full border border-th-border-subtle px-3 py-1 text-xs text-th-text-muted transition hover:text-th-text"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}

export default function PatternsPanel({ observations, onDismiss, onUndismiss }: PatternsPanelProps) {
  const [dismissingId, setDismissingId] = useState<string | null>(null);
  const [showDismissed, setShowDismissed] = useState(false);

  const active = observations.filter((o) => !o.dismissed);
  const dismissed = observations.filter((o) => o.dismissed);

  // Group active by category
  const grouped = new Map<ObservationCategory, AIObservation[]>();
  for (const obs of active) {
    const cat = obs.category as ObservationCategory;
    if (!grouped.has(cat)) grouped.set(cat, []);
    grouped.get(cat)!.push(obs);
  }

  return (
    <section className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-th-text">Patterns</h2>
        <p className="mt-1 text-sm text-th-text-muted">
          What the AI has noticed about your trajectory
        </p>
        <p className="mt-1 text-xs text-th-text-faint">
          {active.length} active observation{active.length !== 1 ? "s" : ""}
          {dismissed.length > 0 && ` · ${dismissed.length} dismissed`}
        </p>
      </div>

      {active.length === 0 && (
        <div className="rounded-2xl border border-th-border bg-surface p-6 text-center">
          <p className="text-sm text-th-text-muted">
            No patterns observed yet. Generate a morning briefing to start building AI memory.
          </p>
        </div>
      )}

      {Array.from(grouped.entries()).map(([category, obs]) => {
        const colors = CATEGORY_COLORS[category] ?? CATEGORY_COLORS.growth_signal;
        return (
          <div key={category} className="space-y-3">
            <div className="flex items-center gap-2">
              <span className={`rounded-full ${colors.bg} ${colors.text} border ${colors.border} px-2.5 py-0.5 text-xs font-medium`}>
                {CATEGORY_LABELS[category] ?? category}
              </span>
              <span className="text-xs text-th-text-faint">{obs.length}</span>
            </div>

            <div className="space-y-2">
              {obs.map((o) => (
                <div
                  key={o.id}
                  className="rounded-xl border border-th-border bg-surface p-4 shadow-sm backdrop-blur"
                >
                  <p className="text-sm text-th-text">{o.observation}</p>
                  <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-th-text-faint">
                    <span>{o.dateRef} · {formatAge(o.dateRef)}</span>
                    <ConfidenceLabel confidence={o.confidence} />
                    <span className="rounded-full border border-th-border-subtle px-2 py-0.5">
                      {DEPTH_LABELS[o.analysisDepth] ?? o.analysisDepth}
                    </span>
                    <span className="rounded-full border border-th-border-subtle px-2 py-0.5">
                      {SCOPE_LABELS[o.scope] ?? o.scope}
                    </span>
                    <button
                      type="button"
                      onClick={() => setDismissingId(dismissingId === o.id ? null : o.id)}
                      className={`transition ${
                        dismissingId === o.id
                          ? "text-th-error"
                          : "text-th-text-faint hover:text-th-error"
                      }`}
                    >
                      This doesn&apos;t sound right
                    </button>
                  </div>
                  {dismissingId === o.id && (
                    <DismissForm
                      onConfirm={(reason, note) => {
                        onDismiss(o.id, reason, note);
                        setDismissingId(null);
                      }}
                      onCancel={() => setDismissingId(null)}
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        );
      })}

      {dismissed.length > 0 && (
        <div>
          <button
            type="button"
            onClick={() => setShowDismissed(!showDismissed)}
            className="text-xs text-th-text-faint transition hover:text-th-text-secondary"
          >
            {showDismissed ? "Hide" : "Show"} dismissed observations ({dismissed.length})
          </button>

          {showDismissed && (
            <div className="mt-3 space-y-2">
              {dismissed.map((o) => (
                <div
                  key={o.id}
                  className="rounded-xl border border-th-border/50 bg-surface/40 p-4 opacity-60"
                >
                  <p className="text-sm text-th-text-muted line-through">{o.observation}</p>
                  <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-th-text-dim">
                    <span className="rounded-full border border-th-border-subtle px-2 py-0.5">
                      {o.dismissReason === "intentional" ? "Intentional choice" : o.dismissReason === "outdated" ? "Outdated" : "Incorrect"}
                    </span>
                    {o.dismissNote && <span>&ldquo;{o.dismissNote}&rdquo;</span>}
                    <button
                      type="button"
                      onClick={() => onUndismiss(o.id)}
                      className="text-th-text-faint transition hover:text-tertiary-text"
                    >
                      Restore
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
