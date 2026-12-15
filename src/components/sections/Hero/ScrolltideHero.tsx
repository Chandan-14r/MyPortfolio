"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowDown, ArrowRight, ArrowUpRight, FileText, Mail, Sparkles } from "lucide-react";
import { useApp } from "@/providers/AppProvider";
import { personalInfo, projects } from "@/lib/portfolio-data";
import { personas } from "@/lib/persona-config";
import { Persona } from "@/lib/theme";
import { Mist } from "./mist";

const easeOutCurve = [0.16, 1, 0.3, 1] as const;

function GitHubIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM7.119 20.452H3.554V9h3.565v11.452z" />
    </svg>
  );
}

const coreStack = ["Next.js", "TypeScript", "Python", "Gemini API", "TensorFlow", "Docker", "GCP", "MongoDB"];

const shortProjectLabels: Record<string, string> = {
  "inheritance-os": "Inheritance",
  investisync: "InvestiSync",
  "nova-agent": "Nova Agent",
  carecompanion: "CareGuard",
};

interface PersonaHeroData {
  eyebrowTag: string;
  accentDotClass: string;
  accentTextClass: string;
  cardTint: string;
  lines: [string, string, string];
  italicWord: string;
  bio: string;
  primaryCta: { label: string; href: string; external?: boolean };
  secondaryCta: { label: string; href: string };
  stats: { value: number; suffix: string; decimals: number; label: string }[];
  defaultProjectIdx: number;
  badgeText: string;
}

const personaHeroMap: Record<Persona, PersonaHeroData> = {
  recruiter: {
    eyebrowTag: "Open to Full-Stack & AI Roles · B.E. CS (8.9 CGPA)",
    accentDotClass: "bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.9)]",
    accentTextClass: "text-emerald-300",
    cardTint: "linear-gradient(150deg, rgba(16,185,129,0.22), rgba(15,23,42,0.7))",
    lines: ["Production", "Full-Stack", "Real"],
    italicWord: "Impact",
    bio: "B.E. Computer Science engineer shipping end-to-end AI web platforms—cutting estate workflows by 60% and hitting 94% model accuracy in production.",
    primaryCta: { label: "View Resume", href: personalInfo.resume, external: true },
    secondaryCta: { label: "See Experience", href: "#journey" },
    stats: [
      { value: 8.9, suffix: "/10", decimals: 1, label: "B.E. CS CGPA" },
      { value: 60, suffix: "%", decimals: 0, label: "Faster Workflows" },
    ],
    defaultProjectIdx: 0,
    badgeText: "Hiring Ready",
  },
  developer: {
    eyebrowTag: "TypeScript · Python · Gemini API · Docker · GCP",
    accentDotClass: "bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.9)]",
    accentTextClass: "text-cyan-300",
    cardTint: "linear-gradient(150deg, rgba(6,182,212,0.22), rgba(15,23,42,0.7))",
    lines: ["Systems", "Engineered", "For"],
    italicWord: "Scale",
    bio: "Building MERN & Python microservices with compound MongoDB indexing (-25% latency), Gemini NLP pipelines, and containerized Cloud Run CI/CD.",
    primaryCta: { label: "Explore GitHub", href: personalInfo.github, external: true },
    secondaryCta: { label: "Inspect Stack", href: "#skills" },
    stats: [
      { value: 200, suffix: "+", decimals: 0, label: "LeetCode Solved" },
      { value: 10, suffix: "k+", decimals: 0, label: "Articles / Day" },
    ],
    defaultProjectIdx: 1,
    badgeText: "System Architecture",
  },
  explorer: {
    eyebrowTag: "Bengaluru · Interactive AI & Web Studio",
    accentDotClass: "bg-indigo-400 shadow-[0_0_12px_rgba(129,140,248,0.9)]",
    accentTextClass: "text-indigo-300",
    cardTint: "linear-gradient(150deg, rgba(99,102,241,0.28), rgba(15,23,42,0.7))",
    lines: ["Engineering", "AI Systems", "Built to"],
    italicWord: "Ship",
    bio: personalInfo.bioMedium,
    primaryCta: { label: "Explore Work", href: "#work" },
    secondaryCta: { label: "Get in Touch", href: "#contact" },
    stats: [
      { value: 500, suffix: "+", decimals: 0, label: "Active Users" },
      { value: 94, suffix: "%", decimals: 0, label: "AI Fall Accuracy" },
    ],
    defaultProjectIdx: 2,
    badgeText: "Shipped Builds",
  },
};

function AnimatedStatNumber({
  value,
  decimals,
  suffix,
  reducedMotion,
}: {
  value: number;
  decimals: number;
  suffix: string;
  reducedMotion: boolean;
}) {
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (reducedMotion) {
      setDisplay(value);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const duration = 650;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(value * eased);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value, reducedMotion]);

  return (
    <span>
      {display.toFixed(decimals)}
      {suffix}
    </span>
  );
}

export function ScrolltideHero() {
  const { persona, setPersona, reducedMotion } = useApp();
  const [time, setTime] = useState("");
  const [activeIdx, setActiveIdx] = useState(0);
  const [isCardHovered, setIsCardHovered] = useState(false);

  const heroRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mistRef = useRef<Mist | null>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const cardTiltRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);

  const activeConfig = personas[persona];
  const heroData = personaHeroMap[persona];

  useEffect(() => {
    setActiveIdx(heroData.defaultProjectIdx);
  }, [heroData.defaultProjectIdx]);

  useEffect(() => {
    const updateTime = () => {
      setTime(
        new Date().toLocaleTimeString("en-US", {
          timeZone: "Asia/Kolkata",
          hour12: false,
          hour: "2-digit",
          minute: "2-digit",
        })
      );
    };
    updateTime();
    const timer = setInterval(updateTime, 15000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!canvasRef.current) return;
    const mist = new Mist(canvasRef.current, reducedMotion);
    mistRef.current = mist;
    return () => {
      mist.dispose();
      mistRef.current = null;
    };
  }, [reducedMotion]);

  useEffect(() => {
    if (reducedMotion || isCardHovered) return;
    const id = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % projects.length);
    }, 5000);
    return () => clearInterval(id);
  }, [reducedMotion, isCardHovered]);

  useEffect(() => {
    if (reducedMotion) return;
    let rafId = 0;

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        if (!heroRef.current) return;
        const rect = heroRef.current.getBoundingClientRect();
        const vh = window.innerHeight || 1;
        const progress = Math.min(1, Math.max(0, -rect.top / vh));
        if (copyRef.current) {
          copyRef.current.style.transform = `translate3d(0, ${progress * -44}px, 0)`;
          copyRef.current.style.opacity = `${Math.max(0.15, 1 - progress * 1.15)}`;
        }
        if (stageRef.current) {
          stageRef.current.style.transform = `translate3d(0, ${progress * -24}px, 0) scale(${1 - progress * 0.03})`;
          stageRef.current.style.opacity = `${Math.max(0.15, 1 - progress * 1.05)}`;
        }
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  const handleCardPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || !cardTiltRef.current) return;
    const r = cardTiltRef.current.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width - 0.5;
    const ny = (e.clientY - r.top) / r.height - 0.5;
    cardTiltRef.current.style.transform = `perspective(1000px) rotateY(${nx * 7}deg) rotateX(${ny * -7}deg) translate3d(0, -2px, 0)`;
  };

  const handleCardPointerLeave = () => {
    setIsCardHovered(false);
    if (cardTiltRef.current) {
      cardTiltRef.current.style.transform = "perspective(1000px) rotateY(0deg) rotateX(0deg) translate3d(0, 0, 0)";
    }
  };

  const featured = projects[activeIdx] || projects[0];
  const navLinks = activeConfig.sectionOrder.filter((s) => s !== "hero").slice(0, 5);

  const socials = [
    { label: "GitHub", href: personalInfo.github, icon: GitHubIcon },
    { label: "LinkedIn", href: personalInfo.linkedin, icon: LinkedInIcon },
    { label: "Email", href: `mailto:${personalInfo.email}`, icon: () => <Mail className="w-4 h-4" /> },
  ];

  return (
    <section
      ref={heroRef}
      id="hero"
      onPointerMove={(e) => mistRef.current?.setPointer(e.clientX, e.clientY, true)}
      onPointerLeave={(e) => mistRef.current?.setPointer(e.clientX, e.clientY, false)}
      className="relative w-full min-h-[100svh] overflow-hidden bg-[#05060d] text-white flex flex-col justify-between"
    >
      <style jsx>{`
        @keyframes stack-marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @keyframes scroll-bob {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(4px); }
        }
        .stack-track {
          display: flex;
          width: max-content;
          animation: stack-marquee 22s linear infinite;
        }
        .stack-track:hover {
          animation-play-state: paused;
        }
        .scroll-bob {
          animation: scroll-bob 2.2s ease-in-out infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .stack-track, .scroll-bob {
            animation: none;
          }
        }
      `}</style>

      {/* WebGL2 Drifting Mesh Canvas + CSS fallback */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 22% 20%, rgba(79,70,229,0.26), transparent 50%), radial-gradient(circle at 82% 70%, rgba(16,185,129,0.18), transparent 52%), #05060d",
        }}
      >
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="absolute -inset-12 w-[calc(100%+6rem)] h-[calc(100%+6rem)] pointer-events-none"
          style={{ filter: "blur(32px) saturate(1.22)" }}
        />
      </div>

      {/* Architectural vertical hairlines + bottom apron */}
      <div className="absolute inset-0 pointer-events-none flex justify-between px-[28%] opacity-40">
        <span className="w-px h-full bg-white/[0.06]" />
        <span className="w-px h-full bg-white/[0.06]" />
      </div>
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(180deg, rgba(5,6,13,0.45) 0%, transparent 22%, transparent 74%, var(--bg) 100%)",
        }}
      />

      {/* Top Editorial Header */}
      <header className="relative z-20 w-full max-w-[1380px] mx-auto px-6 sm:px-10 md:px-14 pr-16 md:pr-14 pt-6 flex items-center justify-between gap-4">
        <a href="#hero" className="inline-flex items-center gap-3 group">
          <span className="w-9 h-9 rounded-xl bg-white text-[#05060d] font-mono font-bold text-xs flex items-center justify-center tracking-wider transition-transform duration-200 group-hover:scale-105">
            CR
          </span>
          <div className="flex flex-col">
            <span className="text-sm font-semibold tracking-tight text-white">Chandan R.S.</span>
            <span className="text-[11px] font-mono text-white/55 tracking-wider uppercase">
              Full-Stack &amp; AI
            </span>
          </div>
        </a>

        {/* Centered Pill Navigation reflecting active persona section order */}
        <nav
          aria-label="Primary sections"
          className="hidden lg:flex items-center gap-1 p-1.5 rounded-xl bg-white/[0.04] border border-white/[0.10] backdrop-blur-md"
        >
          {navLinks.map((section) => (
            <a
              key={section}
              href={`#${section}`}
              className="px-3.5 py-1.5 rounded-lg text-[13px] font-medium text-white/75 hover:text-white hover:bg-white/[0.08] transition-colors capitalize"
            >
              {section}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          {/* Animated Persona Switcher with layoutId pill */}
          <div
            className="hidden sm:inline-flex items-center gap-0.5 p-1 rounded-full bg-white/[0.06] border border-white/[0.12] backdrop-blur-md"
            role="tablist"
            aria-label="Viewer mode"
          >
            {(Object.keys(personas) as Persona[]).map((key) => {
              const active = persona === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setPersona(key)}
                  className={`relative px-3 py-1 rounded-full text-[11px] font-mono uppercase tracking-wider transition-colors ${
                    active ? "text-[#05060d] font-semibold" : "text-white/70 hover:text-white"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="hero-persona-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-white"
                    />
                  )}
                  <span className="relative z-10">{key}</span>
                </button>
              );
            })}
          </div>

          <motion.a
            href={personalInfo.resume}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={reducedMotion ? undefined : { scale: 1.03 }}
            whileTap={reducedMotion ? undefined : { scale: 0.97 }}
            className="hidden md:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-[#05060d] text-xs sm:text-sm font-semibold shadow-lg transition-colors hover:bg-indigo-50"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Resume</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </motion.a>
        </div>
      </header>

      {/* Main Split Editorial Grid */}
      <div className="relative z-10 w-full max-w-[1380px] mx-auto px-6 sm:px-10 md:px-14 py-8 lg:py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left Column: Animates cleanly whenever persona changes */}
        <div ref={copyRef} className="lg:col-span-7 flex flex-col items-start will-change-transform">
          {/* Mobile Persona Switcher */}
          <div
            className="sm:hidden mb-4 inline-flex items-center gap-0.5 p-1 rounded-full bg-white/[0.06] border border-white/[0.12] backdrop-blur-md"
            role="tablist"
            aria-label="Viewer mode mobile"
          >
            {(Object.keys(personas) as Persona[]).map((key) => {
              const active = persona === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setPersona(key)}
                  className={`relative px-2.5 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider transition-colors ${
                    active ? "text-[#05060d] font-semibold" : "text-white/70"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="hero-persona-pill-mobile"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-white"
                    />
                  )}
                  <span className="relative z-10">{key}</span>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={persona}
              initial={reducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.34, ease: easeOutCurve }}
              className="w-full flex flex-col items-start"
            >
              <div className="inline-flex items-center gap-2.5 pt-3 border-t border-white/[0.16] text-xs font-mono uppercase tracking-widest text-white/70 tabular-nums">
                <span className="relative flex h-2.5 w-2.5 items-center justify-center">
                  <span className={`absolute inline-flex h-full w-full rounded-full opacity-70 animate-ping ${heroData.accentDotClass}`} />
                  <span className={`relative inline-flex rounded-full h-2 w-2 ${heroData.accentDotClass}`} />
                </span>
                <span>
                  {heroData.eyebrowTag} · {time || "IST"}
                </span>
              </div>

              <h1
                className="mt-5 font-sans font-semibold text-white tracking-[-0.035em] leading-[0.94]"
                style={{ fontSize: "clamp(2.7rem, 5.8vw, 5.25rem)" }}
              >
                <span className="block overflow-hidden">
                  <motion.span
                    className="block"
                    initial={reducedMotion ? false : { y: "100%" }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.55, delay: 0.02, ease: easeOutCurve }}
                  >
                    {heroData.lines[0]}
                  </motion.span>
                </span>
                <span className="block overflow-hidden">
                  <motion.span
                    className="block"
                    initial={reducedMotion ? false : { y: "100%" }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.55, delay: 0.09, ease: easeOutCurve }}
                  >
                    {heroData.lines[1]}
                  </motion.span>
                </span>
                <span className="block overflow-hidden">
                  <motion.span
                    className="block"
                    initial={reducedMotion ? false : { y: "100%" }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.55, delay: 0.16, ease: easeOutCurve }}
                  >
                    {heroData.lines[2]}{" "}
                    <em
                      className={`font-normal italic ${heroData.accentTextClass}`}
                      style={{ fontFamily: "var(--font-serif-italic), Georgia, serif", letterSpacing: "-0.01em" }}
                    >
                      {heroData.italicWord}
                    </em>
                  </motion.span>
                </span>
              </h1>

              <p className="mt-5 text-[15px] md:text-base leading-relaxed text-white/75 max-w-md">
                {heroData.bio}
              </p>

              {/* Primary CTA + Secondary + Socials */}
              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <motion.a
                  href={heroData.primaryCta.href}
                  target={heroData.primaryCta.external ? "_blank" : undefined}
                  rel={heroData.primaryCta.external ? "noopener noreferrer" : undefined}
                  whileHover={reducedMotion ? undefined : { scale: 1.03 }}
                  whileTap={reducedMotion ? undefined : { scale: 0.97 }}
                  className="inline-flex items-center gap-3 pl-5 pr-2 py-2 rounded-full bg-white text-[#05060d] text-sm font-semibold shadow-[0_10px_28px_rgba(255,255,255,0.14)] transition-colors hover:bg-indigo-50"
                >
                  <span>{heroData.primaryCta.label}</span>
                  <span className="w-8 h-8 rounded-full bg-[#05060d] text-white flex items-center justify-center">
                    {heroData.primaryCta.external ? (
                      <ArrowUpRight className="w-4 h-4" />
                    ) : (
                      <ArrowRight className="w-4 h-4" />
                    )}
                  </span>
                </motion.a>

                <motion.a
                  href={heroData.secondaryCta.href}
                  whileHover={reducedMotion ? undefined : { scale: 1.03 }}
                  whileTap={reducedMotion ? undefined : { scale: 0.97 }}
                  className="inline-flex items-center px-5 py-3 rounded-full bg-white/[0.06] border border-white/[0.16] text-white text-sm font-medium backdrop-blur-md transition-colors hover:bg-white/[0.12]"
                >
                  {heroData.secondaryCta.label}
                </motion.a>

                <motion.a
                  href={personalInfo.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={reducedMotion ? undefined : { scale: 1.03 }}
                  whileTap={reducedMotion ? undefined : { scale: 0.97 }}
                  className="md:hidden inline-flex items-center gap-1.5 px-4 py-3 rounded-full bg-white/[0.06] border border-white/[0.16] text-white text-sm font-medium backdrop-blur-md transition-colors hover:bg-white/[0.12]"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>Resume</span>
                </motion.a>

                <div className="flex items-center gap-2 ml-1">
                  {socials.map((s) => {
                    const Icon = s.icon;
                    return (
                      <motion.a
                        key={s.label}
                        href={s.href}
                        target={s.href.startsWith("http") ? "_blank" : undefined}
                        rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}
                        aria-label={s.label}
                        whileHover={reducedMotion ? undefined : { scale: 1.08, y: -2 }}
                        whileTap={reducedMotion ? undefined : { scale: 0.95 }}
                        className="w-10 h-10 rounded-full border border-white/15 bg-white/[0.04] flex items-center justify-center text-white/75 hover:text-white hover:border-white/35 transition-colors"
                      >
                        <Icon />
                      </motion.a>
                    );
                  })}
                </div>
              </div>

              {/* Persona-Specific Animated Stat Cards */}
              <ul className="mt-8 w-full sm:w-auto grid grid-cols-2 sm:flex gap-3 sm:gap-3.5">
                {heroData.stats.map((st, idx) => (
                  <motion.li
                    key={`${persona}-${st.label}`}
                    whileHover={reducedMotion ? undefined : { y: -3 }}
                    transition={{ duration: 0.2, ease: easeOutCurve }}
                    className="relative flex flex-col justify-between w-full sm:w-[196px] min-h-[112px] p-4 rounded-2xl border border-white/[0.12] backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.09)]"
                    style={{
                      background: idx === 1 ? heroData.cardTint : "rgba(255,255,255,0.04)",
                    }}
                  >
                    <span className="absolute top-3.5 right-4 text-sm text-white/40" aria-hidden="true">
                      *
                    </span>
                    <span className="text-2xl sm:text-3xl font-semibold tracking-tight tabular-nums text-white">
                      <AnimatedStatNumber
                        value={st.value}
                        decimals={st.decimals}
                        suffix={st.suffix}
                        reducedMotion={reducedMotion}
                      />
                    </span>
                    <span className="text-xs text-white/65 font-mono uppercase tracking-wider">
                      {st.label}
                    </span>
                    <span className="absolute right-4 bottom-5 w-3.5 h-px bg-white/25" aria-hidden="true" />
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right Column: 3D Tilt Interactive Portrait + Flagship Build Spotlight Card */}
        <div ref={stageRef} className="lg:col-span-5 will-change-transform">
          <div
            ref={cardTiltRef}
            onPointerEnter={() => setIsCardHovered(true)}
            onPointerMove={handleCardPointerMove}
            onPointerLeave={handleCardPointerLeave}
            style={{ transition: "transform 220ms cubic-bezier(0.16, 1, 0.3, 1)" }}
            className="relative rounded-[28px] border border-white/[0.14] bg-[#0b0e1a]/82 backdrop-blur-xl p-5 shadow-[0_28px_70px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.08)]"
          >
            {/* Identity Header inside Card */}
            <div className="flex items-center justify-between gap-3 pb-4 border-b border-white/[0.08]">
              <div className="flex items-center gap-3 min-w-0">
                <img
                  src={personalInfo.photo}
                  alt={personalInfo.name}
                  className="w-11 h-11 rounded-full object-cover border border-white/25"
                />
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-white truncate">{personalInfo.name}</div>
                  <div className="text-xs text-white/55 truncate">B.E. CS · Bangalore Institute of Technology</div>
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/[0.08] border border-white/20 text-white font-mono text-[10px] uppercase tracking-wider whitespace-nowrap">
                <Sparkles className="w-3 h-3 text-emerald-300" />
                {heroData.badgeText}
              </span>
            </div>

            {/* Active Flagship Project Preview */}
            <div className="mt-4">
              <AnimatePresence mode="wait">
                <motion.div
                  key={featured.id}
                  initial={reducedMotion ? false : { opacity: 0, y: 10, scale: 0.985 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={reducedMotion ? undefined : { opacity: 0, y: -10, scale: 0.985 }}
                  transition={{ duration: 0.32, ease: easeOutCurve }}
                >
                  <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-white/[0.10] bg-black/50 group">
                    <img
                      src={featured.image}
                      alt={featured.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    {/* Animated cycle progress bar across top edge */}
                    {!reducedMotion && !isCardHovered && (
                      <motion.div
                        key={`progress-${activeIdx}-${persona}`}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 5, ease: "linear" }}
                        style={{ transformOrigin: "left center" }}
                        className="absolute top-0 left-0 right-0 h-[2px] bg-white/80 z-10"
                      />
                    )}
                    <div
                      className="absolute inset-0 pointer-events-none"
                      style={{
                        background:
                          "linear-gradient(180deg, transparent 35%, rgba(5,6,13,0.92) 100%)",
                      }}
                    />
                    <div className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between gap-3">
                      <div>
                        <span className="font-mono text-[10px] uppercase tracking-widest text-indigo-300">
                          {featured.type}
                        </span>
                        <h2 className="text-lg font-semibold text-white leading-tight mt-0.5">
                          {featured.title}
                        </h2>
                      </div>
                      <a
                        href="#work"
                        className="px-3 py-1.5 rounded-full bg-white text-[#05060d] text-xs font-semibold inline-flex items-center gap-1 hover:bg-indigo-50 transition-colors shrink-0"
                      >
                        Details
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>

                  <p className="mt-3.5 text-xs leading-relaxed text-white/70 line-clamp-2">
                    {featured.overview}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {featured.tags.slice(0, 4).map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-0.5 rounded-md bg-white/[0.05] border border-white/[0.09] font-mono text-[11px] text-white/75"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Project Selector Tabs */}
            <div className="mt-4 pt-3.5 border-t border-white/[0.08] grid grid-cols-2 sm:grid-cols-4 gap-1.5">
              {projects.map((p, idx) => {
                const isSelected = idx === activeIdx;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    className={`relative px-2.5 py-2 rounded-xl text-left transition-colors ${
                      isSelected
                        ? "text-white border border-white/25"
                        : "bg-white/[0.02] border border-transparent text-white/50 hover:text-white/80 hover:bg-white/[0.06]"
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="spotlight-tab-bg"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        className="absolute inset-0 rounded-xl bg-white/[0.12]"
                      />
                    )}
                    <div className="relative z-10 font-mono text-[10px] opacity-70">0{idx + 1}</div>
                    <div className="relative z-10 text-[11px] font-medium truncate mt-0.5">
                      {shortProjectLabels[p.id] || p.title.split(" ")[0]}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Watermark, Kinetic Stack Marquee & Scroll Prompt */}
      <div className="relative z-10 w-full max-w-[1380px] mx-auto px-6 sm:px-10 md:px-14 pb-20 lg:pb-10 pt-2 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="flex items-end gap-5">
          <span
            aria-hidden="true"
            className="font-sans font-bold tracking-[-0.05em] leading-[0.82] text-white/[0.06] select-none"
            style={{ fontSize: "clamp(2.5rem, 6.5vw, 5.5rem)" }}
          >
            CHANDAN
          </span>
          <a
            href={`#${navLinks[0] || "about"}`}
            className="hidden sm:inline-flex items-center gap-1.5 pb-1 text-xs font-mono uppercase tracking-widest text-white/55 hover:text-white transition-colors"
          >
            <span>Scroll</span>
            <ArrowDown className="w-3.5 h-3.5 scroll-bob" />
          </a>
        </div>

        <div className="md:text-right max-w-full md:max-w-[460px] overflow-hidden">
          <span className="block font-mono text-[11px] uppercase tracking-widest text-white/45 mb-2">
            Core Production Stack
          </span>
          <div className="overflow-hidden mask-gradient" style={{ maskImage: "linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent)" }}>
            <div className="stack-track text-xs sm:text-sm font-medium text-white/80">
              {[...coreStack, ...coreStack].map((tech, idx) => (
                <span key={`${tech}-${idx}`} className="inline-flex items-center gap-4 pr-4 whitespace-nowrap">
                  <span>{tech}</span>
                  <span className="w-1 h-1 rounded-full bg-white/30" aria-hidden="true" />
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
