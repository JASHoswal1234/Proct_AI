"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { BULK_IMPORT_STEPS } from "@/constants/content";
import { EASE_OUT_EXPO } from "@/lib/animations";
import { ArrowDown, CheckCircle2 } from "lucide-react";

// ─── Excel Row Mock ───────────────────────────────────────────────────────────

function ExcelPreview({ highlighted }: { highlighted: boolean }) {
  const rows = [
    ["Q1", "Which is NOT a primary color?", "Red", "Blue", "Green", "Purple", "D"],
    ["Q2", "What is the time complexity of binary search?", "O(n)", "O(log n)", "O(n²)", "O(1)", "B"],
    ["Q3", "HTTP status code for 'Not Found'?", "200", "301", "404", "500", "C"],
  ];

  return (
    <div
      className="rounded-xl border overflow-hidden text-xs"
      style={{ borderColor: "#E5E7EB", background: "white" }}
    >
      {/* Excel header */}
      <div
        className="flex items-center gap-2 px-3 py-2 border-b"
        style={{ background: "#F8FAFC", borderColor: "#E5E7EB" }}
      >
        <div className="w-3 h-3 rounded-sm bg-green-600 flex-shrink-0" />
        <span className="text-[11px] font-semibold text-[#374151]">question_bank.xlsx</span>
      </div>
      {/* Headers */}
      <div
        className="grid text-[10px] font-bold text-[#6B7280] px-2 py-1.5 border-b"
        style={{ gridTemplateColumns: "3rem 1fr 6rem 6rem 6rem 6rem 3rem", borderColor: "#E5E7EB", background: "#F1F5F9" }}
      >
        {["#", "Question", "A", "B", "C", "D", "Ans"].map((h) => (
          <span key={h} className="px-1">{h}</span>
        ))}
      </div>
      {/* Rows */}
      {rows.map((row, i) => (
        <motion.div
          key={i}
          className="grid border-b px-2 py-2"
          style={{
            gridTemplateColumns: "3rem 1fr 6rem 6rem 6rem 6rem 3rem",
            borderColor: "#E5E7EB",
            background: highlighted ? `rgba(37,99,235,${0.04 + i * 0.02})` : "white",
          }}
          animate={{
            background: highlighted
              ? `rgba(37,99,235,${0.04 + i * 0.02})`
              : "white",
          }}
          transition={{ delay: i * 0.15 }}
        >
          {row.map((cell, j) => (
            <span
              key={j}
              className="px-1 truncate"
              style={{
                color: j === 6 ? "#2563EB" : "#374151",
                fontWeight: j === 6 ? 700 : 400,
              }}
            >
              {cell}
            </span>
          ))}
        </motion.div>
      ))}
    </div>
  );
}

// ─── Question Card Mock ───────────────────────────────────────────────────────

function QuestionCardPreview() {
  return (
    <div
      className="rounded-xl border p-4"
      style={{ borderColor: "#DBEAFE", background: "#EFF6FF" }}
    >
      <div className="flex items-center justify-between mb-3">
        <span
          className="text-[10px] font-bold px-2 py-0.5 rounded"
          style={{ background: "#2563EB", color: "white" }}
        >
          Q1 · MCQ · 4 pts
        </span>
        <CheckCircle2 className="w-4 h-4 text-green-500" />
      </div>
      <p className="text-sm font-medium text-[#0F172A] mb-3">
        Which is NOT a primary color?
      </p>
      <div className="grid grid-cols-2 gap-2">
        {["Red", "Blue", "Green", "Purple"].map((opt, i) => (
          <div
            key={opt}
            className="text-xs px-3 py-2 rounded-lg font-medium"
            style={{
              background: i === 3 ? "#22C55E20" : "white",
              border: `1px solid ${i === 3 ? "#22C55E" : "#E5E7EB"}`,
              color: i === 3 ? "#15803D" : "#374151",
            }}
          >
            {String.fromCharCode(65 + i)}. {opt}
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Bulk Import Section ──────────────────────────────────────────────────────

export function BulkImport() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });
  const [activeStep, setActiveStep] = useState(-1);

  // Auto-activate steps on inView
  const triggered = useRef(false);
  if (inView && !triggered.current) {
    triggered.current = true;
    BULK_IMPORT_STEPS.forEach((_, i) => {
      setTimeout(() => setActiveStep(i), i * 500 + 300);
    });
  }

  return (
    <section
      ref={ref}
      className="section-padding bg-[#FAFAF8]"
      id="bulk-import"
      aria-label="Bulk Question Import"
    >
      <div className="container-wide">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Copy */}
          <div>
            <motion.span
              className="section-label"
              initial={{ opacity: 0, y: 12 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
            >
              Question Management
            </motion.span>
            <motion.h2
              className="text-display-lg text-[#0F172A] mt-3"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1, ease: EASE_OUT_EXPO }}
            >
              Import Hundreds of Questions in Seconds
            </motion.h2>
            <motion.p
              className="text-[#64748B] text-lg mt-5 leading-relaxed"
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2, ease: EASE_OUT_EXPO }}
            >
              Transform existing Excel and CSV question banks into online assessments
              instantly. No manual entry. No formatting headaches.
            </motion.p>

            {/* Steps */}
            <div className="mt-10 flex flex-col gap-4">
              {BULK_IMPORT_STEPS.map((step, i) => {
                const Icon = step.icon;
                const isActive = activeStep >= i;
                return (
                  <motion.div
                    key={step.id}
                    className="flex items-center gap-4"
                    initial={{ opacity: 0, x: -16 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.3 + i * 0.08, ease: EASE_OUT_EXPO }}
                  >
                    {/* Icon */}
                    <motion.div
                      className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                      animate={{
                        background: isActive ? "#1E3A8A" : "#F1F5F9",
                      }}
                      transition={{ duration: 0.4, delay: i * 0.5 + 0.3 }}
                    >
                      <Icon
                        className="w-4 h-4"
                        style={{ width: "16px", height: "16px" }}
                        color={isActive ? "white" : "#CBD5E1"}
                        strokeWidth={1.75}
                      />
                    </motion.div>
                    {/* Text */}
                    <div>
                      <p
                        className="font-semibold text-sm"
                        style={{ color: isActive ? "#0F172A" : "#94A3B8" }}
                      >
                        {step.title}
                      </p>
                      <p className="text-xs" style={{ color: "#94A3B8" }}>
                        {step.description}
                      </p>
                    </div>
                    {/* Arrow */}
                    {i < BULK_IMPORT_STEPS.length - 1 && (
                      <ArrowDown
                        className="w-3 h-3 text-[#CBD5E1] ml-auto flex-shrink-0"
                        style={{ width: "12px", height: "12px" }}
                      />
                    )}
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Right: Visual */}
          <motion.div
            className="flex flex-col gap-5"
            initial={{ opacity: 0, y: 32 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3, ease: EASE_OUT_EXPO }}
          >
            <ExcelPreview highlighted={activeStep >= 1} />
            <motion.div
              animate={{ opacity: activeStep >= 2 ? 1 : 0, y: activeStep >= 2 ? 0 : 12 }}
              transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
            >
              <div className="flex items-center gap-2 mb-3">
                <div className="h-px flex-1 bg-[#E5E7EB]" />
                <span className="text-xs font-semibold text-[#94A3B8]">QUESTIONS GENERATED</span>
                <div className="h-px flex-1 bg-[#E5E7EB]" />
              </div>
              <QuestionCardPreview />
            </motion.div>
            {activeStep >= 4 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
                className="rounded-xl p-4 flex items-center gap-3"
                style={{ background: "#F0FDF4", border: "1px solid #BBF7D0" }}
              >
                <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
                <div>
                  <p className="text-sm font-semibold text-green-800">Exam Ready to Publish</p>
                  <p className="text-xs text-green-600 mt-0.5">3 questions imported · Share link with students</p>
                </div>
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
