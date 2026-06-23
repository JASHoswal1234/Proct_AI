import { Navbar } from "@/components/common/Navbar";
import { HeroSection } from "@/components/sections/HeroSection";
import { PlatformOverview } from "@/components/sections/PlatformOverview";
import { ExperienceProctAI } from "@/components/sections/ExperienceProctAI";
import { ProctoringStory } from "@/components/sections/ProctoringStory";
import { BulkImport } from "@/components/sections/BulkImport";
import { AssessmentTypes } from "@/components/sections/AssessmentTypes";
import { AIEvaluation } from "@/components/sections/AIEvaluation";
import { FeatureExploration } from "@/components/sections/FeatureExploration";
import { WhyProctAI } from "@/components/sections/WhyProctAI";
import { FAQSection } from "@/components/sections/FAQSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { FooterSection } from "@/components/sections/FooterSection";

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

      {/* S4 — AI Proctoring Story: Dark, pinned scroll, 7 states */}
      <ProctoringStory />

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
