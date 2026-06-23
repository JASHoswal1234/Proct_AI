"use client";

import { useRef, useState } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { FAQ_ITEMS } from "@/constants/content";
import { EASE_OUT_EXPO } from "@/lib/animations";
import { Plus, Minus } from "lucide-react";

export function FAQSection() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const [activeId, setActiveId] = useState<string>(FAQ_ITEMS[0].id);

  return (
    <section
      ref={ref}
      className="section-padding bg-[#FAFAF8]"
      id="faq"
      aria-label="Frequently Asked Questions"
    >
      <div className="container-narrow">
        {/* Heading */}
        <div className="mb-14">
          <motion.span
            className="section-label"
            initial={{ opacity: 0, y: 12 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
          >
            FAQ
          </motion.span>
          <motion.h2
            className="text-display-lg text-[#0F172A] mt-3"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1, ease: EASE_OUT_EXPO }}
          >
            Frequently Asked Questions
          </motion.h2>
        </div>

        {/* FAQ Items */}
        <div className="flex flex-col" role="list">
          {FAQ_ITEMS.map((item, i) => {
            const isActive = activeId === item.id;

            return (
              <motion.div
                key={item.id}
                role="listitem"
                className="border-b cursor-pointer"
                style={{ borderColor: "#E5E7EB" }}
                initial={{ opacity: 0, y: 16 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.55,
                  delay: 0.1 + i * 0.07,
                  ease: EASE_OUT_EXPO,
                }}
                onClick={() => setActiveId(isActive ? "" : item.id)}
              >
                {/* Question row */}
                <motion.div
                  className="flex items-start justify-between gap-6 py-6"
                  animate={{ opacity: isActive ? 1 : 0.38 }}
                  transition={{ duration: 0.35 }}
                >
                  <h3
                    className="font-semibold leading-snug flex-1"
                    style={{
                      fontSize: isActive ? "1.0625rem" : "0.9375rem",
                      color: isActive ? "#0F172A" : "#374151",
                      transition: "font-size 0.3s ease, color 0.3s ease",
                    }}
                  >
                    {item.question}
                  </h3>
                  <div
                    className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                    style={{
                      background: isActive ? "#1E3A8A" : "#F1F5F9",
                      transition: "background 0.3s ease",
                    }}
                  >
                    {isActive ? (
                      <Minus
                        style={{ width: "13px", height: "13px", color: "white" }}
                      />
                    ) : (
                      <Plus
                        style={{ width: "13px", height: "13px", color: "#94A3B8" }}
                      />
                    )}
                  </div>
                </motion.div>

                {/* Answer */}
                <AnimatePresence>
                  {isActive && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
                      style={{ overflow: "hidden" }}
                    >
                      <p className="text-[#64748B] leading-relaxed pb-6 text-[0.9375rem]">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
