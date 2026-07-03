"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { EASE_OUT_EXPO } from "@/lib/animations";
import Image from "next/image";

const screenshots = [
  { 
    title: "Exam Creation", 
    imagePath: "/screenshots/exam-creation.png",
    rotation: -12 
  },
  { 
    title: "Live Examination", 
    imagePath: "/screenshots/live-examination.png",
    rotation: 0 
  },
  { 
    title: "Analytics Dashboard", 
    imagePath: "/screenshots/analytics-dashboard.png",
    rotation: 12 
  },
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
                  className="rounded-2xl overflow-hidden shadow-[0_8px_40px_rgba(0,0,0,0.1)] bg-white"
                  style={{
                    boxShadow: isHovered
                      ? "0 32px 80px rgba(0,0,0,0.2)"
                      : "0 8px 40px rgba(0,0,0,0.08)",
                    transition: "box-shadow 0.55s ease",
                  }}
                >
                  <div className="relative w-full aspect-[4/3]">
                    <Image
                      src={screenshot.imagePath}
                      alt={screenshot.title}
                      fill
                      className="object-contain"
                      loading="lazy"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 340px"
                    />
                  </div>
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
