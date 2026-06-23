"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { ASSESSMENT_TYPES } from "@/constants/content";
import { EASE_OUT_EXPO } from "@/lib/animations";
import { CheckCircle2 } from "lucide-react";

// ─── Monaco-style Code Editor ─────────────────────────────────────────────────

function CodeEditorMockup() {
  const lines = [
    { n: 1, tokens: [{ t: "def ", c: "#C792EA" }, { t: "two_sum", c: "#82AAFF" }, { t: "(nums, target):", c: "#A6ACCD" }] },
    { n: 2, tokens: [{ t: "    result = {}", c: "#A6ACCD" }] },
    { n: 3, tokens: [{ t: "    for ", c: "#C792EA" }, { t: "i, num ", c: "#A6ACCD" }, { t: "in ", c: "#C792EA" }, { t: "enumerate(nums):", c: "#A6ACCD" }] },
    { n: 4, tokens: [{ t: "        complement = target - num", c: "#A6ACCD" }] },
    { n: 5, tokens: [{ t: "        if ", c: "#C792EA" }, { t: "complement ", c: "#A6ACCD" }, { t: "in ", c: "#C792EA" }, { t: "result:", c: "#A6ACCD" }] },
    { n: 6, tokens: [{ t: "            return ", c: "#C792EA" }, { t: "[result[complement], i]", c: "#F78C6C" }] },
    { n: 7, tokens: [{ t: "        result[num] = i", c: "#A6ACCD" }] },
  ];

  return (
    <div className="code-editor p-4 rounded-xl" style={{ background: "#1e1e1e" }}>
      {/* Editor toolbar */}
      <div className="flex items-center justify-between mb-3 pb-3 border-b border-white/10">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
          <div className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
        </div>
        <span className="text-[10px] text-white/30">solution.py · Python 3</span>
      </div>
      {/* Lines */}
      {lines.map((line) => (
        <div key={line.n} className="flex gap-3 text-[11px] leading-6">
          <span className="code-line-num select-none w-5 text-right flex-shrink-0" style={{ color: "#4a5568" }}>
            {line.n}
          </span>
          <span>
            {line.tokens.map((tok, i) => (
              <span key={i} style={{ color: tok.c }}>
                {tok.t}
              </span>
            ))}
          </span>
        </div>
      ))}
      {/* Test results */}
      <div className="mt-4 pt-3 border-t border-white/10 flex flex-col gap-1.5">
        {[
          { label: "Test 1: [2,7,11,15], 9", pass: true },
          { label: "Test 2: [3,2,4], 6", pass: true },
          { label: "Test 3: [3,3], 6", pass: true },
        ].map((test) => (
          <div key={test.label} className="flex items-center gap-2">
            <span
              className="text-[10px] font-bold"
              style={{ color: test.pass ? "#22C55E" : "#EF4444" }}
            >
              {test.pass ? "✓ PASS" : "✗ FAIL"}
            </span>
            <span className="text-[10px] text-white/40">{test.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── MCQ Preview ──────────────────────────────────────────────────────────────

function MCQPreview() {
  return (
    <div className="p-4 rounded-xl bg-[#F8FAFF] border border-[#DBEAFE]">
      <p className="text-sm font-medium text-[#0F172A] mb-3">
        Which data structure operates on LIFO (Last In, First Out) principle?
      </p>
      <div className="grid grid-cols-2 gap-2">
        {["Queue", "Stack", "Array", "Linked List"].map((opt, i) => (
          <div
            key={opt}
            className="text-xs px-3 py-2.5 rounded-lg font-medium border"
            style={{
              background: i === 1 ? "#EFF6FF" : "white",
              borderColor: i === 1 ? "#3B82F6" : "#E5E7EB",
              color: i === 1 ? "#1D4ED8" : "#374151",
            }}
          >
            {String.fromCharCode(65 + i)}. {opt}
          </div>
        ))}
      </div>
      <div className="mt-3 flex items-center gap-2 text-xs text-[#94A3B8]">
        <span>4 marks</span>
        <span>·</span>
        <span>-1 for wrong answer</span>
      </div>
    </div>
  );
}

// ─── Subjective Preview ───────────────────────────────────────────────────────

function SubjectivePreview() {
  return (
    <div className="p-4 rounded-xl bg-[#F8FAFF] border border-[#DBEAFE]">
      <p className="text-sm font-medium text-[#0F172A] mb-3">
        Explain the concept of polymorphism in OOP with an example.
      </p>
      <div
        className="w-full rounded-lg p-3 text-xs text-[#374151] leading-relaxed"
        style={{ background: "white", border: "1px solid #E5E7EB", minHeight: "80px" }}
      >
        Polymorphism means &quot;many forms&quot; — it allows a single interface to represent different data types or classes. In OOP, it enables objects of different types to be treated as instances of a common parent class...
      </div>
      <div className="mt-3 flex items-center gap-2">
        <div
          className="flex-1 flex items-center gap-2 px-3 py-2 rounded-lg text-xs"
          style={{ background: "#F0FDF4", border: "1px solid #BBF7D0" }}
        >
          <CheckCircle2 className="w-3 h-3 text-green-500" style={{ width: "12px", height: "12px" }} />
          <span className="text-green-700 font-medium">AI Score: 8/10</span>
        </div>
      </div>
    </div>
  );
}

const previewComponents = [MCQPreview, SubjectivePreview, CodeEditorMockup];

// ─── Assessment Types Section ─────────────────────────────────────────────────

export function AssessmentTypes() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const [activeType, setActiveType] = useState(0);

  return (
    <section
      ref={ref}
      className="section-padding bg-white"
      id="assessment-types"
      aria-label="Assessment Types"
    >
      <div className="container-wide">
        {/* Heading */}
        <div className="text-center mb-16">
          <motion.span
            className="section-label mx-auto"
            initial={{ opacity: 0, y: 12 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
          >
            Assessment Formats
          </motion.span>
          <motion.h2
            className="text-display-lg text-[#0F172A] mt-3"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1, ease: EASE_OUT_EXPO }}
          >
            Built for Every Assessment Format
          </motion.h2>
        </div>

        {/* Card row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {ASSESSMENT_TYPES.map((type, index) => {
            const isActive = activeType === index;
            const PreviewComponent = previewComponents[index];

            return (
              <motion.div
                key={type.id}
                className="rounded-2xl border cursor-pointer overflow-hidden transition-colors duration-500"
                style={{
                  borderColor: isActive ? "#3B82F6" : "#E5E7EB",
                  background: isActive ? "#FAFBFF" : "white",
                  boxShadow: isActive ? "0 16px 48px rgba(37,99,235,0.12)" : "none",
                }}
                animate={{ scale: isActive ? 1 : 0.97 }}
                transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
                onClick={() => setActiveType(index)}
                initial={{ opacity: 0, y: 28, scale: 0.94, filter: "blur(6px)" }}
                whileInView={{ opacity: 1, y: 0, scale: isActive ? 1 : 0.97, filter: "blur(0px)" }}
                viewport={{ once: true, margin: "-8% 0px" }}
                whileHover={!isActive ? { y: -3, transition: { duration: 0.25 } } : {}}
              >
                {/* Card header */}
                <div className="p-6 pb-4">
                  <div className="flex items-center justify-between mb-4">
                    <span
                      className="text-[10px] font-bold px-2.5 py-1 rounded-full"
                      style={{
                        background: isActive ? "#DBEAFE" : "#F1F5F9",
                        color: isActive ? "#1D4ED8" : "#64748B",
                      }}
                    >
                      {type.tag}
                    </span>
                  </div>
                  <h3
                    className="text-xl font-bold text-[#0F172A] mb-2"
                    style={{ fontFamily: "var(--font-playfair)" }}
                  >
                    {type.title}
                  </h3>
                  <p className="text-sm text-[#64748B] leading-relaxed">{type.description}</p>
                </div>

                {/* Preview (expands when active) */}
                <motion.div
                  animate={{ height: isActive ? "auto" : "0px", opacity: isActive ? 1 : 0 }}
                  transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
                  style={{ overflow: "hidden" }}
                >
                  <div className="px-6 pb-6">
                    <PreviewComponent />
                  </div>
                </motion.div>

                {/* Features list */}
                <div className="px-6 pb-6 flex flex-col gap-2 border-t" style={{ borderColor: isActive ? "#DBEAFE" : "#E5E7EB" }}>
                  <div className="pt-4" />
                  {type.features.map((f) => (
                    <div key={f} className="flex items-center gap-2">
                      <CheckCircle2
                        className="w-3.5 h-3.5 flex-shrink-0"
                        style={{ color: "#22C55E", width: "14px", height: "14px" }}
                      />
                      <span className="text-xs text-[#374151]">{f}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
