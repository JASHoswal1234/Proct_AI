"use client";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { EASE_OUT_EXPO } from "@/lib/animations";
import SocialCards from "@/components/ui/card-fan-carousel";
import Image from "next/image";

// ─── 3 product cards ──────────────────────────────────────────────────────────

const HERO_CARDS = [
  {
    imgUrl: "/card-exam.png",
    alt: "Exam Management — create and schedule assessments",
  },
  {
    imgUrl: "/face-detection.png",
    alt: "AI Proctoring — real-time face detection and violation monitoring",
  },
  {
    imgUrl: "/card-analytics.png",
    alt: "Analytics Dashboard — performance insights and reports",
  },
];


const CAPABILITIES = [
  "AI Proctoring",
  "Automated Evaluation",
  "Coding Assessments",
  "Performance Analytics",
];


// ─── Hero Section ─────────────────────────────────────────────────────────────

export function HeroSection() {
  return (
    <section
      id="hero"
      aria-label="Hero"
      style={{
        background: "#FAFAF8",
        minHeight: "100svh",
        display: "flex",
        alignItems: "center",
        paddingTop: "80px",
        paddingBottom: "0",
        position: "relative",
        overflow: "hidden", // prevent horizontal scroll from fan cards
      }}
    >
      {/* Faint blue glow behind the cards */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          top: "0%",
          right: "-5%",
          width: "55%",
          height: "100%",
          background:
            "radial-gradient(ellipse at center, rgba(219,234,254,0.55) 0%, transparent 68%)",
          pointerEvents: "none",
        }}
      />

      {/*
        Two-column wrapper.
        Left column: z-index 20 — always renders ABOVE the fan cards
        Right column: z-index 10 — fan cards live here; they can bleed left
        but text stays on top thanks to z-index ordering.
      */}
      <div
        style={{
          width: "100%",
          maxWidth: "1400px",
          margin: "0 auto",
          padding: "0 clamp(1.5rem, 4vw, 4rem)",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          alignItems: "center",
          gap: "0",
          position: "relative",
        }}
      >

        {/* ── LEFT: Copy (z-index 20 so it floats above any bleeding card) ── */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "26px",
            position: "relative",
            zIndex: 20,
          }}
        >
          {/* Brand */}
<motion.div
  className="flex items-center gap-4 mb-8"
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
>
  <Image
    src="/logo/proct-ai-logo.png"
    alt="ProctAI"
    width={75}
    height={70}
    className="object-contain"
    priority
  />

  <span
    style={{
      fontFamily: "var(--font-jakarta)",
      fontSize: "4rem",
      fontWeight: 800,
      letterSpacing: "-0.06em",
      lineHeight: 1,
      color: "#0F172A",
    }}
  >
    Proct<span style={{ color: "#2563EB" }}>AI</span>
  </span>
</motion.div>

{/* Headline */}
<motion.h1
  style={{
    fontFamily: "var(--font-jakarta)",
    fontWeight: 800,
    fontSize: "clamp(3rem, 5vw, 5.5rem)",
    lineHeight: 0.95,
    letterSpacing: "-0.06em",
    color: "#0F172A",
    margin: 0,
  }}
  initial={{ opacity: 0, y: 32 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{
    duration: 0.85,
    delay: 0.08,
    ease: EASE_OUT_EXPO,
  }}
>
  Secure Online
  <br />
  Assessments
  <br />
  Powered by <span style={{ color: "#2563EB" }}>AI</span>
</motion.h1>

          {/* Body */}
          <motion.p
            style={{ fontSize: "15px", lineHeight: 1.8, color: "#64748B", maxWidth: "390px", margin: 0 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.18, ease: EASE_OUT_EXPO }}
          >
            Conduct MCQ, Subjective, and Coding Assessments with
            real-time AI monitoring, automated evaluation, and
            detailed performance analytics.
          </motion.p>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.28, ease: EASE_OUT_EXPO }}
          >
            <a
              href="#contact"
              id="hero-cta"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "10px",
                background: "#1E3A8A",
                color: "#fff",
                fontSize: "14px",
                fontWeight: 600,
                borderRadius: "12px",
                padding: "14px 28px",
                boxShadow: "0 2px 8px rgba(30,58,138,0.18)",
                textDecoration: "none",
                transition: "background 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.background = "#1e40af";
                (e.currentTarget as HTMLAnchorElement).style.transform = "translateY(-1px)";
                (e.currentTarget as HTMLAnchorElement).style.boxShadow = "0 4px 16px rgba(30,58,138,0.28)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.background = "#1E3A8A";
                (e.currentTarget as HTMLAnchorElement).style.transform = "translateY(0)";
                (e.currentTarget as HTMLAnchorElement).style.boxShadow = "0 2px 8px rgba(30,58,138,0.18)";
              }}
            >
              Book a Demo
              <ArrowRight style={{ width: "15px", height: "15px" }} />
            </a>
          </motion.div>

          {/* Inline capabilities */}
          <motion.div
            style={{ display: "flex", flexWrap: "wrap", gap: "6px 0" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            {CAPABILITIES.map((cap, i) => (
              <span key={cap} style={{ display: "flex", alignItems: "center", fontSize: "12px", fontWeight: 500, color: "#94A3B8" }}>
                {i > 0 && <span style={{ margin: "0 10px", color: "#E2E8F0" }}>·</span>}
                {cap}
              </span>
            ))}
          </motion.div>

          {/* Trust */}
          <motion.div
            style={{ display: "flex", flexDirection: "column", gap: "10px", paddingTop: "18px", borderTop: "1px solid #E8E8E4" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.54 }}
          >
          </motion.div>
        </div>

        {/* ── RIGHT: Fan carousel (z-index 10, overflow clipped at section) ── */}
        <motion.div
          style={{ position: "relative", zIndex: 10 }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <SocialCards cards={HERO_CARDS} spreadMultiplier={0.45} />
        </motion.div>

      </div>
    </section>
  );
}
