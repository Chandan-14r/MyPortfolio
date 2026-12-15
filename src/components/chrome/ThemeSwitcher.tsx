"use client";

import { useApp } from "@/providers/AppProvider";
import { switchTheme } from "@/lib/theme";

export function ThemeSwitcher() {
  const { theme, setTheme } = useApp();

  const handleToggle = (e: React.MouseEvent) => {
    const next = theme === "cyber" ? "series" : "cyber";
    switchTheme(next, { x: e.clientX, y: e.clientY }, setTheme);
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      className="relative flex items-center w-32 h-8 rounded-pill bg-white/[0.08] border border-white/15 p-1 outline-none focus-visible:ring-2 focus-visible:ring-accent overflow-hidden"
      aria-label="Toggle Theme: Cyber or Series"
    >
      <div
        className="absolute top-1 bottom-1 w-[calc(50%-4px)] bg-white rounded-pill transition-transform duration-300 ease-out"
        style={{
          transform: theme === "series" ? "translateX(100%)" : "translateX(0)",
        }}
      />
      <span
        className={`relative w-1/2 text-xs font-bold text-center z-10 transition-colors ${
          theme === "cyber" ? "text-[#050505]" : "text-white/75"
        }`}
      >
        Cyber
      </span>
      <span
        className={`relative w-1/2 text-xs font-bold text-center z-10 transition-colors ${
          theme === "series" ? "text-[#050505]" : "text-white/75"
        }`}
      >
        Series
      </span>
    </button>
  );
}
