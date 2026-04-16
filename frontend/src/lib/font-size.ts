export type FontSizeId = "compact" | "default" | "comfortable" | "large" | "xl";

export type FontSizeMeta = {
  id: FontSizeId;
  label: string;
  description: string;
  scale: string;
  previewSize: string; // CSS font-size for the preview "Aa" sample
};

export const FONT_SIZES: FontSizeMeta[] = [
  {
    id: "compact",
    label: "Compact",
    description: "Smaller text, more content on screen",
    scale: "87.5%",
    previewSize: "11px",
  },
  {
    id: "default",
    label: "Default",
    description: "Standard browser size",
    scale: "100%",
    previewSize: "13px",
  },
  {
    id: "comfortable",
    label: "Comfortable",
    description: "Slightly larger for easier reading",
    scale: "112.5%",
    previewSize: "15px",
  },
  {
    id: "large",
    label: "Large",
    description: "Noticeably bigger throughout the app",
    scale: "125%",
    previewSize: "17px",
  },
  {
    id: "xl",
    label: "Extra Large",
    description: "Maximum size for accessibility",
    scale: "137.5%",
    previewSize: "19px",
  },
];

const STORAGE_KEY = "font-size";

export function getStoredFontSize(): FontSizeId | null {
  if (typeof window === "undefined") return null;
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored && FONT_SIZES.some((f) => f.id === stored)) return stored as FontSizeId;
  return null;
}

export function applyFontSize(id: FontSizeId): void {
  const html = document.documentElement;
  if (id === "default") {
    html.removeAttribute("data-font-size");
  } else {
    html.setAttribute("data-font-size", id);
  }
  localStorage.setItem(STORAGE_KEY, id);
}
