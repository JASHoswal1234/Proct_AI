import dynamic from "next/dynamic";
import { Navbar } from "@/components/common/Navbar";
import { HeroSection } from "@/components/sections/HeroSection";
import { PlatformOverview } from "@/components/sections/PlatformOverview";

// Lazy load below-the-fold sections
const ExperienceProctAI = dynamic(() => import("@/components/sections/ExperienceProctAI").then(mod => ({ default: mod.ExperienceProctAI })), { ssr: true });
const BulkImport = dynamic(() => import("@/components/sections/BulkImport").then(mod => ({ default: mod.BulkImport })), { ssr: true });
const AssessmentTypes = dynamic(() => import("@/components/sections/AssessmentTypes").then(mod => ({ default: mod.AssessmentTypes })), { ssr: true });
const AIEvaluation = dynamic(() => import("@/components/sections/AIEvaluation").then(mod => ({ default: mod.AIEvaluation })), { ssr: true });
const FeatureExploration = dynamic(() => import("@/components/sections/FeatureExploration").then(mod => ({ default: mod.FeatureExploration })), { ssr: true });
const WhyProctAI = dynamic(() => import("@/components/sections/WhyProctAI").then(mod => ({ default: mod.WhyProctAI })), { ssr: true });
const FAQSection = dynamic(() => import("@/components/sections/FAQSection").then(mod => ({ default: mod.FAQSection })), { ssr: true });
const ContactSection = dynamic(() => import("@/components/sections/ContactSection").then(mod => ({ default: mod.ContactSection })), { ssr: true });
const FooterSection = dynamic(() => import("@/components/sections/FooterSection").then(mod => ({ default: mod.FooterSection })), { ssr: true });

export default function HomePage() {
  return (
    <main>
      {/* Sticky navigation */}
      <Navbar />

      {/* S1 — Hero: Full viewport, product showcase cards */}
      <HeroSection />

      {/* S2 — Platform Overview: 4-card create/monitor/evaluate/analyze */}
      <PlatformOverview />

      {/* S3 — Experience ProctAI: 3 rotated screenshots */}
      <ExperienceProctAI />
  

      {/* S5 — Bulk Import: Excel → questions pipeline */}
      <BulkImport />

      {/* S6 — Assessment Types: MCQ / Subjective / Coding expandable cards */}
      <AssessmentTypes />

      {/* S7 — AI Evaluation: Sequential pipeline animation */}
      <AIEvaluation />

      {/* S9 — Feature Exploration: Accordion ↔ bar chart linked interaction */}
      <FeatureExploration />

      {/* S10 — Why ProctAI: Traditional vs ProctAI comparison table */}
      <WhyProctAI />

      {/* S11 — FAQ: Focus-dim editorial accordion */}
      <FAQSection />

      {/* S12 — Contact/Demo: Real Resend form + lead capture */}
      <ContactSection />

      {/* S13 — Footer */}
      <FooterSection />
    </main>
  );
}
