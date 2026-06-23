"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { EASE_OUT_EXPO } from "@/lib/animations";

// ─── Product screenshot mockups (placeholder — replace with actual screenshots) ─

function ExamCreationMockup() {
  return (
    <div
      className="w-full h-full rounded-xl overflow-hidden flex flex-col"
      style={{ background: "#FAFAF8", minHeight: "260px" }}
    >
      {/* Toolbar */}
      <div
        className="flex items-center gap-2 px-4 py-3 border-b"
        style={{ borderColor: "#E5E7EB" }}
      >
        <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
        <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
        <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
        <span className="ml-4 text-xs text-[#94A3B8]">Exam Creation — ProctAI</span>
      </div>
      <div className="flex flex-1">
        {/* Sidebar */}
        <div className="w-36 border-r p-3 flex flex-col gap-1.5" style={{ borderColor: "#E5E7EB" }}>
          {["Questions", "Settings", "Schedule", "Preview"].map((item, i) => (
            <div
              key={item}
              className="text-xs px-2.5 py-1.5 rounded-md font-medium"
              style={{
                background: i === 0 ? "#EFF6FF" : "transparent",
                color: i === 0 ? "#2563EB" : "#94A3B8",
              }}
            >
              {item}
            </div>
          ))}
        </div>
        {/* Content */}
        <div className="flex-1 p-4 flex flex-col gap-3">
          <div className="h-4 w-32 rounded bg-[#E5E7EB]" />
          {[1, 2, 3].map((n) => (
            <div
              key={n}
              className="rounded-lg p-3 border"
              style={{ borderColor: "#E5E7EB" }}
            >
              <div className="h-2.5 w-3/4 rounded bg-[#E5E7EB] mb-2" />
              <div className="flex gap-2">
                {["A", "B", "C", "D"].map((opt) => (
                  <div
                    key={opt}
                    className="h-2 flex-1 rounded"
                    style={{
                      background: opt === "B" && n === 1 ? "#DBEAFE" : "#F1F5F9",
                    }}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ProctoringMockup() {
  return (
    <div
      className="w-full h-full rounded-xl overflow-hidden flex flex-col"
      style={{ background: "#0A0F1E", minHeight: "260px" }}
    >
      <div className="flex items-center justify-between px-4 py-3">
        <span className="text-xs font-semibold text-white/70">Live Monitoring</span>
        <div className="flex items-center gap-1.5">
          <div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
          <span className="text-[10px] text-red-400 font-semibold">LIVE</span>
        </div>
      </div>
      <div className="flex flex-1 gap-2 px-3 pb-3">
        {/* Camera feeds */}
        {[
          { violations: 0, status: "OK" },
          { violations: 2, status: "VIOLATION" },
          { violations: 0, status: "OK" },
          { violations: 1, status: "WARNING" },
        ].map((feed, i) => (
          <div
            key={i}
            className="flex-1 rounded-lg aspect-video relative overflow-hidden"
            style={{ background: "#1a1a2e", border: `1px solid ${feed.violations > 1 ? "#EF444440" : "#ffffff10"}` }}
          >
            {/* Face simulation */}
            <div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded"
              style={{
                width: "40%",
                height: "55%",
                border: `1.5px solid ${feed.violations > 0 ? "#EF4444" : "#22C55E"}`,
              }}
            />
            {/* Status */}
            <div
              className="absolute bottom-1 left-1 right-1 text-[8px] font-bold text-center py-0.5 rounded"
              style={{
                background: feed.violations > 1 ? "#EF444430" : feed.violations > 0 ? "#F59E0B30" : "#22C55E30",
                color: feed.violations > 1 ? "#EF4444" : feed.violations > 0 ? "#F59E0B" : "#22C55E",
              }}
            >
              {feed.status}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function AnalyticsMockup() {
  const bars = [68, 82, 74, 91, 79, 87, 93, 76];
  return (
    <div
      className="w-full h-full rounded-xl overflow-hidden flex flex-col"
      style={{ background: "#FAFAF8", minHeight: "260px" }}
    >
      <div className="px-4 pt-4 pb-3 border-b" style={{ borderColor: "#E5E7EB" }}>
        <div className="h-3 w-28 rounded bg-[#E5E7EB] mb-1.5" />
        <div className="flex gap-3">
          {["78.4%", "91.2%", "12.4K"].map((v, i) => (
            <div key={i} className="flex flex-col">
              <span className="text-sm font-bold text-[#0F172A]">{v}</span>
              <span className="text-[10px] text-[#94A3B8]">
                {["Avg Score", "Pass Rate", "Students"][i]}
              </span>
            </div>
          ))}
        </div>
      </div>
      <div className="flex-1 px-4 py-3 flex flex-col gap-2">
        <div className="h-2 w-20 rounded bg-[#F1F5F9]" />
        <div className="flex items-end gap-1.5 flex-1">
          {bars.map((h, i) => (
            <div key={i} className="flex-1 rounded-sm" style={{
              height: `${h * 0.7}%`,
              background: i === 4 ? "#2563EB" : "#DBEAFE",
              minHeight: "8px",
            }} />
          ))}
        </div>
      </div>
    </div>
  );
}

const screenshots = [
  { title: "Exam Creation", component: ExamCreationMockup, rotation: -12 },
  { title: "AI Proctoring", component: ProctoringMockup, rotation: 0 },
  { title: "Analytics Dashboard", component: AnalyticsMockup, rotation: 12 },
];

export function ExperienceProctAI() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section
      ref={ref}
      className="section-padding bg-white"
      id="experience"
      aria-label="Experience ProctAI"
    >
      <div className="container-wide">
        {/* Heading */}
        <div className="text-center mb-20">
          <motion.span
            className="section-label mx-auto"
            initial={{ opacity: 0, y: 12 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
          >
            Product Preview
          </motion.span>
          <motion.h2
            className="text-display-lg text-[#0F172A] mt-2"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1, ease: EASE_OUT_EXPO }}
          >
            Experience ProctAI
          </motion.h2>
          <motion.p
            className="text-[#64748B] text-lg mt-4 max-w-[500px] mx-auto"
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2, ease: EASE_OUT_EXPO }}
          >
            Everything needed to conduct secure and scalable online assessments.
          </motion.p>
        </div>

        {/* Screenshot row */}
        <div
          className="flex items-center justify-center gap-6 perspective-container"
          style={{ perspective: "1400px" }}
        >
          {screenshots.map((screenshot, index) => {
            const isHovered = hoveredIndex === index;
            const isOther = hoveredIndex !== null && !isHovered;
            const MockupComponent = screenshot.component;

            return (
              <motion.div
                key={index}
                className="relative w-full max-w-[340px] cursor-pointer"
                style={{ zIndex: isHovered ? 20 : 10 - index }}
                animate={{
                  rotateY: isHovered ? 0 : screenshot.rotation,
                  scale: isHovered ? 1.05 : isOther ? 0.95 : 1,
                  z: isHovered ? 60 : 0,
                  filter: isOther ? "blur(2px)" : "blur(0px)",
                  opacity: isOther ? 0.65 : 1,
                }}
                transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <div
                  className="rounded-2xl overflow-hidden shadow-[0_8px_40px_rgba(0,0,0,0.1)]"
                  style={{
                    boxShadow: isHovered
                      ? "0 32px 80px rgba(0,0,0,0.2)"
                      : "0 8px 40px rgba(0,0,0,0.08)",
                    transition: "box-shadow 0.55s ease",
                  }}
                >
                  <MockupComponent />
                </div>
                {/* Label */}
                <motion.div
                  className="text-center mt-4"
                  animate={{ opacity: isOther ? 0.4 : 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <span className="text-sm font-semibold text-[#0F172A]">
                    {screenshot.title}
                  </span>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
