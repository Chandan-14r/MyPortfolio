"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowUpRight, FileText, Mail, Sparkles } from "lucide-react";
import { useApp } from "@/providers/AppProvider";
import { personalInfo, projects, stats } from "@/lib/portfolio-data";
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

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Skills", href: "#skills" },
  { label: "Work", href: "#work" },
  { label: "Contact", href: "#contact" },
];

const coreStack = ["Next.js", "TypeScript", "Python", "Gemini API", "TensorFlow", "Docker", "GCP"];
const shortProjectLabels: Record<string, string> = {
  "inheritance-os": "Inheritance",
  investisync: "InvestiSync",
  "nova-agent": "Nova Agent",
  carecompanion: "CareGuard",
};

export function ScrolltideHero() {
  const { persona, setPersona, reducedMotion } = useApp();
  const [time, setTime] = useState("");
  const [activeIdx, setActiveIdx] = useState(0);

  const heroRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mistRef = useRef<Mist | null>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);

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

  // WebGL2 drifting mesh gradient
  useEffect(() => {
    if (!canvasRef.current) return;
    const mist = new Mist(canvasRef.current, reducedMotion);
    mistRef.current = mist;
    return () => {
      mist.dispose();
      mistRef.current = null;
    };
  }, [reducedMotion]);

  // Subtle auto-advance on showcase when user isn't hovering
  useEffect(() => {
    if (reducedMotion) return;
    const id = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % projects.length);
    }, 5500);
    return () => clearInterval(id);
  }, [reducedMotion]);

  // Scroll-driven GPU parallax into #about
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

  const activePersona = personas[persona];
  const featured = projects[activeIdx] || projects[0];
  const heroStats = stats.slice(0, 2);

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
      {/* WebGL2 Drifting Mesh Canvas + CSS fallback */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 22% 20%, rgba(79,70,229,0.22), transparent 50%), radial-gradient(circle at 82% 70%, rgba(16,185,129,0.14), transparent 52%), #05060d",
        }}
      >
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="absolute -inset-12 w-[calc(100%+6rem)] h-[calc(100%+6rem)] pointer-events-none"
          style={{ filter: "blur(36px) saturate(1.18)" }}
        />
      </div>

      {/* Architectural vertical hairlines + bottom apron into #about */}
      <div className="absolute inset-0 pointer-events-none flex justify-between px-[28%] opacity-40">
        <span className="w-px h-full bg-white/[0.06]" />
        <span className="w-px h-full bg-white/[0.06]" />
      </div>
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(180deg, rgba(5,6,13,0.45) 0%, transparent 22%, transparent 72%, var(--bg) 100%)",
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

        {/* Centered Pill Navigation (Desktop) */}
        <nav
          aria-label="Primary sections"
          className="hidden lg:flex items-center gap-1 p-1.5 rounded-xl bg-white/[0.04] border border-white/[0.10] backdrop-blur-md"
        >
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="px-3.5 py-1.5 rounded-lg text-[13px] font-medium text-white/75 hover:text-white hover:bg-white/[0.08] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          {/* Compact Viewer Mode Switcher */}
          <div
            className="hidden sm:inline-flex items-center gap-1 p-1 rounded-full bg-white/[0.05] border border-white/[0.10] backdrop-blur-md"
            role="group"
            aria-label="Viewer mode"
          >
            {(Object.keys(personas) as Persona[]).map((key) => {
              const active = persona === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setPersona(key)}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-mono uppercase tracking-wider transition-colors ${
                    active
                      ? "bg-white text-[#05060d] font-semibold"
                      : "text-white/65 hover:text-white"
                  }`}
                >
                  {key}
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
      <div className="relative z-10 w-full max-w-[1380px] mx-auto px-6 sm:px-10 md:px-14 py-10 lg:py-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Column: Headline, Actions, Fluxora Stat Cards */}
        <div ref={copyRef} className="lg:col-span-7 flex flex-col items-start will-change-transform">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05, ease: easeOutCurve }}
            className="inline-flex items-center gap-2.5 pt-3 border-t border-white/[0.16] text-xs font-mono uppercase tracking-widest text-white/65 tabular-nums"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.85)]" />
            <span>
              {personalInfo.location.label} · {time || "IST"} · {activePersona.emphasis}
            </span>
          </motion.div>

          <motion.h1
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.14, ease: easeOutCurve }}
            className="mt-5 font-sans font-semibold text-white tracking-[-0.035em] leading-[0.94]"
            style={{ fontSize: "clamp(2.75rem, 5.9vw, 5.35rem)" }}
          >
            Engineering
            <br />
            AI Systems
            <br />
            Built to{" "}
            <em
              className="font-normal italic text-indigo-300"
              style={{ fontFamily: "var(--font-serif-italic), Georgia, serif", letterSpacing: "-0.01em" }}
            >
              Ship
            </em>
          </motion.h1>

          <motion.p
            initial={reducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.24, ease: easeOutCurve }}
            className="mt-5 text-[15px] md:text-base leading-relaxed text-white/70 max-w-md"
          >
            {personalInfo.bioMedium}
          </motion.p>

          {/* Primary CTA + Socials */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.34, ease: easeOutCurve }}
            className="mt-7 flex flex-wrap items-center gap-3.5"
          >
            <motion.a
              href="#work"
              whileHover={reducedMotion ? undefined : { scale: 1.03 }}
              whileTap={reducedMotion ? undefined : { scale: 0.97 }}
              className="inline-flex items-center gap-3 pl-5 pr-2 py-2 rounded-full bg-white text-[#05060d] text-sm font-semibold shadow-[0_10px_28px_rgba(255,255,255,0.14)] transition-colors hover:bg-indigo-50"
            >
              <span>Explore Work</span>
              <span className="w-8 h-8 rounded-full bg-[#05060d] text-white flex items-center justify-center">
                <ArrowRight className="w-4 h-4" />
              </span>
            </motion.a>

            <motion.a
              href="#contact"
              whileHover={reducedMotion ? undefined : { scale: 1.03 }}
              whileTap={reducedMotion ? undefined : { scale: 0.97 }}
              className="inline-flex items-center px-5 py-3 rounded-full bg-white/[0.06] border border-white/[0.16] text-white text-sm font-medium backdrop-blur-md transition-colors hover:bg-white/[0.12]"
            >
              Get in Touch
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
                  <a
                    key={s.label}
                    href={s.href}
                    target={s.href.startsWith("http") ? "_blank" : undefined}
                    rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    aria-label={s.label}
                    className="w-10 h-10 rounded-full border border-white/15 bg-white/[0.04] flex items-center justify-center text-white/75 hover:text-white hover:border-white/35 transition-colors"
                  >
                    <Icon />
                  </a>
                );
              })}
            </div>
          </motion.div>

          {/* Fluxora-style Glass Stat Cards */}
          <motion.ul
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.44, ease: easeOutCurve }}
            className="mt-8 w-full sm:w-auto grid grid-cols-2 sm:flex gap-3 sm:gap-3.5"
          >
            {heroStats.map((st, idx) => (
              <li
                key={st.label}
                className="relative flex flex-col justify-between w-full sm:w-[196px] min-h-[112px] p-4 rounded-2xl border border-white/[0.12] backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.09)]"
                style={{
                  background:
                    idx === 1
                      ? "linear-gradient(150deg, rgba(79,70,229,0.28), rgba(15,23,42,0.65))"
                      : "rgba(255,255,255,0.04)",
                }}
              >
                <span className="absolute top-3.5 right-4 text-sm text-white/40" aria-hidden="true">
                  *
                </span>
                <span className="text-2xl sm:text-3xl font-semibold tracking-tight tabular-nums text-white">
                  {st.value}
                  {st.suffix}
                </span>
                <span className="text-xs text-white/60 font-mono uppercase tracking-wider">
                  {st.label}
                </span>
                <span className="absolute right-4 bottom-5 w-3.5 h-px bg-white/25" aria-hidden="true" />
              </li>
            ))}
          </motion.ul>
        </div>

        {/* Right Column: Interactive Portrait + Flagship Build Spotlight Card */}
        <motion.div
          ref={stageRef}
          initial={reducedMotion ? false : { opacity: 0, y: 20, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.22, ease: easeOutCurve }}
          className="lg:col-span-5 will-change-transform"
        >
          <div className="relative rounded-[28px] border border-white/[0.14] bg-[#0b0e1a]/80 backdrop-blur-xl p-5 shadow-[0_28px_70px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.08)]">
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
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 font-mono text-[10px] uppercase tracking-wider whitespace-nowrap">
                <Sparkles className="w-3 h-3" />
                Shipped Builds
              </span>
            </div>

            {/* Active Flagship Project Preview */}
            <div className="mt-4">
              <AnimatePresence mode="wait">
                <motion.div
                  key={featured.id}
                  initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: easeOutCurve }}
                >
                  <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-white/[0.10] bg-black/50">
                    <img
                      src={featured.image}
                      alt={featured.title}
                      className="w-full h-full object-cover"
                    />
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
                    className={`px-2.5 py-2 rounded-xl text-left transition-colors ${
                      isSelected
                        ? "bg-white/[0.12] border border-white/25 text-white"
                        : "bg-white/[0.02] border border-transparent text-white/50 hover:text-white/80 hover:bg-white/[0.06]"
                    }`}
                  >
                    <div className="font-mono text-[10px] opacity-70">0{idx + 1}</div>
                    <div className="text-[11px] font-medium truncate mt-0.5">
                      {shortProjectLabels[p.id] || p.title.split(" ")[0]}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Watermark & Core Stack Band */}
      <div className="relative z-10 w-full max-w-[1380px] mx-auto px-6 sm:px-10 md:px-14 pb-20 lg:pb-10 pt-2 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <span
          aria-hidden="true"
          className="font-sans font-bold tracking-[-0.05em] leading-[0.82] text-white/[0.055] select-none"
          style={{ fontSize: "clamp(2.5rem, 6.5vw, 5.5rem)" }}
        >
          CHANDAN
        </span>

        <div className="md:text-right">
          <span className="block font-mono text-[11px] uppercase tracking-widest text-white/45 mb-2">
            Core Production Stack
          </span>
          <div className="flex flex-wrap md:justify-end gap-x-4 gap-y-1 text-xs sm:text-sm font-medium text-white/80">
            {coreStack.map((tech) => (
              <span key={tech}>{tech}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
