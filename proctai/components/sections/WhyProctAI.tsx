"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { COMPARISON_ROWS } from "@/constants/content";
import { EASE_OUT_EXPO } from "@/lib/animations";
import { X, Check } from "lucide-react";

export function WhyProctAI() {
  const ref = useRef<HTMLElement>(null);

  const inView = useInView(ref, {
    once: true,
    margin: "-10% 0px",
  });

  return (
    <section
      ref={ref}
      id="why-proctai"
      className="section-padding bg-white"
      aria-label="Why Institutions Choose ProctAI"
    >
      <div className="container-wide">
        {/* Heading */}
        <div className="text-center mb-20">
          <motion.span
            className="section-label mx-auto"
            initial={{ opacity: 0, y: 12 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{
              duration: 0.6,
              ease: EASE_OUT_EXPO,
            }}
          >
            THE DIFFERENCE
          </motion.span>

          <motion.h2
            className="text-display-lg text-[#0F172A] mt-3"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{
              duration: 0.7,
              delay: 0.1,
              ease: EASE_OUT_EXPO,
            }}
          >
            Why to Choose ProctAI?
          </motion.h2>

          <motion.p
            className="text-[#64748B] text-lg mt-4 max-w-[620px] mx-auto"
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{
              duration: 0.6,
              delay: 0.2,
              ease: EASE_OUT_EXPO,
            }}
          >
            See how institutions move from manual assessment
            processes to a fully automated AI-powered
            examination workflow.
          </motion.p>
        </div>

        {/* Comparison */}
        <div className="max-w-[950px] mx-auto">
          {/* Header */}
          <motion.div
            className="grid grid-cols-2 md:grid-cols-[1fr_auto_1fr] gap-3 md:gap-5 mb-6 px-2 md:px-4"
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{
              duration: 0.5,
              delay: 0.3,
            }}
          >
            <div className="text-center">
              <span className="text-[10px] md:text-xs font-semibold uppercase tracking-[0.15em] md:tracking-[0.25em] text-[#94A3B8]">
                Traditional Platform
              </span>
            </div>

            <div className="hidden md:block w-10" />

            <div className="text-center">
              <span className="text-[10px] md:text-xs font-semibold uppercase tracking-[0.15em] md:tracking-[0.25em] text-[#2563EB]">
                With ProctAI
              </span>
            </div>
          </motion.div>

          {/* Rows */}
          <div className="flex flex-col gap-3 md:gap-4">
            {COMPARISON_ROWS.map((row, i) => {
              const Icon = row.icon;

              return (
                <motion.div
                  key={i}
                  className="grid grid-cols-2 md:grid-cols-[1fr_auto_1fr] gap-3 md:gap-5 items-center"
                  initial={{
                    opacity: 0,
                    y: 24,
                  }}
                  animate={
                    inView
                      ? {
                          opacity: 1,
                          y: 0,
                        }
                      : {}
                  }
                  transition={{
                    duration: 0.7,
                    delay: 0.35 + i * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  {/* Traditional */}
                  <motion.div
                    whileHover={{
                      y: -2,
                    }}
                    transition={{
                      duration: 0.2,
                    }}
                    className="flex items-center justify-between px-3 md:px-6 py-4 md:py-5 rounded-xl md:rounded-2xl"
                    style={{
                      background: "#F8FAFC",
                      border: "1px solid #E2E8F0",
                      boxShadow:
                        "0 1px 2px rgba(15,23,42,0.03), 0 8px 24px rgba(15,23,42,0.04)",
                    }}
                  >
                    <span className="text-xs md:text-[15px] font-medium text-[#475569] leading-tight">
                      {row.traditional}
                    </span>

                    <X
                      size={14}
                      strokeWidth={2}
                      className="text-[#94A3B8] flex-shrink-0 ml-2"
                    />
                  </motion.div>

                  {/* Center Icon - Hidden on mobile */}
                  <div
                    className="hidden md:flex w-11 h-11 rounded-2xl items-center justify-center flex-shrink-0"
                    style={{
                      background: "#FFFFFF",
                      border: "1px solid #E2E8F0",
                      boxShadow:
                        "0 1px 2px rgba(15,23,42,0.03), 0 6px 16px rgba(15,23,42,0.04)",
                    }}
                  >
                    <Icon
                      size={16}
                      strokeWidth={1.8}
                      className="text-[#64748B]"
                    />
                  </div>

                  {/* ProctAI */}
                  <motion.div
                    whileHover={{
                      y: -2,
                    }}
                    transition={{
                      duration: 0.2,
                    }}
                    className="flex items-center justify-between px-3 md:px-6 py-4 md:py-5 rounded-xl md:rounded-2xl"
                    style={{
                      background: "#EFF6FF",
                      border: "1px solid #BFDBFE",
                      boxShadow:
                        "0 1px 2px rgba(37,99,235,0.04), 0 8px 24px rgba(37,99,235,0.06)",
                    }}
                  >
                    <span
                      className="text-xs md:text-[15px] font-semibold leading-tight"
                      style={{
                        color: "#1E3A8A",
                      }}
                    >
                      {row.proctai}
                    </span>

                    <Check
                      size={14}
                      strokeWidth={2.2}
                      className="text-[#2563EB] flex-shrink-0 ml-2"
                    />
                  </motion.div>
                </motion.div>
              );
            })}
          </div>

          <motion.div
  className="mt-14 border-t border-[#E2E8F0]"
  initial={{ opacity: 0 }}
  animate={inView ? { opacity: 1 } : {}}
  transition={{
    duration: 0.6,
    delay: 0.8,
  }}
/>
        </div>
      </div>
    </section>
  );
}

