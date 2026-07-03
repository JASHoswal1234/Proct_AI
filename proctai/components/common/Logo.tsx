"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  dark?: boolean;
}

export function Logo({
  className,
  dark = false,
}: LogoProps) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <Image
        src="/logo/proct-ai-logo.png"
        alt="ProctAI"
        width={50}
        height={50}
        className="object-contain"
        style={{ width: 50, height: 50 }}
        priority
      />

      <span
        className={cn(
          "font-bold tracking-tight",
          dark ? "text-white" : "text-[#0F172A]"
        )}
        style={{
          fontFamily: "var(--font-playfair)",
          fontSize: "1.75rem",
          lineHeight: 1,
        }}
      >
        {/* Proct */}
      
      </span>
    </div>
  );
}