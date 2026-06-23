"use client";

import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FEATURES } from "@/constants/content";
import { EASE_OUT_EXPO } from "@/lib/animations";
import { useInView } from "framer-motion";
import { ChevronRight } from "lucide-react";

export function FeatureExploration() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const [hoveredFeature, setHoveredFeature] = useState<string | null>(null);

  const activeFeature = hoveredFeature
    ? FEATURES.find((f) => f.id === hoveredFeature)
    : null;

  return (
    <section
      ref={ref}
      className="section-padding bg-[#FAFAF8]"
      id="feature-exploration"
      aria-label="Feature Exploration"
    >
      <div className="container-wide">
        {/* Heading */}
        <div className="mb-16">
          <motion.span
            className="section-label"
            initial={{ opacity: 0, y: 12 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
          >
            All Features
          </motion.span>
          <motion.h2
            className="text-display-lg text-[#0F172A] mt-3 max-w-[540px]"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1, ease: EASE_OUT_EXPO }}
          >
            Every Tool You Need, In One Platform
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* ── Left: Feature List ────────────────────────────────────────── */}
          <div className="flex flex-col divide-y" style={{ borderColor: "#E5E7EB" }}>
            {FEATURES.map((feature, i) => {
              const Icon = feature.icon;
              const isHovered = hoveredFeature === feature.id;

              return (
                <motion.div
                  key={feature.id}
                  className="py-4 cursor-default"
                  initial={{ opacity: 0, x: -20, filter: "blur(4px)" }}
                  animate={inView ? { opacity: 1, x: 0, filter: "blur(0px)" } : {}}
                  transition={{ duration: 0.65, delay: 0.08 + i * 0.07, ease: [0.16, 1, 0.3, 1] }}
                  onMouseEnter={() => setHoveredFeature(feature.id)}
                  onMouseLeave={() => setHoveredFeature(null)}
                >
                  {/* Title row */}
                  <div className="flex items-center gap-3">
                    <motion.div
                      className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                      animate={{
                        background: isHovered ? "#1E3A8A" : "#F1F5F9",
                      }}
                      transition={{ duration: 0.25 }}
                    >
                      <Icon
                        style={{
                          width: "15px",
                          height: "15px",
                          color: isHovered ? "white" : "#94A3B8",
                          transition: "color 0.25s",
                        }}
                        strokeWidth={1.75}
                      />
                    </motion.div>
                    <motion.span
                      className="font-semibold text-sm"
                      animate={{ color: isHovered ? "#0F172A" : "#374151" }}
                      transition={{ duration: 0.2 }}
                    >
                      {feature.title}
                    </motion.span>
                    <motion.div
                      className="ml-auto"
                      animate={{ rotate: isHovered ? 90 : 0, opacity: isHovered ? 1 : 0.3 }}
                      transition={{ duration: 0.25 }}
                    >
                      <ChevronRight
                        style={{ width: "14px", height: "14px", color: "#2563EB" }}
                      />
                    </motion.div>
                  </div>

                  {/* Expanded content */}
                  <AnimatePresence>
                    {isHovered && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
                        style={{ overflow: "hidden" }}
                      >
                        <div className="mt-3 ml-11 flex flex-col gap-3">
                          <p className="text-sm text-[#64748B] leading-relaxed">
                            {feature.description}
                          </p>
                          <ul className="flex flex-col gap-1.5">
                            {feature.benefits.map((benefit) => (
                              <li
                                key={benefit}
                                className="flex items-center gap-2 text-xs text-[#374151]"
                              >
                                <span
                                  className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                                  style={{ background: "#2563EB" }}
                                />
                                {benefit}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>

          {/* ── Right: Image placeholder ────────────────────────────────────── */}
          <motion.div
            className="sticky top-28"
            initial={{ opacity: 0, x: 24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3, ease: EASE_OUT_EXPO }}
          >
            <div
              className="w-full rounded-2xl overflow-hidden flex items-center justify-center"
              style={{
                aspectRatio: "4/3",
                border: "2px dashed #E2E8F0",
                background: "#F8FAFC",
              }}
            >
              {/* Drop your image here — replace the div below with <img src="..." /> */}
              <div className="flex flex-col items-center gap-3 text-center px-8">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center"
                  style={{ background: "rgba(37,99,235,0.07)" }}
                >
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
                    <circle cx="8.5" cy="8.5" r="1.5"/>
                    <polyline points="21 15 16 10 5 21"/>
                  </svg>
                </div>
                <p className="text-sm font-medium text-[#94A3B8]">Image coming soon</p>
                <p className="text-xs text-[#CBD5E1]">Replace this frame with your screenshot</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
