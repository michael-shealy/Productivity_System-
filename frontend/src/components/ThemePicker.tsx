"use client";

import { THEMES, type ThemeId } from "@/lib/theme";

type ThemePickerProps = {
  value: ThemeId;
  onChange: (id: ThemeId) => void;
};

export default function ThemePicker({ value, onChange }: ThemePickerProps) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {THEMES.map((theme) => {
        const selected = value === theme.id;
        return (
          <button
            key={theme.id}
            type="button"
            onClick={() => onChange(theme.id)}
            className={`flex items-start gap-3 rounded-xl border p-3 text-left transition ${
              selected
                ? "border-accent-ring ring-2 ring-accent-ring"
                : "border-th-border-subtle hover:border-th-border"
            }`}
          >
            <div className="mt-0.5 flex gap-1">
              <span
                className="block h-5 w-5 rounded-full border border-white/10"
                style={{ backgroundColor: theme.preview.bg }}
              />
              <span
                className="block h-5 w-5 rounded-full border border-white/10"
                style={{ backgroundColor: theme.preview.primary }}
              />
              <span
                className="block h-5 w-5 rounded-full border border-white/10"
                style={{ backgroundColor: theme.preview.secondary }}
              />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-medium text-th-text">{theme.label}</p>
              <p className="text-xs text-th-text-muted">{theme.description}</p>
            </div>
          </button>
        );
      })}
    </div>
  );
}
