"use client";

import { FONT_SIZES, type FontSizeId } from "@/lib/font-size";

type FontSizePickerProps = {
  value: FontSizeId;
  onChange: (id: FontSizeId) => void;
};

export default function FontSizePicker({ value, onChange }: FontSizePickerProps) {
  return (
    <div className="flex gap-2">
      {FONT_SIZES.map((size) => {
        const selected = value === size.id;
        return (
          <button
            key={size.id}
            type="button"
            onClick={() => onChange(size.id)}
            title={`${size.label} — ${size.description}`}
            className={`flex flex-1 flex-col items-center gap-1.5 rounded-xl border px-2 py-3 transition ${
              selected
                ? "border-accent-ring bg-accent-soft ring-2 ring-accent-ring"
                : "border-th-border-subtle hover:border-th-border"
            }`}
          >
            <span
              className="font-medium leading-none text-th-text"
              style={{ fontSize: size.previewSize }}
            >
              Aa
            </span>
            <span className="text-[10px] font-medium text-th-text-muted leading-none">
              {size.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
