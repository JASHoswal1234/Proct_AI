"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { PLATFORM_CARDS } from "@/constants/content";
import { EASE_OUT_EXPO } from "@/lib/animations";

export function PlatformOverview() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });

  return (
    <section
      ref={ref}
      className="section-padding bg-[#FAFAF8]"
      id="features"
      aria-label="Platform Overview"
    >
      <div className="container-wide">
        {/* Heading */}
        <div className="max-w-[640px] mb-20">
          <motion.span
            className="section-label"
            initial={{ opacity: 0, y: 12 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
          >
            Platform Overview
          </motion.span>
          <motion.h2
            className="text-display-lg text-[#0F172A]"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1, ease: EASE_OUT_EXPO }}
          >
            One Platform.
            <br />
            Complete Assessment Management.
          </motion.h2>
          <motion.p
            className="text-[#64748B] text-lg mt-5 leading-relaxed"
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2, ease: EASE_OUT_EXPO }}
          >
            Create, monitor, evaluate, and analyze examinations from a single
            centralized platform.
          </motion.p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PLATFORM_CARDS.map((card, index) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.id}
                className="card-base p-8 flex flex-col gap-6 group"
                style={{ cursor: "default" }}
                initial={{ opacity: 0, y: 40, scale: 0.94, filter: "blur(6px)" }}
                animate={inView ? { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" } : {}}
                transition={{
                  duration: 0.8,
                  delay: 0.1 + index * 0.12,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{
                  y: -6,
                  scale: 1.02,
                  boxShadow: "0 16px 48px rgba(0,0,0,0.1), 0 4px 16px rgba(37,99,235,0.06)",
                  transition: { duration: 0.3, ease: "easeOut" },
                }}
              >
                {/* Number */}
                <span
                  className="text-[0.6875rem] font-bold tracking-widest"
                  style={{ color: "#CBD5E1" }}
                >
                  {card.number}
                </span>

                {/* Icon */}
                <div className="w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                  style={{ background: "rgba(37,99,235,0.08)" }}
                >
                  <Icon
                    className="w-5 h-5"
                    style={{ color: "#2563EB", width: "20px", height: "20px" }}
                    strokeWidth={1.75}
                  />
                </div>

                {/* Text */}
                <div className="flex flex-col gap-2">
                  <h3
                    className="font-semibold text-lg text-[#0F172A]"
                    style={{ fontFamily: "var(--font-playfair)" }}
                  >
                    {card.title}
                  </h3>
                  <p className="text-sm text-[#64748B] leading-relaxed">
                    {card.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
