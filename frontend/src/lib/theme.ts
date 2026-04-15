export type ThemeId = "default" | "dawn" | "focus" | "forest" | "mono";

export type ThemeMeta = {
  id: ThemeId;
  label: string;
  description: string;
  colorScheme: "light" | "dark";
  preview: { bg: string; primary: string; secondary: string };
};

export const THEMES: ThemeMeta[] = [
  {
    id: "default",
    label: "Default",
    description: "Dark indigo, emerald, and amber on zinc",
    colorScheme: "dark",
    preview: { bg: "#18181b", primary: "#6366f1", secondary: "#10b981" },
  },
  {
    id: "dawn",
    label: "Dawn",
    description: "Warm cream paper with rose and sage",
    colorScheme: "light",
    preview: { bg: "#faf6f1", primary: "#c06058", secondary: "#7c9a72" },
  },
  {
    id: "focus",
    label: "Focus",
    description: "Near-OLED black with cyan and amber",
    colorScheme: "dark",
    preview: { bg: "#050508", primary: "#06b6d4", secondary: "#f59e0b" },
  },
  {
    id: "forest",
    label: "Forest",
    description: "Dark moss with violet and green",
    colorScheme: "dark",
    preview: { bg: "#141c14", primary: "#8b5cf6", secondary: "#22c55e" },
  },
  {
    id: "mono",
    label: "Mono",
    description: "Cool gray, luminance-only hierarchy",
    colorScheme: "dark",
    preview: { bg: "#141418", primary: "#a1a1aa", secondary: "#71717a" },
  },
];

const STORAGE_KEY = "theme";

export function getStoredTheme(): ThemeId | null {
  if (typeof window === "undefined") return null;
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored && THEMES.some((t) => t.id === stored)) return stored as ThemeId;
  return null;
}

export function applyTheme(id: ThemeId): void {
  const meta = THEMES.find((t) => t.id === id);
  if (!meta) return;
  const html = document.documentElement;
  if (id === "default") {
    html.removeAttribute("data-theme");
  } else {
    html.setAttribute("data-theme", id);
  }
  html.style.colorScheme = meta.colorScheme;
  localStorage.setItem(STORAGE_KEY, id);
}
