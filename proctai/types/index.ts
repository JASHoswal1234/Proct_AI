// All TypeScript interfaces and types for ProctAI website

import { LucideIcon } from "lucide-react";

// ─── Navigation ───────────────────────────────────────────────────────────────

export interface NavItem {
  label: string;
  href: string;
}

// ─── Hero Section ─────────────────────────────────────────────────────────────

export interface ShowcaseCard {
  id: number;
  title: string;
  description: string;
  badge: string;
  color: string;
  accentColor: string;
}

// ─── Platform Overview ────────────────────────────────────────────────────────

export interface PlatformCard {
  id: string;
  icon: LucideIcon;
  title: string;
  description: string;
  number: string;
}

// ─── Assessment Types ─────────────────────────────────────────────────────────

export interface AssessmentType {
  id: string;
  title: string;
  description: string;
  features: string[];
  tag: string;
}

// ─── AI Proctoring States ─────────────────────────────────────────────────────

export type ViolationSeverity = "none" | "warning" | "critical";

export interface ProctoringState {
  id: number;
  label: string;
  sublabel: string;
  severity: ViolationSeverity;
  color: string;
  bgColor: string;
  borderColor: string;
  violationCount: number;
  showBoundingBox: boolean;
  boundingBoxCount: number;
  showPhone: boolean;
  showTerminated: boolean;
}

// ─── AI Evaluation Pipeline ───────────────────────────────────────────────────

export interface PipelineNode {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  color: string;
}

// ─── Feature Exploration ──────────────────────────────────────────────────────

export interface Feature {
  id: string;
  title: string;
  description: string;
  benefits: string[];
  barValue: number; // 0–100
  icon: LucideIcon;
}

// ─── FAQ ──────────────────────────────────────────────────────────────────────

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

// ─── Contact Form ─────────────────────────────────────────────────────────────

export type ExamMethod =
  | "offline"
  | "google-forms"
  | "existing-lms"
  | "other";

export interface ContactFormData {
  fullName: string;
  institutionName: string;
  designation: string;
  phone: string;
  email: string;
  numberOfStudents: string;
  currentExamMethod: ExamMethod | "";
  message: string;
}

// ─── API Types ────────────────────────────────────────────────────────────────

export interface ApiResponse<T = unknown> {
  success: boolean;
  message: string;
  data?: T;
  error?: string;
}

export interface ContactSubmissionResponse {
  leadId: string;
}

export interface DemoRequestResponse {
  bookingId: string;
}

// ─── Repository Pattern (Future DB Integration) ────────────────────────────────

export interface Lead {
  id?: string;
  fullName: string;
  institutionName: string;
  designation: string;
  phone: string;
  email: string;
  numberOfStudents: string;
  currentExamMethod: string;
  message: string;
  source: "website_contact" | "demo_request";
  createdAt?: Date;
  status?: "new" | "contacted" | "demo_scheduled" | "closed";
}

// ─── Analytics Metrics ────────────────────────────────────────────────────────

export interface AnalyticsMetric {
  id: string;
  label: string;
  value: string;
  suffix: string;
  description: string;
}

// ─── Why ProctAI (Comparison) ─────────────────────────────────────────────────

export interface ComparisonRow {
  traditional: string;
  proctai: string;
  icon: LucideIcon;
}

// ─── Bulk Import Steps ────────────────────────────────────────────────────────

export interface BulkImportStep {
  id: number;
  title: string;
  description: string;
  icon: LucideIcon;
}
