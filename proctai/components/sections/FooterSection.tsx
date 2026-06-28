"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Logo } from "@/components/common/Logo";
import { Linkedin, Mail, ArrowUpRight } from "lucide-react";

const PRODUCT_LINKS = [
  { label: "Features", href: "#features" },
  { label: "AI Proctoring", href: "#proctoring" },
  { label: "Analytics", href: "#analytics" },
  { label: "Contact", href: "#contact" },
];

const COMPANY_LINKS = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
  { label: "Cookie Policy", href: "/cookie-policy" },
  { label: "Data Request", href: "/data-request" },
];

const SOCIAL_LINKS = [
  {
    label: "LinkedIn",
    href: "https://linkedin.com/company/proctai",
    icon: Linkedin,
  },
  {
    label: "Email Us",
    href: "mailto:hello@proctai.in",
    icon: Mail,
  },
];

export function FooterSection() {
  return (
    <footer
      className="border-t py-16"
      style={{ borderColor: "#E5E7EB", background: "white" }}
      aria-label="Footer"
    >
      <div className="container-wide">
        {/* Main row */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-2 flex flex-col gap-4">
            <Logo />
            <p className="text-sm text-[#64748B] leading-relaxed max-w-[280px]">
              AI-Powered Online Examination &amp; Proctoring Platform for
              coaching institutes, colleges, and universities.
            </p>
            {/* Social */}
            <div className="flex items-center gap-3 mt-2">
              {SOCIAL_LINKS.map((link) => {
                const Icon = link.icon;
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                    rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    aria-label={link.label}
                    className="w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5"
                    style={{
                      background: "#F1F5F9",
                      border: "1px solid #E5E7EB",
                    }}
                  >
                    <Icon
                      style={{ width: "15px", height: "15px", color: "#64748B" }}
                      strokeWidth={1.75}
                    />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Product */}
          <div className="flex flex-col gap-3">
            <p className="text-[10px] font-bold uppercase tracking-widest text-[#94A3B8]">
              Product
            </p>
            {PRODUCT_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm text-[#64748B] hover:text-[#0F172A] transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Company */}
          <div className="flex flex-col gap-3">
            <p className="text-[10px] font-bold uppercase tracking-widest text-[#94A3B8]">
              Company
            </p>
            {COMPANY_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-sm text-[#64748B] hover:text-[#0F172A] transition-colors duration-200"
              >
                {link.label}
              </Link>
            ))}
            <a
              href="mailto:hello@proctai.in"
              className="text-sm text-[#64748B] hover:text-[#0F172A] transition-colors duration-200 flex items-center gap-1"
            >
              hello@proctai.in
              <ArrowUpRight style={{ width: "12px", height: "12px" }} />
            </a>
          </div>
        </div>

        {/* Divider */}
        <div className="divider mb-6" />

        {/* Bottom row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#94A3B8]">
            © 2026 ProctAI. All Rights Reserved.
          </p>
          <p className="text-xs text-[#94A3B8]">
            Built for institutions that take examinations seriously.
          </p>
        </div>
      </div>
    </footer>
  );
}
