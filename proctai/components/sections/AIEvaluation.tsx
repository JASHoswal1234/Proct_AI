"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { PIPELINE_NODES } from "@/constants/content";
import { EASE_OUT_EXPO } from "@/lib/animations";

export function AIEvaluation() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });
  const [activeNode, setActiveNode] = useState(-1);

  // Auto-sequence nodes when in view
  const triggered = useRef(false);
  if (inView && !triggered.current) {
    triggered.current = true;
    PIPELINE_NODES.forEach((_, i) => {
      setTimeout(() => setActiveNode(i), i * 700 + 400);
    });
  }

  return (
    <section
      ref={ref}
      className="section-padding bg-[#FAFAF8]"
      id="ai-evaluation"
      aria-label="AI Evaluation"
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
              Automated Evaluation
            </motion.span>
            <motion.h2
              className="text-display-lg text-[#0F172A] mt-3"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1, ease: EASE_OUT_EXPO }}
            >
              Evaluation That Happens Automatically
            </motion.h2>
            <motion.p
              className="text-[#64748B] text-lg mt-5 leading-relaxed"
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2, ease: EASE_OUT_EXPO }}
            >
              From submission to scored result — ProctAI&apos;s AI evaluation engine
              processes every answer, generates feedback, and publishes results
              without any manual intervention.
            </motion.p>

            {/* Stats */}
            <motion.div
              className="mt-10 grid grid-cols-2 gap-4"
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.35, ease: EASE_OUT_EXPO }}
            >
              {[
                { value: "< 30s", label: "Average evaluation time" },
                { value: "96%", label: "Accuracy vs manual scoring" },
                { value: "∞", label: "Evaluations simultaneously" },
                { value: "Free", label: "Admin overhead" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl p-4"
                  style={{ background: "white", border: "1px solid #E5E7EB" }}
                >
                  <p className="text-2xl font-bold text-[#1E3A8A]" style={{ fontFamily: "var(--font-playfair)" }}>
                    {stat.value}
                  </p>
                  <p className="text-xs text-[#64748B] mt-1">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right: Pipeline */}
          <div className="flex flex-col items-center gap-0 relative">
            {PIPELINE_NODES.map((node, i) => {
              const Icon = node.icon;
              const isActive = activeNode >= i;
              const isCurrentlyActive = activeNode === i;

              return (
                <div key={node.id} className="flex flex-col items-center w-full max-w-[360px]">
                  {/* Node */}
                  <motion.div
                    className="w-full rounded-2xl p-4 flex items-center gap-4"
                    animate={{
                      background: isActive ? "white" : "#F8FAFC",
                      borderColor: isActive ? node.color + "40" : "#E5E7EB",
                      boxShadow: isCurrentlyActive
                        ? `0 8px 32px ${node.color}20`
                        : isActive
                        ? "0 2px 8px rgba(0,0,0,0.06)"
                        : "none",
                    }}
                    style={{ border: "1px solid #E5E7EB" }}
                    transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
                  >
                    {/* Icon bubble */}
                    <motion.div
                      className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                      animate={{
                        background: isActive ? `${node.color}15` : "#F1F5F9",
                      }}
                      transition={{ duration: 0.4 }}
                    >
                      <Icon
                        className="w-5 h-5"
                        style={{
                          color: isActive ? node.color : "#CBD5E1",
                          width: "20px",
                          height: "20px",
                          transition: "color 0.4s ease",
                        }}
                        strokeWidth={1.75}
                      />
                    </motion.div>

                    <div className="flex-1 min-w-0">
                      <p
                        className="font-semibold text-sm"
                        style={{
                          color: isActive ? "#0F172A" : "#94A3B8",
                          transition: "color 0.4s ease",
                        }}
                      >
                        {node.title}
                      </p>
                      <p className="text-xs text-[#94A3B8] mt-0.5">{node.description}</p>
                    </div>

                    {/* Active pulse */}
                    {isCurrentlyActive && (
                      <motion.div
                        className="w-2 h-2 rounded-full flex-shrink-0"
                        style={{ background: node.color }}
                        animate={{ scale: [1, 1.4, 1], opacity: [1, 0.6, 1] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                      />
                    )}
                  </motion.div>

                  {/* Connector line */}
                  {i < PIPELINE_NODES.length - 1 && (
                    <div
                      className="w-px relative"
                      style={{ height: "24px" }}
                    >
                      <div className="absolute inset-0 bg-[#E5E7EB]" />
                      <motion.div
                        className="absolute inset-0"
                        style={{ background: node.color, transformOrigin: "top" }}
                        animate={{ scaleY: isActive ? 1 : 0 }}
                        transition={{ duration: 0.4, delay: 0.2 }}
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
