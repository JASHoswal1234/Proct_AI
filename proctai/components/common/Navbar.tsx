"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/common/Logo";
import { NAV_ITEMS } from "@/constants/content";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 40);
  });

  // Close mobile menu on route change / resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) setMobileOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <>
      <motion.header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
          scrolled
            ? "py-3 bg-white/80 backdrop-blur-xl border-b border-[#E5E7EB]/80 shadow-[0_1px_16px_rgba(0,0,0,0.06)]"
            : "py-5 bg-transparent"
        )}
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="container-wide flex items-center justify-between">
          {/* Logo */}
          <Link
  href="/"
  aria-label="ProctAI Home"
  style={{
    display: "flex",
    alignItems: "center",
    gap: "12px",
    textDecoration: "none",
  }}
>
  <Logo />

  <span
    style={{
      fontSize: "36px",
      fontWeight: 800,
      color: "#111827",
      letterSpacing: "-1px",
    }}
  >
    Proct<span style={{ color: "#2563EB" }}>AI</span>
  </span>
</Link>

          {/* Desktop Nav */}
          <nav
            className="hidden md:flex items-center gap-1"
            role="navigation"
            aria-label="Main navigation"
          >
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200",
                  "text-[#64748B] hover:text-[#0F172A] hover:bg-black/5"
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="#contact"
              className="btn-primary text-sm px-5 py-2.5"
              id="navbar-cta"
            >
              Book a Demo
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-black/5 transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <X className="w-5 h-5 text-[#0F172A]" />
            ) : (
              <Menu className="w-5 h-5 text-[#0F172A]" />
            )}
          </button>
        </div>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <motion.div
        className="fixed inset-0 z-40 bg-white flex flex-col pt-24 px-6 pb-8 md:hidden"
        initial={{ opacity: 0, x: "100%" }}
        animate={{
          opacity: mobileOpen ? 1 : 0,
          x: mobileOpen ? "0%" : "100%",
        }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        aria-hidden={!mobileOpen}
      >
        <nav className="flex flex-col gap-1" role="navigation">
          {NAV_ITEMS.map((item, i) => (
            <motion.div
              key={item.href}
              initial={{ opacity: 0, x: 20 }}
              animate={{
                opacity: mobileOpen ? 1 : 0,
                x: mobileOpen ? 0 : 20,
              }}
              transition={{
                delay: mobileOpen ? i * 0.06 : 0,
                duration: 0.4,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <Link
                href={item.href}
                className="block py-4 text-xl font-medium text-[#0F172A] border-b border-[#E5E7EB]"
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </Link>
            </motion.div>
          ))}
        </nav>

        <motion.div
          className="mt-8"
          initial={{ opacity: 0, y: 16 }}
          animate={{
            opacity: mobileOpen ? 1 : 0,
            y: mobileOpen ? 0 : 16,
          }}
          transition={{ delay: 0.3, duration: 0.4 }}
        >
          <a
            href="#contact"
            className="btn-primary w-full text-base py-3.5"
            onClick={() => setMobileOpen(false)}
          >
            Book a Demo
          </a>
        </motion.div>
      </motion.div>
    </>
  );
}
