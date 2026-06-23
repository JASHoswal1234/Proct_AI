"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useInView, useMotionValue, useSpring, animate } from "framer-motion";
import { ANALYTICS_METRICS } from "@/constants/content";
import { EASE_OUT_EXPO } from "@/lib/animations";
import { TrendingUp, AlertTriangle, Users, Trophy } from "lucide-react";

// ─── Animated Counter ─────────────────────────────────────────────────────────

function AnimatedCounter({
  target,
  suffix,
  active,
}: {
  target: string;
  suffix: string;
  active: boolean;
}) {
  const [display, setDisplay] = useState("0");
  const triggered = useRef(false);

  useEffect(() => {
    if (!active || triggered.current) return;
    triggered.current = true;

    const numTarget = parseInt(target.replace(/[^0-9]/g, ""), 10);
    if (isNaN(numTarget)) {
      setDisplay(target);
      return;
    }

    const duration = 2000;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out expo
      const eased = 1 - Math.pow(1 - progress, 4);
      const current = Math.round(eased * numTarget);

      if (numTarget >= 1000) {
        setDisplay((current / 1000).toFixed(current >= numTarget ? 1 : 0) + "K");
      } else {
        setDisplay(current.toString());
      }

      if (progress < 1) requestAnimationFrame(tick);
      else setDisplay(numTarget >= 1000 ? (numTarget / 1000).toFixed(1) + "K" : target);
    };

    requestAnimationFrame(tick);
  }, [active, target]);

  return (
    <span>
      {display}
      {suffix}
    </span>
  );
}

// ─── Bar Chart Mock ───────────────────────────────────────────────────────────

function BarChart({ active }: { active: boolean }) {
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"];
  const values = [42, 58, 73, 65, 81, 89, 94];

  return (
    <div className="flex items-end gap-2 h-28">
      {values.map((v, i) => (
        <div key={i} className="flex-1 flex flex-col items-center gap-1">
          <motion.div
            className="w-full rounded-sm"
            style={{ background: i === 6 ? "#2563EB" : "#DBEAFE" }}
            initial={{ height: 0 }}
            animate={{ height: active ? `${v}%` : 0 }}
            transition={{ duration: 0.7, delay: 0.1 + i * 0.08, ease: EASE_OUT_EXPO }}
          />
          <span className="text-[9px] text-[#94A3B8]">{months[i]}</span>
        </div>
      ))}
    </div>
  );
}

// ─── Leaderboard Mock ─────────────────────────────────────────────────────────

function LeaderboardMock({ active }: { active: boolean }) {
  const students = [
    { name: "Arjun Sharma", score: 96, rank: 1 },
    { name: "Priya Patel", score: 91, rank: 2 },
    { name: "Rahul Verma", score: 88, rank: 3 },
    { name: "Anika Singh", score: 85, rank: 4 },
  ];

  return (
    <div className="flex flex-col gap-2">
      {students.map((student, i) => (
        <motion.div
          key={student.rank}
          className="flex items-center gap-3 py-2 px-3 rounded-xl"
          style={{
            background: student.rank === 1 ? "rgba(37,99,235,0.06)" : "transparent",
            border: student.rank === 1 ? "1px solid rgba(37,99,235,0.12)" : "1px solid transparent",
          }}
          initial={{ opacity: 0, x: -12 }}
          animate={active ? { opacity: 1, x: 0 } : { opacity: 0, x: -12 }}
          transition={{ duration: 0.5, delay: 0.2 + i * 0.1, ease: EASE_OUT_EXPO }}
        >
          <span
            className="w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold flex-shrink-0"
            style={{
              background: student.rank === 1 ? "#F59E0B" : student.rank === 2 ? "#94A3B8" : student.rank === 3 ? "#CD7C35" : "#F1F5F9",
              color: student.rank <= 3 ? "white" : "#64748B",
            }}
          >
            {student.rank}
          </span>
          <span className="text-xs font-medium text-[#0F172A] flex-1">{student.name}</span>
          <div className="flex items-center gap-2">
            <div className="w-16 h-1.5 rounded-full bg-[#F1F5F9] overflow-hidden">
              <motion.div
                className="h-full rounded-full"
                style={{ background: "#2563EB" }}
                initial={{ width: 0 }}
                animate={active ? { width: `${student.score}%` } : { width: 0 }}
                transition={{ duration: 0.8, delay: 0.3 + i * 0.1 }}
              />
            </div>
            <span className="text-xs font-bold text-[#1E3A8A] w-7 text-right">
              {student.score}%
            </span>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

// ─── Violation Heatmap Mock ────────────────────────────────────────────────────

function ViolationHeatmap({ active }: { active: boolean }) {
  const cells = [3, 0, 7, 2, 12, 4, 1, 0, 8, 5, 15, 3, 6, 2, 0, 9, 4, 11, 2, 7];
  const maxVal = Math.max(...cells);

  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center justify-between mb-1">
        <span className="text-[10px] font-semibold text-[#64748B]">VIOLATION HEATMAP</span>
        <div className="flex items-center gap-1">
          <div className="w-8 h-2 rounded" style={{ background: "linear-gradient(90deg, #FEF3C7, #EF4444)" }} />
          <span className="text-[9px] text-[#94A3B8]">High</span>
        </div>
      </div>
      <div className="grid gap-1" style={{ gridTemplateColumns: "repeat(10, 1fr)" }}>
        {cells.map((val, i) => (
          <motion.div
            key={i}
            className="aspect-square rounded-sm"
            initial={{ opacity: 0 }}
            animate={active ? {
              opacity: 1,
              background: val === 0
                ? "#F1F5F9"
                : `rgba(239,68,68,${0.1 + (val / maxVal) * 0.9})`,
            } : { opacity: 0 }}
            transition={{ duration: 0.3, delay: 0.1 + i * 0.02 }}
          />
        ))}
      </div>
    </div>
  );
}

// ─── Analytics Dashboard Section ──────────────────────────────────────────────

export function AnalyticsDashboard() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });

  const [step, setStep] = useState(0);
  const triggered = useRef(false);

  useEffect(() => {
    if (!inView || triggered.current) return;
    triggered.current = true;
    // Sequential dashboard build: metrics → chart → leaderboard → heatmap
    [0, 1, 2, 3].forEach((s) => {
      setTimeout(() => setStep(s + 1), s * 600 + 300);
    });
  }, [inView]);

  return (
    <section
      ref={ref}
      className="section-padding bg-white"
      id="analytics"
      aria-label="Analytics Dashboard"
    >
      <div className="container-wide">
        {/* Word-tower heading */}
        <div className="text-center mb-16 overflow-hidden">
          <motion.span
            className="section-label mx-auto"
            initial={{ opacity: 0, y: 12 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
          >
            Data & Insights
          </motion.span>

          <h2 className="text-display-lg text-[#0F172A] mt-4">
            {["Assessment", "Intelligence", "at Scale"].map((word, i) => (
              <span key={i} className="inline-block overflow-hidden mr-3">
                <motion.span
                  className="inline-block"
                  initial={{ y: "110%" }}
                  animate={inView ? { y: "0%" } : { y: "110%" }}
                  transition={{
                    duration: 0.9,
                    delay: 0.1 + i * 0.12,
                    ease: EASE_OUT_EXPO,
                  }}
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </h2>

          <motion.p
            className="text-[#64748B] text-lg mt-5 max-w-[520px] mx-auto"
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.5, ease: EASE_OUT_EXPO }}
          >
            Transform examination data into meaningful academic insights.
          </motion.p>
        </div>

        {/* Metric KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {ANALYTICS_METRICS.map((metric, i) => (
            <motion.div
              key={metric.id}
              className="card-base p-6"
              initial={{ opacity: 0, y: 20 }}
              animate={step >= 1 ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: EASE_OUT_EXPO }}
            >
              <p className="text-3xl font-bold text-[#1E3A8A]" style={{ fontFamily: "var(--font-playfair)" }}>
                <AnimatedCounter
                  target={metric.value}
                  suffix={metric.suffix}
                  active={step >= 1}
                />
              </p>
              <p className="text-sm font-semibold text-[#0F172A] mt-1">{metric.label}</p>
              <p className="text-xs text-[#94A3B8] mt-0.5">{metric.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Dashboard body */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main chart */}
          <motion.div
            className="lg:col-span-2 card-base p-6"
            initial={{ opacity: 0, y: 24 }}
            animate={step >= 2 ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <p className="font-semibold text-[#0F172A]">Performance Trend</p>
                <p className="text-xs text-[#94A3B8] mt-0.5">Average score across all exams — last 7 months</p>
              </div>
              <TrendingUp className="w-4 h-4 text-[#22C55E]" style={{ width: "16px", height: "16px" }} />
            </div>
            <BarChart active={step >= 2} />
          </motion.div>

          {/* Leaderboard */}
          <motion.div
            className="card-base p-6"
            initial={{ opacity: 0, y: 24 }}
            animate={step >= 3 ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
          >
            <div className="flex items-center justify-between mb-5">
              <div>
                <p className="font-semibold text-[#0F172A]">Leaderboard</p>
                <p className="text-xs text-[#94A3B8] mt-0.5">Top performers</p>
              </div>
              <Trophy className="w-4 h-4 text-[#F59E0B]" style={{ width: "16px", height: "16px" }} />
            </div>
            <LeaderboardMock active={step >= 3} />
          </motion.div>

          {/* Violation heatmap */}
          <motion.div
            className="lg:col-span-2 card-base p-6"
            initial={{ opacity: 0, y: 24 }}
            animate={step >= 4 ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
          >
            <div className="flex items-center justify-between mb-5">
              <div>
                <p className="font-semibold text-[#0F172A]">Violation Analytics</p>
                <p className="text-xs text-[#94A3B8] mt-0.5">Violations by time slot</p>
              </div>
              <AlertTriangle className="w-4 h-4 text-[#F59E0B]" style={{ width: "16px", height: "16px" }} />
            </div>
            <ViolationHeatmap active={step >= 4} />
          </motion.div>

          {/* Exam stats */}
          <motion.div
            className="card-base p-6 flex flex-col gap-4"
            initial={{ opacity: 0, y: 24 }}
            animate={step >= 4 ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            transition={{ duration: 0.7, delay: 0.1, ease: EASE_OUT_EXPO }}
          >
            <div>
              <p className="font-semibold text-[#0F172A]">Exam Summary</p>
              <p className="text-xs text-[#94A3B8] mt-0.5">Latest assessment</p>
            </div>
            {[
              { label: "Total Students", value: "248", icon: Users },
              { label: "Submitted", value: "241", color: "#22C55E" },
              { label: "Pass Rate", value: "89.6%", color: "#2563EB" },
              { label: "Violations", value: "12", color: "#EF4444" },
            ].map((row, i) => (
              <motion.div
                key={row.label}
                className="flex items-center justify-between py-2 border-b last:border-0"
                style={{ borderColor: "#F1F5F9" }}
                initial={{ opacity: 0, x: 12 }}
                animate={step >= 4 ? { opacity: 1, x: 0 } : { opacity: 0, x: 12 }}
                transition={{ duration: 0.4, delay: 0.2 + i * 0.07 }}
              >
                <span className="text-sm text-[#64748B]">{row.label}</span>
                <span
                  className="text-sm font-bold"
                  style={{ color: row.color ?? "#0F172A" }}
                >
                  {row.value}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
