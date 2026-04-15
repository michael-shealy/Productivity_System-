"use client";

import type { WeatherData } from "@/lib/weather";

export type DashboardTab = "practice" | "tasks" | "patterns";

type DashboardHeaderProps = {
  activeTab: DashboardTab;
  setActiveTab: (tab: DashboardTab) => void;
  chatOpen: boolean;
  setChatOpen: (open: boolean | ((v: boolean) => boolean)) => void;
  handleLogout: () => void;
  resetMorningFlow: () => void;
  weatherData?: WeatherData | null;
  onChangeLocation?: () => void;
  onOpenSettings?: () => void;
};

export default function DashboardHeader({
  activeTab,
  setActiveTab,
  chatOpen,
  setChatOpen,
  handleLogout,
  resetMorningFlow,
  weatherData,
  onChangeLocation,
  onOpenSettings,
}: DashboardHeaderProps) {
  const todayForecast = weatherData?.forecast?.[0];

  return (
    <>
      <header className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <p className="text-sm uppercase tracking-[0.2em] text-th-text-muted" style={{ textWrap: "balance" }}>
            Daily System
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setChatOpen((v: boolean) => !v)}
              className={`rounded-full border px-3 py-1.5 text-xs transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-ring ${
                chatOpen
                  ? "border-accent-border bg-accent-soft text-accent-text"
                  : "border-th-border text-th-text-faint hover:text-th-text-secondary"
              }`}
              aria-label="Toggle chat panel"
            >
              Chat
            </button>
            {onOpenSettings && (
              <button
                type="button"
                onClick={onOpenSettings}
                className="rounded-full border border-th-border px-3 py-1.5 text-xs text-th-text-faint hover:text-th-text-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-ring"
                aria-label="Settings"
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-3.5 w-3.5">
                  <path fillRule="evenodd" d="M7.84 1.804A1 1 0 018.82 1h2.36a1 1 0 01.98.804l.331 1.652a6.993 6.993 0 011.929 1.115l1.598-.54a1 1 0 011.186.447l1.18 2.044a1 1 0 01-.205 1.251l-1.267 1.113a7.047 7.047 0 010 2.228l1.267 1.113a1 1 0 01.206 1.25l-1.18 2.045a1 1 0 01-1.187.447l-1.598-.54a6.993 6.993 0 01-1.929 1.115l-.33 1.652a1 1 0 01-.98.804H8.82a1 1 0 01-.98-.804l-.331-1.652a6.993 6.993 0 01-1.929-1.115l-1.598.54a1 1 0 01-1.186-.447l-1.18-2.044a1 1 0 01.205-1.251l1.267-1.114a7.05 7.05 0 010-2.227L1.821 7.773a1 1 0 01-.206-1.25l1.18-2.045a1 1 0 011.187-.447l1.598.54A6.993 6.993 0 017.51 3.456l.33-1.652zM10 13a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd" />
                </svg>
              </button>
            )}
            <button
              type="button"
              onClick={handleLogout}
              className="rounded-full border border-th-border px-3 py-1.5 text-xs text-th-text-faint hover:text-th-text-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-ring"
            >
              Sign out
            </button>
          </div>
        </div>
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl" style={{ textWrap: "balance" }}>
          Morning Briefing + Plan
        </h1>
        <div className="flex items-center justify-between gap-4">
          <p className="text-sm text-th-text-muted">
            Calm, goal-aligned, and ready for check-ins anytime today.
          </p>
          {weatherData && todayForecast && (
            <div className="flex shrink-0 items-center gap-1.5 text-sm text-th-text-secondary">
              <span>{weatherData.current.emoji}</span>
              <span className="font-medium">{weatherData.current.temperature}°F</span>
              <span className="text-xs text-th-text-faint">
                H:{todayForecast.tempHigh}° L:{todayForecast.tempLow}°
              </span>
              {onChangeLocation && (
                <button
                  type="button"
                  onClick={onChangeLocation}
                  className="ml-1 text-xs text-th-text-dim hover:text-th-text-muted"
                >
                  Change
                </button>
              )}
            </div>
          )}
        </div>
        {activeTab === "practice" && (
          <div>
            <button
              type="button"
              onClick={resetMorningFlow}
              className="rounded-full border border-th-border px-3 py-1.5 text-xs text-th-text-secondary hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-ring"
            >
              Reset morning flow
            </button>
          </div>
        )}
      </header>

      <div className="flex w-full items-center justify-start">
        <div className="inline-flex rounded-full border border-th-border bg-surface-inset p-1 text-sm">
          <button
            type="button"
            onClick={() => setActiveTab("practice")}
            className={`rounded-full px-4 py-2 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-ring ${
              activeTab === "practice"
                ? "bg-accent-soft-hover text-accent-text"
                : "text-th-text-muted hover:text-th-text"
            }`}
          >
            Practice
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("tasks")}
            className={`rounded-full px-4 py-2 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-ring ${
              activeTab === "tasks"
                ? "bg-secondary-soft text-secondary-text"
                : "text-th-text-muted hover:text-th-text"
            }`}
          >
            Tasks
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("patterns")}
            className={`rounded-full px-4 py-2 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-ring ${
              activeTab === "patterns"
                ? "bg-tertiary-soft text-tertiary-text"
                : "text-th-text-muted hover:text-th-text"
            }`}
          >
            Patterns
          </button>
        </div>
      </div>
    </>
  );
}
