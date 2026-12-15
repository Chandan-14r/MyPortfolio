"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowUpRight, FileText, Mail } from "lucide-react";
import { useApp } from "@/providers/AppProvider";
import { personalInfo } from "@/lib/portfolio-data";
import { personas } from "@/lib/persona-config";
import { Persona } from "@/lib/theme";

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

interface PersonaHeroData {
  videoSrc: string;
  objectPosition: string;
  ambientGlow: string;
  scrimGradient: string;
  eyebrowTag: string;
  accentDotClass: string;
  accentTextClass: string;
  lines: [string, string];
  italicWord: string;
  bio: string;
  primaryCta: { label: string; href: string; external?: boolean };
  secondaryCta: { label: string; href: string };
  metrics: { value: number; suffix: string; decimals: number; label: string }[];
}

const personaHeroMap: Record<Persona, PersonaHeroData> = {
  recruiter: {
    videoSrc: "/hero-recruiter.mp4",
    objectPosition: "center center",
    ambientGlow: "radial-gradient(ellipse at 50% 30%, rgba(20, 184, 166, 0.22) 0%, transparent 68%)",
    scrimGradient:
      "linear-gradient(95deg, rgba(5,9,14,0.88) 0%, rgba(5,9,14,0.58) 44%, rgba(5,9,14,0.22) 76%, rgba(5,9,14,0.36) 100%)",
    eyebrowTag: "Open to Full-Stack & AI Roles · B.E. CS (8.9 CGPA)",
    accentDotClass: "bg-teal-400 shadow-[0_0_10px_rgba(45,212,191,0.9)]",
    accentTextClass: "text-teal-300",
    lines: ["Production", "Full-Stack"],
    italicWord: "Impact",
    bio: "Computer Science engineer shipping end-to-end AI web platforms—cutting estate workflows by 60% and hitting 94% model accuracy in production.",
    primaryCta: { label: "View Resume", href: personalInfo.resume, external: true },
    secondaryCta: { label: "See Experience", href: "#journey" },
    metrics: [
      { value: 8.9, suffix: "/10", decimals: 1, label: "CGPA" },
      { value: 60, suffix: "%", decimals: 0, label: "Faster Workflows" },
    ],
  },
  developer: {
    videoSrc: "/hero-developer.mp4",
    objectPosition: "68% center",
    ambientGlow: "radial-gradient(ellipse at 50% 30%, rgba(255, 61, 0, 0.22) 0%, transparent 68%)",
    scrimGradient:
      "linear-gradient(96deg, rgba(10,3,0,0.88) 0%, rgba(14,4,0,0.58) 38%, rgba(20,6,0,0.14) 64%, rgba(20,6,0,0) 80%)",
    eyebrowTag: "TypeScript · Python · Gemini API · Docker · GCP",
    accentDotClass: "bg-orange-400 shadow-[0_0_10px_rgba(251,146,60,0.9)]",
    accentTextClass: "text-orange-300",
    lines: ["Systems", "Engineered For"],
    italicWord: "Scale",
    bio: "MERN & Python microservices engineered with compound MongoDB indexing (-25% latency), Gemini NLP pipelines, and containerized Cloud Run CI/CD.",
    primaryCta: { label: "Explore GitHub", href: personalInfo.github, external: true },
    secondaryCta: { label: "Inspect Stack", href: "#skills" },
    metrics: [
      { value: 200, suffix: "+", decimals: 0, label: "LeetCode" },
      { value: 10, suffix: "k+", decimals: 0, label: "News / Day" },
    ],
  },
  explorer: {
    videoSrc: "/hero-explorer.mp4",
    objectPosition: "center center",
    ambientGlow: "radial-gradient(ellipse at 50% 30%, rgba(6, 95, 70, 0.20) 0%, transparent 68%)",
    scrimGradient:
      "linear-gradient(95deg, rgba(4,6,10,0.72) 0%, rgba(4,6,10,0.34) 42%, transparent 72%)",
    eyebrowTag: "Bengaluru, Karnataka · The Full Story",
    accentDotClass: "bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.9)]",
    accentTextClass: "text-emerald-300",
    lines: ["Chandan R.S.", "AI Systems That"],
    italicWord: "Ship",
    bio: personalInfo.bioMedium,
    primaryCta: { label: "Explore Work", href: "#work" },
    secondaryCta: { label: "Get in Touch", href: "#contact" },
    metrics: [
      { value: 500, suffix: "+", decimals: 0, label: "Active Users" },
      { value: 94, suffix: "%", decimals: 0, label: "AI Fall Accuracy" },
    ],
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
    const duration = 620;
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
  const [videoReady, setVideoReady] = useState(false);

  const heroRef = useRef<HTMLElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const heroData = personaHeroMap[persona];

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

  // Ensure each persona video starts playing smoothly on switch
  useEffect(() => {
    setVideoReady(false);
    const v = videoRef.current;
    if (!v) return;
    if (reducedMotion) {
      v.pause();
      setVideoReady(true);
      return;
    }
    const p = v.play();
    if (p?.catch) p.catch(() => {});
  }, [persona, reducedMotion]);

  // Scroll-driven GPU parallax into next section
  useEffect(() => {
    if (reducedMotion) return;
    let rafId = 0;

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        if (!heroRef.current || !copyRef.current) return;
        const rect = heroRef.current.getBoundingClientRect();
        const vh = window.innerHeight || 1;
        const progress = Math.min(1, Math.max(0, -rect.top / vh));
        copyRef.current.style.transform = `translate3d(0, ${progress * -48}px, 0)`;
        copyRef.current.style.opacity = `${Math.max(0.15, 1 - progress * 1.25)}`;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  const socials = [
    { label: "GitHub", href: personalInfo.github, icon: GitHubIcon },
    { label: "LinkedIn", href: personalInfo.linkedin, icon: LinkedInIcon },
    { label: "Email", href: `mailto:${personalInfo.email}`, icon: () => <Mail className="w-4 h-4" /> },
  ];

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative w-full min-h-[100svh] overflow-hidden bg-[#04050a] text-white flex flex-col justify-between"
    >
      {/* Per-Persona Full-Bleed Cinematic Looping Film */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`media-${persona}`}
          initial={reducedMotion ? false : { opacity: 0, scale: 1.03 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={reducedMotion ? undefined : { opacity: 0 }}
          transition={{ duration: 0.75, ease: easeOutCurve }}
          className="absolute inset-0 pointer-events-none"
        >
          <video
            ref={videoRef}
            src={heroData.videoSrc}
            autoPlay={!reducedMotion}
            muted
            loop
            playsInline
            preload="auto"
            onCanPlay={() => setVideoReady(true)}
            style={{ objectPosition: heroData.objectPosition }}
            className={`w-full h-full object-cover transition-opacity duration-700 ${
              videoReady ? "opacity-100" : "opacity-0"
            }`}
          />
        </motion.div>
      </AnimatePresence>

      {/* Directional Asymmetric Scrims so left copy reads cleanly while film shines on the right */}
      <div className="absolute inset-0 bg-black/15 pointer-events-none" />
      <div
        className="absolute inset-0 pointer-events-none transition-all duration-500"
        style={{ background: heroData.scrimGradient }}
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(to bottom, rgba(4,5,10,0.42) 0%, transparent 24%, transparent 68%, var(--bg) 100%)",
        }}
      />
      <div
        className="absolute -top-[14%] left-1/2 -translate-x-1/2 w-[1000px] h-[720px] pointer-events-none transition-all duration-500"
        style={{ background: heroData.ambientGlow }}
      />

      {/* Top Header: Brand Left, Animated Persona Tabs & Resume Right */}
      <header className="relative z-20 w-full max-w-[1440px] mx-auto px-6 sm:px-10 md:px-16 pr-16 md:pr-16 pt-6 flex items-center justify-between gap-4">
        <a href="#hero" className="inline-flex items-center gap-2.5 group">
          <span className="w-8 h-8 rounded-lg bg-white/10 border border-white/20 backdrop-blur-md text-white font-mono font-bold text-xs flex items-center justify-center tracking-wider transition-transform duration-200 group-hover:scale-105">
            CR
          </span>
          <span className="hidden sm:inline text-sm font-medium tracking-tight text-white/90">
            Chandan R.S.
          </span>
        </a>

        <div className="flex items-center gap-2.5">
          {/* Desktop Animated Persona Switcher */}
          <div
            className="hidden sm:inline-flex items-center gap-0.5 p-1 rounded-full bg-black/35 border border-white/15 backdrop-blur-md"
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
                  className={`relative px-3.5 py-1 rounded-full text-[11px] font-mono uppercase tracking-wider transition-colors ${
                    active ? "text-[#05060d] font-semibold" : "text-white/75 hover:text-white"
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
            whileHover={reducedMotion ? undefined : { scale: 1.04 }}
            whileTap={reducedMotion ? undefined : { scale: 0.96 }}
            className="hidden md:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-[#05060d] text-xs font-semibold shadow-lg transition-colors hover:bg-white/90"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Resume</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </motion.a>
        </div>
      </header>

      {/* Left-Anchored Editorial Content */}
      <div
        ref={copyRef}
        className="relative z-10 w-full max-w-[1440px] mx-auto px-6 sm:px-10 md:px-16 pt-[6vh] md:pt-[10vh] pb-6 will-change-transform"
      >
        {/* Mobile Persona Switcher */}
        <div
          className="sm:hidden mb-5 inline-flex items-center gap-0.5 p-1 rounded-full bg-black/40 border border-white/15 backdrop-blur-md"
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
                  active ? "text-[#05060d] font-semibold" : "text-white/75"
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
            initial={reducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: -10 }}
            transition={{ duration: 0.36, ease: easeOutCurve }}
            className="max-w-xl flex flex-col items-start"
          >
            {/* Eyebrow Status Pill */}
            <div className="inline-flex items-center gap-2.5 rounded-full px-3.5 py-1.5 bg-white/[0.06] border border-white/[0.16] backdrop-blur-md">
              <span className="relative flex h-2 w-2 items-center justify-center">
                <span
                  className={`absolute inline-flex h-full w-full rounded-full opacity-75 animate-ping ${heroData.accentDotClass}`}
                />
                <span className={`relative inline-flex rounded-full h-2 w-2 ${heroData.accentDotClass}`} />
              </span>
              <span className="text-[11px] font-mono tracking-wider uppercase text-white/80 tabular-nums">
                {heroData.eyebrowTag} · {time || "IST"}
              </span>
            </div>

            {/* Masked Display Headline */}
            <h1
              className="mt-6 font-sans font-semibold text-white tracking-[-0.03em] leading-[1.04]"
              style={{ fontSize: "clamp(2.5rem, 5.1vw, 4.65rem)" }}
            >
              <span className="block overflow-hidden">
                <motion.span
                  className="block"
                  initial={reducedMotion ? false : { y: "100%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.55, delay: 0.03, ease: easeOutCurve }}
                >
                  {heroData.lines[0]}
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  className="block"
                  initial={reducedMotion ? false : { y: "100%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.55, delay: 0.1, ease: easeOutCurve }}
                >
                  {heroData.lines[1]}{" "}
                  <em
                    className={`font-normal italic ${heroData.accentTextClass}`}
                    style={{ fontFamily: "var(--font-serif-italic), Georgia, serif" }}
                  >
                    {heroData.italicWord}
                  </em>
                </motion.span>
              </span>
            </h1>

            <p className="mt-4 text-[15px] leading-relaxed text-white/75 max-w-md">
              {heroData.bio}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <motion.a
                href={heroData.primaryCta.href}
                target={heroData.primaryCta.external ? "_blank" : undefined}
                rel={heroData.primaryCta.external ? "noopener noreferrer" : undefined}
                whileHover={reducedMotion ? undefined : { scale: 1.03 }}
                whileTap={reducedMotion ? undefined : { scale: 0.97 }}
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-white text-[#05060d] text-sm font-semibold shadow-lg transition-colors hover:bg-white/90"
              >
                <span>{heroData.primaryCta.label}</span>
                {heroData.primaryCta.external ? (
                  <ArrowUpRight className="w-4 h-4" />
                ) : (
                  <ArrowRight className="w-4 h-4" />
                )}
              </motion.a>

              <motion.a
                href={heroData.secondaryCta.href}
                whileHover={reducedMotion ? undefined : { scale: 1.03 }}
                whileTap={reducedMotion ? undefined : { scale: 0.97 }}
                className="inline-flex items-center px-5 py-3 rounded-full bg-white/[0.10] border border-white/[0.20] text-white text-sm font-medium backdrop-blur-md transition-colors hover:bg-white/[0.18]"
              >
                {heroData.secondaryCta.label}
              </motion.a>

              <motion.a
                href={personalInfo.resume}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open Resume"
                title="View Resume"
                whileHover={reducedMotion ? undefined : { scale: 1.06 }}
                whileTap={reducedMotion ? undefined : { scale: 0.95 }}
                className="md:hidden w-11 h-11 rounded-full bg-white/[0.10] border border-white/[0.20] flex items-center justify-center text-white backdrop-blur-md transition-colors hover:bg-white/[0.18]"
              >
                <FileText className="w-4 h-4" />
              </motion.a>
            </div>

            {/* Compact Translucent Metrics Row */}
            <div className="mt-7 flex flex-wrap gap-3">
              {heroData.metrics.map((m) => (
                <div
                  key={`${persona}-${m.label}`}
                  className="px-4 py-2.5 rounded-2xl bg-black/35 border border-white/[0.14] backdrop-blur-md flex items-baseline gap-2.5"
                >
                  <span className="text-lg font-semibold text-white tabular-nums">
                    <AnimatedStatNumber
                      value={m.value}
                      decimals={m.decimals}
                      suffix={m.suffix}
                      reducedMotion={reducedMotion}
                    />
                  </span>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-white/65">
                    {m.label}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom Bar: Social Links Left (keeps bottom-center Nav clear & video unobstructed) */}
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 sm:px-10 md:px-16 pb-24 md:pb-9 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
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
                className="w-9 h-9 rounded-full border border-white/25 bg-black/25 backdrop-blur-sm flex items-center justify-center text-white/80 hover:text-white hover:border-white/50 transition-colors"
              >
                <Icon />
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
