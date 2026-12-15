"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, FileText, Mail } from "lucide-react";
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

export function ScrolltideHero() {
  const { persona, setPersona, reducedMotion } = useApp();
  const [time, setTime] = useState("");
  const [videoReady, setVideoReady] = useState(false);
  const heroRef = useRef<HTMLElement>(null);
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

  // Scroll-driven parallax on the hero copy without touching React state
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
        const translateY = progress * -56;
        const opacity = Math.max(0, 1 - progress * 1.35);
        copyRef.current.style.transform = `translate3d(0, ${translateY}px, 0)`;
        copyRef.current.style.opacity = `${opacity}`;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  const activePersona = personas[persona];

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
      {/* Looping ambient film */}
      <video
        src="/hero-aurora.mp4"
        autoPlay={!reducedMotion}
        muted
        loop
        playsInline
        onCanPlay={() => setVideoReady(true)}
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
          videoReady ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Measured scrims & single emerald accent glow */}
      <div className="absolute inset-0 bg-black/25 pointer-events-none" />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(to bottom, rgba(4,5,10,0.45) 0%, transparent 25%, transparent 58%, #04050a 100%)",
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(to right, rgba(4,5,10,0.55) 0%, rgba(4,5,10,0.18) 45%, transparent 80%)",
        }}
      />
      <div
        className="absolute -top-[14%] left-1/2 -translate-x-1/2 w-[1000px] h-[700px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 50% 30%, rgba(16, 185, 129, 0.16) 0%, transparent 68%)",
        }}
      />

      {/* Top-right compact persona switcher (keeps bottom-center Nav clear) */}
      <div className="relative z-10 w-full px-6 sm:px-10 md:px-16 pt-6 flex justify-end">
        <div
          className="inline-flex items-center gap-1 p-1 rounded-full bg-white/[0.06] border border-white/[0.12] backdrop-blur-md"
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
                className={`px-3 py-1 rounded-full text-xs font-mono uppercase tracking-wider transition-colors ${
                  active
                    ? "bg-white text-[#04050a] font-semibold"
                    : "text-white/70 hover:text-white"
                }`}
              >
                {key}
              </button>
            );
          })}
        </div>
      </div>

      {/* Top-left anchored editorial hero content */}
      <div
        ref={copyRef}
        className="relative z-10 flex flex-col items-start pt-[10vh] md:pt-[14vh] px-6 sm:px-10 md:px-16 max-w-4xl will-change-transform"
      >
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.08, ease: easeOutCurve }}
          className="inline-flex items-center gap-2.5 rounded-full px-3.5 py-1.5 bg-white/[0.06] border border-white/[0.14] backdrop-blur-md"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
          <span className="text-xs font-mono tracking-wider uppercase text-white/80 tabular-nums">
            {personalInfo.location.label} · {time || "IST"} · {activePersona.emphasis}
          </span>
        </motion.div>

        <motion.h1
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.2, ease: easeOutCurve }}
          className="mt-6 font-sans font-medium text-white tracking-[-0.03em] leading-[1.02]"
          style={{ fontSize: "clamp(2.6rem, 5.6vw, 4.75rem)" }}
        >
          Chandan R.S.
          <br />
          AI Systems That{" "}
          <span
            className="italic font-normal text-emerald-300"
            style={{ fontFamily: "var(--font-serif-italic), Georgia, serif" }}
          >
            Ship
          </span>
        </motion.h1>

        <motion.p
          initial={reducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.34, ease: easeOutCurve }}
          className="mt-5 text-[15px] md:text-base leading-relaxed text-white/70 max-w-lg"
        >
          {personalInfo.bioMedium}
        </motion.p>

        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.46, ease: easeOutCurve }}
          className="mt-8 flex flex-wrap items-center gap-3.5"
        >
          <motion.a
            href="#work"
            whileHover={reducedMotion ? undefined : { scale: 1.03 }}
            whileTap={reducedMotion ? undefined : { scale: 0.97 }}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#04050a] text-sm font-semibold transition-colors hover:bg-emerald-50"
          >
            Explore Work
            <ArrowUpRight className="w-4 h-4" />
          </motion.a>

          <motion.a
            href="#contact"
            whileHover={reducedMotion ? undefined : { scale: 1.03 }}
            whileTap={reducedMotion ? undefined : { scale: 0.97 }}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/[0.08] border border-white/[0.18] text-white text-sm font-medium backdrop-blur-md transition-colors hover:bg-white/[0.14]"
          >
            Get in Touch
          </motion.a>

          <motion.a
            href={personalInfo.resume}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open Resume"
            title="View Resume"
            whileHover={reducedMotion ? undefined : { scale: 1.06 }}
            whileTap={reducedMotion ? undefined : { scale: 0.95 }}
            className="w-11 h-11 rounded-full bg-white/[0.08] border border-white/[0.18] flex items-center justify-center text-white/90 backdrop-blur-md transition-colors hover:bg-white/[0.16]"
          >
            <FileText className="w-4 h-4" />
          </motion.a>
        </motion.div>
      </div>

      {/* Bottom bar: socials left */}
      <div className="relative z-10 w-full px-6 sm:px-10 md:px-16 pb-8 pt-12 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          {socials.map((s) => {
            const Icon = s.icon;
            return (
              <a
                key={s.label}
                href={s.href}
                target={s.href.startsWith("http") ? "_blank" : undefined}
                rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}
                aria-label={s.label}
                className="w-9 h-9 rounded-full border border-white/20 bg-white/[0.04] flex items-center justify-center text-white/75 hover:text-white hover:border-white/40 transition-colors"
              >
                <Icon />
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
