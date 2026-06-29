"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PROCTORING_STATES } from "@/constants/content";
import { EASE_OUT_EXPO } from "@/lib/animations";
import {
  Camera,
  Clock,
  FileText,
  ShieldAlert,
  ShieldCheck,
  Wifi,
  XCircle,
} from "lucide-react";

// ─── AI Monitoring Dashboard (Right Side) ─────────────────────────────────────

// eslint-disable-next-line @typescript-eslint/no-unused-vars
function MonitoringDashboard({ stateIndex }: { stateIndex: number }) {
  const state = PROCTORING_STATES[stateIndex];
  const isTerminated = state.showTerminated;


  // Violation log — accumulates entries up to the current state
  const violationLog = PROCTORING_STATES.slice(0, stateIndex + 1)
    .filter((s) => s.violationCount > 0 && !s.showTerminated)
    .map((s) => ({
      label: s.label,
      color: s.color,
      severity: s.severity,
      time: `0${9 - s.id}:${String(Math.floor(Math.random() * 50) + 10).padStart(2, "0")}`,
    }))
    .slice(-4); // show last 4 entries

  return (
    <div
      className="w-full rounded-2xl overflow-hidden flex flex-col"
      style={{
        background: "#0D1117",
        border: "1px solid rgba(255,255,255,0.07)",
        minHeight: "480px",
      }}
    >
      {/* ── Top bar: Student + Exam info ────────────────────────────────── */}
      <div
        className="flex items-center justify-between px-5 py-3.5 border-b"
        style={{ borderColor: "rgba(255,255,255,0.06)", background: "#161B22" }}
      >
        <div className="flex items-center gap-3">
          {/* Avatar placeholder */}
          <div
            className="w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-bold flex-shrink-0"
            style={{ background: "#2563EB22", color: "#60A5FA" }}
          >
            AS
          </div>
          <div>
            <p className="text-white text-xs font-semibold leading-none">
              Arjun Sharma
            </p>
            <p className="text-[10px] mt-0.5" style={{ color: "#6B7280" }}>
              Physics Mock Test #3
            </p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          {/* Question progress */}
          <div className="hidden sm:flex items-center gap-1.5">
            <FileText
              style={{ width: "11px", height: "11px", color: "#6B7280" }}
            />
            <span className="text-[11px]" style={{ color: "#6B7280" }}>
              Q.{stateIndex + 12}/30
            </span>
          </div>
          {/* Timer */}
          <div className="flex items-center gap-1.5">
            <Clock
              style={{ width: "11px", height: "11px", color: "#6B7280" }}
            />
            <span className="text-[11px] font-mono" style={{ color: "#9CA3AF" }}>
              0{Math.max(1, 8 - stateIndex)}:
              {String(59 - stateIndex * 7).padStart(2, "0")}
            </span>
          </div>
          {/* Live indicator */}
          <div className="flex items-center gap-1">
            <div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
            <span className="text-[10px] font-bold text-red-400">LIVE</span>
          </div>
        </div>
      </div>

      {/* ── Camera Feed + Detection Layer ───────────────────────────────── */}
      <div
        className="relative flex-1 mx-4 mt-4 rounded-xl overflow-hidden"
        style={{ background: "#090C10", minHeight: "220px" }}
      >
        {/* Subtle grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />

        {/* Scan line animation */}
        {!isTerminated && (
          <div
            className="absolute left-0 right-0 h-px opacity-20 pointer-events-none"
            style={{
              background: `linear-gradient(90deg, transparent, ${state.color}, transparent)`,
              animation: "scanline 4s linear infinite",
            }}
          />
        )}

        {/* ── Detection content per state ── */}
        <AnimatePresence mode="wait">
          <motion.div
            key={stateIndex}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
          >
            {/* No face — empty frame */}
            {stateIndex === 0 && (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                <div
                  className="w-16 h-16 rounded-full border-2 border-dashed flex items-center justify-center"
                  style={{ borderColor: "#F59E0B66" }}
                >
                  <Camera
                    style={{ width: "24px", height: "24px", color: "#F59E0B66" }}
                  />
                </div>
                <span
                  className="text-xs font-semibold tracking-widest uppercase"
                  style={{ color: "#F59E0B99" }}
                >
                  No Face Detected
                </span>
              </div>
            )}

            {/* Multiple faces — two detection boxes */}
            {stateIndex === 1 && (
              <>
                <DetectionBox
                  top="12%"
                  left="10%"
                  width="38%"
                  height="60%"
                  color="#EF4444"
                  label="FACE 1"
                  confidence={98.2}
                />
                <DetectionBox
                  top="20%"
                  left="54%"
                  width="32%"
                  height="50%"
                  color="#EF4444"
                  label="FACE 2 — UNAUTHORIZED"
                  confidence={91.7}
                />
              </>
            )}

            {/* Phone detected */}
            {stateIndex === 2 && (
              <>
                <DetectionBox
                  top="10%"
                  left="15%"
                  width="38%"
                  height="58%"
                  color="#3B82F6"
                  label="STUDENT"
                  confidence={99.1}
                />
                <DetectionBox
                  top="30%"
                  left="58%"
                  width="22%"
                  height="38%"
                  color="#EF4444"
                  label="MOBILE PHONE"
                  confidence={96.4}
                />
              </>
            )}

            {/* Looking away */}
            {stateIndex === 3 && (
              <>
                <DetectionBox
                  top="12%"
                  left="22%"
                  width="52%"
                  height="62%"
                  color="#F59E0B"
                  label="GAZE: LEFT — DEVIATED"
                  confidence={94.3}
                />
                {/* Gaze direction arrow */}
                <div
                  className="absolute top-[30%] left-[12%] text-[10px] font-bold px-2 py-1 rounded"
                  style={{ background: "#F59E0B22", color: "#F59E0B", border: "1px solid #F59E0B44" }}
                >
                  ← GAZE OFF SCREEN
                </div>
              </>
            )}

            {/* Violation recorded */}
            {stateIndex === 4 && (
              <>
                <DetectionBox
                  top="12%"
                  left="18%"
                  width="44%"
                  height="60%"
                  color="#EF4444"
                  label="VIOLATION DETECTED"
                  confidence={97.8}
                  pulse
                />
                {/* Evidence watermark */}
                <div
                  className="absolute bottom-3 right-3 text-[9px] font-bold px-2 py-1 rounded"
                  style={{ background: "#EF444422", color: "#EF4444", border: "1px solid #EF444444" }}
                >
                  EVIDENCE #{stateIndex + 1} • LOGGED
                </div>
              </>
            )}

            {/* Screenshot captured */}
            {stateIndex === 5 && (
              <>
                <DetectionBox
                  top="12%"
                  left="18%"
                  width="44%"
                  height="60%"
                  color="#EF4444"
                  label="SCREENSHOT CAPTURED"
                  confidence={97.8}
                />
                {/* Screenshot flash */}
                <motion.div
                  className="absolute inset-0"
                  initial={{ opacity: 0.6 }}
                  animate={{ opacity: 0 }}
                  transition={{ duration: 0.8 }}
                  style={{ background: "white" }}
                />
                {/* Timestamp stamp */}
                <div
                  className="absolute bottom-3 left-3 text-[9px] font-mono px-2 py-1 rounded"
                  style={{ background: "#00000088", color: "#9CA3AF" }}
                >
                  {new Date().toISOString().replace("T", " ").slice(0, 19)} UTC
                </div>
              </>
            )}

            {/* Terminated */}
            {stateIndex === 6 && (
              <motion.div
                className="absolute inset-0 flex flex-col items-center justify-center gap-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                style={{ background: "rgba(127,29,29,0.55)" }}
              >
                <motion.div
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.1, type: "spring", stiffness: 200 }}
                >
                  <XCircle style={{ width: "52px", height: "52px", color: "#EF4444" }} />
                </motion.div>
                <div className="text-center">
                  <p className="text-white font-bold text-base">
                    Exam Terminated
                  </p>
                  <p
                    className="text-xs mt-1"
                    style={{ color: "#FCA5A5" }}
                  >
                    5 violations exceeded threshold
                  </p>
                </div>
              </motion.div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Corner: ProctAI Vision watermark */}
        <div
          className="absolute top-2.5 left-3 flex items-center gap-1.5 pointer-events-none"
        >
          <div className="w-1 h-1 rounded-full bg-red-500 animate-pulse" />
          <span className="text-[9px] font-semibold" style={{ color: "#6B7280" }}>
            ProctAI Vision v2.4
          </span>
        </div>

        {/* AI badge */}
        <div
          className="absolute top-2.5 right-3 text-[9px] font-bold px-1.5 py-0.5 rounded pointer-events-none"
          style={{ background: "#2563EB22", color: "#60A5FA", border: "1px solid #2563EB33" }}
        >
          AI ACTIVE
        </div>
      </div>

      {/* ── Status bar ──────────────────────────────────────────────────── */}
      <div className="mx-4 mt-3">
        <AnimatePresence mode="wait">
          <motion.div
            key={stateIndex}
            className="rounded-xl px-4 py-3 flex items-center justify-between"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
            style={{
              background: isTerminated
                ? "rgba(127,29,29,0.3)"
                : `${state.bgColor}`,
              border: `1px solid ${state.borderColor}`,
            }}
          >
            <div className="flex items-center gap-3">
              <div
                className="w-2 h-2 rounded-full flex-shrink-0"
                style={{ background: state.color }}
              />
              <div>
                <p
                  className="text-sm font-semibold"
                  style={{ color: "#F1F5F9" }}
                >
                  {state.label}
                </p>
                <p className="text-[11px] mt-0.5" style={{ color: "#9CA3AF" }}>
                  {state.sublabel}
                </p>
              </div>
            </div>
            <div className="text-right flex-shrink-0">
              <p
                className="text-[10px] font-semibold uppercase tracking-widest"
                style={{ color: "#6B7280" }}
              >
                Violations
              </p>
              <motion.p
                key={state.violationCount}
                initial={{ scale: 1.4, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.3 }}
                className="text-xl font-bold leading-none mt-0.5"
                style={{ color: state.violationCount > 0 ? state.color : "#22C55E" }}
              >
                {state.violationCount}
              </motion.p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* ── Violation log ────────────────────────────────────────────────── */}
      <div className="mx-4 mt-3 mb-4 flex flex-col gap-1.5">
        <p
          className="text-[10px] font-bold uppercase tracking-widest mb-1"
          style={{ color: "#374151" }}
        >
          Event Log
        </p>
        {violationLog.length === 0 ? (
          <div className="flex items-center gap-2">
            <ShieldCheck
              style={{ width: "12px", height: "12px", color: "#22C55E" }}
            />
            <span className="text-[11px]" style={{ color: "#6B7280" }}>
              No violations detected
            </span>
          </div>
        ) : (
          <AnimatePresence>
            {violationLog.map((v, i) => (
              <motion.div
                key={v.label + i}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: i * 0.04 }}
                className="flex items-center justify-between py-1.5 px-2 rounded-lg"
                style={{ background: "rgba(255,255,255,0.03)" }}
              >
                <div className="flex items-center gap-2">
                  <ShieldAlert
                    style={{ width: "10px", height: "10px", color: v.color }}
                  />
                  <span className="text-[10px]" style={{ color: "#9CA3AF" }}>
                    {v.label}
                  </span>
                </div>
                <span
                  className="text-[9px] font-mono"
                  style={{ color: "#4B5563" }}
                >
                  {v.time}
                </span>
              </motion.div>
            ))}
          </AnimatePresence>
        )}
      </div>
    </div>
  );
}

// ─── Detection Box Component ──────────────────────────────────────────────────

function DetectionBox({
  top,
  left,
  width,
  height,
  color,
  label,
  confidence,
  pulse = false,
}: {
  top: string;
  left: string;
  width: string;
  height: string;
  color: string;
  label: string;
  confidence: number;
  pulse?: boolean;
}) {
  return (
    <div
      className="absolute"
      style={{ top, left, width, height }}
    >
      {/* Box border */}
      <div
        className="absolute inset-0 rounded"
        style={{
          border: `1.5px solid ${color}`,
          boxShadow: `0 0 12px ${color}22, inset 0 0 12px ${color}08`,
          animation: pulse ? "boxPulse 1.5s ease-in-out infinite" : undefined,
        }}
      >
        {/* Corner brackets */}
        {[
          "top-0 left-0 border-t-2 border-l-2 w-3 h-3",
          "top-0 right-0 border-t-2 border-r-2 w-3 h-3",
          "bottom-0 left-0 border-b-2 border-l-2 w-3 h-3",
          "bottom-0 right-0 border-b-2 border-r-2 w-3 h-3",
        ].map((cls, i) => (
          <div
            key={i}
            className={`absolute rounded-sm ${cls}`}
            style={{ borderColor: color }}
          />
        ))}
      </div>

      {/* Label chip */}
      <div
        className="absolute -top-5 left-0 flex items-center gap-1 px-1.5 py-0.5 rounded-sm text-[9px] font-bold whitespace-nowrap"
        style={{ background: color, color: "white" }}
      >
        {label}
        <span className="opacity-70 font-normal">{confidence}%</span>
      </div>

      {/* Crosshair center */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
        style={{ color: `${color}44` }}
      >
        <svg width="20" height="20" viewBox="0 0 20 20">
          <line x1="10" y1="0" x2="10" y2="7" stroke="currentColor" strokeWidth="1" />
          <line x1="10" y1="13" x2="10" y2="20" stroke="currentColor" strokeWidth="1" />
          <line x1="0" y1="10" x2="7" y2="10" stroke="currentColor" strokeWidth="1" />
          <line x1="13" y1="10" x2="20" y2="10" stroke="currentColor" strokeWidth="1" />
          <circle cx="10" cy="10" r="2" fill="currentColor" />
        </svg>
      </div>
    </div>
  );
}

// ─── Proctoring Story Section ─────────────────────────────────────────────────

export function ProctoringStory() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeState, setActiveState] = useState(0);

  // rAF-throttled, change-only scroll handler — eliminates glitching
  const rafId = useRef<number>(0);
  const currentStateRef = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      if (rafId.current) cancelAnimationFrame(rafId.current);
      rafId.current = requestAnimationFrame(() => {
        const section = sectionRef.current;
        if (!section) return;

        const rect = section.getBoundingClientRect();
        const scrollable = section.scrollHeight - window.innerHeight;
        if (scrollable <= 0) return;

        const scrolled = -rect.top;
        const progress = Math.max(0, Math.min(0.9999, scrolled / scrollable));

        // Map progress to state index — use 0.9999 cap to avoid boundary flicker
        const stateIndex = Math.min(
          Math.floor(progress * PROCTORING_STATES.length),
          PROCTORING_STATES.length - 1
        );

        // Only trigger re-render when state actually changes
        if (stateIndex !== currentStateRef.current) {
          currentStateRef.current = stateIndex;
          setActiveState(stateIndex);
        }
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // run once on mount to set initial state
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafId.current) cancelAnimationFrame(rafId.current);
    };
  }, []);

  const state = PROCTORING_STATES[activeState];

  return (
    <section
      ref={sectionRef}
      className="relative dark-section"
      id="proctoring"
      aria-label="AI Proctoring Story"
      style={{ height: `${100 + PROCTORING_STATES.length * 50}vh` }}
    >
      {/* Sticky viewport */}
      <div className="sticky top-0 h-screen flex items-center overflow-hidden">
        {/* Ambient glow — transitions smoothly with state */}
        <div
          className="absolute inset-0 pointer-events-none transition-all duration-700"
          style={{
            background: `radial-gradient(ellipse 55% 50% at 70% 50%, ${state.bgColor} 0%, transparent 65%)`,
          }}
        />

        <div className="container-wide w-full relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-12 xl:gap-20 items-center">

            {/* ── Left: Badge + Heading + Description ── */}
            <div className="flex flex-col gap-8">
              <div>
                <span
                  className="section-label"
                  style={{
                    color: "#60A5FA",
                    borderColor: "rgba(96,165,250,0.2)",
                    background: "rgba(96,165,250,0.08)",
                  }}
                >
                  AI Proctoring Engine
                </span>
                <h2
                  className="text-display-lg mt-5 leading-[1.08]"
                  style={{ color: "#F1F5F9" }}
                >
                  Every Exam.
                  <br />
                  Continuously
                  <br />
                  Monitored.
                </h2>
                <p
                  className="text-base mt-4 leading-relaxed"
                  style={{ color: "#6B7280" }}
                >
                  Real-time computer vision detects every violation
                  automatically — no human invigilator needed.
                </p>
              </div>

              {/* Scroll hint */}
              <div className="flex items-center gap-2 opacity-40">
                <Wifi
                  style={{ width: "12px", height: "12px", color: "#9CA3AF" }}
                />
                <span className="text-[11px]" style={{ color: "#9CA3AF" }}>
                  Scroll to see each detection in action
                </span>
              </div>
            </div>

            {/* ── Right: Scrolling state tracker list ── */}
            <div className="flex flex-col gap-1">
              {PROCTORING_STATES.map((s, i) => {
                const isActive = i === activeState;
                const isPast = i < activeState;
                return (
                  <div
                    key={s.id}
                    className="flex items-center gap-3 py-3 px-4 rounded-xl transition-all duration-300"
                    style={{
                      background: isActive ? `${s.color}18` : "transparent",
                      border: isActive
                        ? `1px solid ${s.color}30`
                        : "1px solid transparent",
                      opacity: isActive ? 1 : isPast ? 0.5 : 0.28,
                      transform: isActive ? "translateX(4px)" : "translateX(0px)",
                    }}
                  >
                    {/* Dot */}
                    <div
                      className="w-2 h-2 rounded-full flex-shrink-0 transition-all duration-300"
                      style={{
                        background: isActive
                          ? s.color
                          : isPast
                          ? "#374151"
                          : "#1F2937",
                        transform: isActive ? "scale(1.3)" : "scale(1)",
                      }}
                    />
                    <span
                      className="text-sm font-medium flex-1 transition-colors duration-300"
                      style={{
                        color: isActive
                          ? "#F1F5F9"
                          : isPast
                          ? "#6B7280"
                          : "#374151",
                      }}
                    >
                      {s.label}
                    </span>
                    {isActive && (
                      <motion.span
                        initial={{ opacity: 0, scale: 0.7 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-[10px] font-bold px-2.5 py-0.5 rounded-full"
                        style={{ background: s.color, color: "white" }}
                      >
                        NOW
                      </motion.span>
                    )}
                  </div>
                );
              })}
            </div>

          </div>

        </div>
      </div>

      {/* Scanline keyframe (inline) */}
      <style>{`
        @keyframes scanline {
          0%   { top: 0%; }
          100% { top: 100%; }
        }
      `}</style>
    </section>
  );
}
