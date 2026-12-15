"use client";

import { useApp } from "@/providers/AppProvider";
import { ThemeSwitcher } from "./ThemeSwitcher";
import { personas } from "@/lib/persona-config";
import { Persona } from "@/lib/theme";

const personaKeys: Persona[] = ["recruiter", "developer", "explorer"];

export function Nav() {
  const { persona, setPersona } = useApp();
  const config = personas[persona];

  const cyclePersona = () => {
    const nextIdx = (personaKeys.indexOf(persona) + 1) % personaKeys.length;
    setPersona(personaKeys[nextIdx]);
  };

  return (
    <nav className="fixed bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 z-50 max-w-[calc(100vw-1.5rem)] flex items-center gap-2 p-1.5 sm:p-2 rounded-pill bg-[#0b0e1a]/88 backdrop-blur-md border border-white/15 shadow-lg">
      <button
        type="button"
        onClick={cyclePersona}
        title="Switch viewer mode"
        className="flex items-center gap-1.5 px-3 sm:px-4 py-1 rounded-pill hover:bg-white/10 transition-colors"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
        <span className="text-[11px] sm:text-xs font-mono text-white/85 uppercase tracking-widest">
          {config.id}
        </span>
      </button>

      <div className="hidden md:block w-[1px] h-4 bg-white/15" />

      <ul className="hidden md:flex items-center gap-1 px-2">
        {config.sectionOrder.slice(0, 4).map((section) => (
          <li key={section}>
            <a
              href={`#${section}`}
              className="text-sm font-medium px-3 py-1.5 rounded-pill text-white/70 hover:text-white hover:bg-white/10 transition-colors capitalize"
            >
              {section}
            </a>
          </li>
        ))}
      </ul>

      <div className="w-[1px] h-4 bg-white/15" />

      <ThemeSwitcher />
    </nav>
  );
}
