"use client";

import { useState, useEffect, useCallback } from "react";
import { type ThemeId, applyTheme, getStoredTheme } from "@/lib/theme";

export function useTheme(preferenceTheme?: ThemeId) {
  const [theme, setThemeState] = useState<ThemeId>(() => {
    return preferenceTheme ?? getStoredTheme() ?? "default";
  });

  // Apply on mount and when preferenceTheme changes
  useEffect(() => {
    const resolved = preferenceTheme ?? getStoredTheme() ?? "default";
    setThemeState(resolved);
    applyTheme(resolved);
  }, [preferenceTheme]);

  const setTheme = useCallback((id: ThemeId) => {
    setThemeState(id);
    applyTheme(id);
  }, []);

  return { theme, setTheme } as const;
}
