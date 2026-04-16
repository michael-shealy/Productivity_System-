"use client";

import { useState, useEffect, useCallback } from "react";
import { type FontSizeId, applyFontSize, getStoredFontSize } from "@/lib/font-size";

export function useFontSize(preferenceFontSize?: FontSizeId) {
  const [fontSize, setFontSizeState] = useState<FontSizeId>(() => {
    return preferenceFontSize ?? getStoredFontSize() ?? "default";
  });

  // Apply on mount and when preferenceFontSize changes
  useEffect(() => {
    const resolved = preferenceFontSize ?? getStoredFontSize() ?? "default";
    setFontSizeState(resolved);
    applyFontSize(resolved);
  }, [preferenceFontSize]);

  const setFontSize = useCallback((id: FontSizeId) => {
    setFontSizeState(id);
    applyFontSize(id);
  }, []);

  return { fontSize, setFontSize } as const;
}
