import {
  FileText,
  Eye,
  CheckSquare,
  BarChart3,
  Shield,
  Smartphone,
  Users,
  MousePointerClick,
  Upload,
  Code2,
  Bot,
  LayoutDashboard,
  Clock,
  Lock,
  TrendingUp,
  XCircle,
  Check,
  Camera,
  AlertTriangle,
} from "lucide-react";

import type {
  NavItem,
  ShowcaseCard,
  PlatformCard,
  AssessmentType,
  ProctoringState,
  PipelineNode,
  Feature,
  FAQItem,
  AnalyticsMetric,
  ComparisonRow,
  BulkImportStep,
} from "@/types";

// ─── Navigation ───────────────────────────────────────────────────────────────

export const NAV_ITEMS: NavItem[] = [
  { label: "Features", href: "#features" },
  { label: "How It Works", href: "#proctoring" },
  { label: "Analytics", href: "#analytics" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

// ─── Hero Section ─────────────────────────────────────────────────────────────

export const HERO_SHOWCASE_CARDS: ShowcaseCard[] = [
  {
    id: 1,
    title: "AI Proctoring",
    description: "Real-time face detection & violation monitoring",
    badge: "LIVE",
    color: "#1E3A8A",
    accentColor: "#3B82F6",
  },
  {
    id: 2,
    title: "Exam Management",
    description: "Create, schedule & manage assessments at scale",
    badge: "ACTIVE",
    color: "#0F172A",
    accentColor: "#2563EB",
  },
  {
    id: 3,
    title: "Analytics Dashboard",
    description: "Deep performance insights & violation reports",
    badge: "INSIGHTS",
    color: "#1E293B",
    accentColor: "#22C55E",
  },
];

export const HERO_FEATURES = [
  "AI Proctoring",
  "Automated Evaluation",
  "Coding Assessments",
  "Performance Analytics",
];

// ─── Platform Overview ────────────────────────────────────────────────────────

export const PLATFORM_CARDS: PlatformCard[] = [
  {
    id: "create",
    icon: FileText,
    title: "Create",
    description:
      "Build MCQ, subjective, and coding assessments. Import questions in bulk from Excel and CSV files in seconds.",
    number: "01",
  },
  {
    id: "monitor",
    icon: Eye,
    title: "Monitor",
    description:
      "AI-powered real-time surveillance detects faces, phones, tab switches, and suspicious behavior automatically.",
    number: "02",
  },
  {
    id: "evaluate",
    icon: CheckSquare,
    title: "Evaluate",
    description:
      "Automated MCQ scoring and AI-powered subjective answer evaluation with detailed feedback generation.",
    number: "03",
  },
  {
    id: "analyze",
    icon: BarChart3,
    title: "Analyze",
    description:
      "Comprehensive performance analytics, leaderboards, violation reports, and actionable academic insights.",
    number: "04",
  },
];

// ─── AI Proctoring States ─────────────────────────────────────────────────────

export const PROCTORING_STATES: ProctoringState[] = [
  {
    id: 1,
    label: "No Face Detected",
    sublabel: "Student has left the camera frame",
    severity: "warning",
    color: "#F59E0B",
    bgColor: "rgba(245, 158, 11, 0.1)",
    borderColor: "rgba(245, 158, 11, 0.4)",
    violationCount: 1,
    showBoundingBox: false,
    boundingBoxCount: 0,
    showPhone: false,
    showTerminated: false,
  },
  {
    id: 2,
    label: "Multiple Faces Detected",
    sublabel: "2 faces visible in the frame",
    severity: "critical",
    color: "#EF4444",
    bgColor: "rgba(239, 68, 68, 0.1)",
    borderColor: "rgba(239, 68, 68, 0.4)",
    violationCount: 2,
    showBoundingBox: true,
    boundingBoxCount: 2,
    showPhone: false,
    showTerminated: false,
  },
  {
    id: 3,
    label: "Mobile Phone Detected",
    sublabel: "Foreign device detected in frame",
    severity: "critical",
    color: "#EF4444",
    bgColor: "rgba(239, 68, 68, 0.1)",
    borderColor: "rgba(239, 68, 68, 0.4)",
    violationCount: 3,
    showBoundingBox: true,
    boundingBoxCount: 1,
    showPhone: true,
    showTerminated: false,
  },
  {
    id: 4,
    label: "Looking Away Detected",
    sublabel: "Student's gaze deviated from screen",
    severity: "warning",
    color: "#F59E0B",
    bgColor: "rgba(245, 158, 11, 0.1)",
    borderColor: "rgba(245, 158, 11, 0.4)",
    violationCount: 4,
    showBoundingBox: true,
    boundingBoxCount: 1,
    showPhone: false,
    showTerminated: false,
  },
  {
    id: 5,
    label: "Violation Recorded",
    sublabel: "Evidence logged to admin dashboard",
    severity: "critical",
    color: "#EF4444",
    bgColor: "rgba(239, 68, 68, 0.12)",
    borderColor: "rgba(239, 68, 68, 0.5)",
    violationCount: 5,
    showBoundingBox: true,
    boundingBoxCount: 1,
    showPhone: false,
    showTerminated: false,
  },
  {
    id: 6,
    label: "Screenshot Captured",
    sublabel: "Timestamped evidence saved automatically",
    severity: "critical",
    color: "#EF4444",
    bgColor: "rgba(239, 68, 68, 0.12)",
    borderColor: "rgba(239, 68, 68, 0.5)",
    violationCount: 5,
    showBoundingBox: true,
    boundingBoxCount: 1,
    showPhone: false,
    showTerminated: false,
  },
  {
    id: 7,
    label: "Exam Terminated",
    sublabel: "Maximum violations reached. Exam ended.",
    severity: "critical",
    color: "#7F1D1D",
    bgColor: "rgba(127, 29, 29, 0.2)",
    borderColor: "rgba(239, 68, 68, 0.6)",
    violationCount: 5,
    showBoundingBox: false,
    boundingBoxCount: 0,
    showPhone: false,
    showTerminated: true,
  },
];

// ─── Assessment Types ─────────────────────────────────────────────────────────

export const ASSESSMENT_TYPES: AssessmentType[] = [
  {
    id: "mcq",
    title: "MCQ Assessments",
    description:
      "Create multi-choice tests with single and multiple-select options, negative marking, time limits, and instant automated scoring.",
    features: [
      "Auto-graded scoring",
      "Negative marking support",
      "Question randomization",
      "Section-wise time limits",
      "Bulk import from Excel",
      "Detailed answer review",
    ],
    tag: "Most Popular",
  },
  {
    id: "subjective",
    title: "Subjective Assessments",
    description:
      "Long-form written answer evaluations powered by AI. Students type answers, AI evaluates against model answers with contextual scoring.",
    features: [
      "AI-powered evaluation",
      "Model answer comparison",
      "Keyword scoring",
      "Manual override option",
      "Detailed feedback generation",
      "Rubric-based scoring",
    ],
    tag: "AI-Powered",
  },
  {
    id: "coding",
    title: "Coding Assessments",
    description:
      "Full-featured coding environment supporting 10+ languages. Auto-compile, test cases, and performance-based scoring.",
    features: [
      "10+ programming languages",
      "Custom test cases",
      "Live code execution",
      "Time & memory limits",
      "Auto-scoring by test pass rate",
      "Anti-plagiarism detection",
    ],
    tag: "Developer Ready",
  },
];

// ─── AI Evaluation Pipeline ───────────────────────────────────────────────────

export const PIPELINE_NODES: PipelineNode[] = [
  {
    id: "answer",
    title: "Student Answer",
    description: "Written or selected response submitted",
    icon: FileText,
    color: "#3B82F6",
  },
  {
    id: "engine",
    title: "AI Evaluation Engine",
    description: "Semantic analysis against model answers",
    icon: Bot,
    color: "#8B5CF6",
  },
  {
    id: "score",
    title: "Score Generated",
    description: "Weighted score calculated automatically",
    icon: CheckSquare,
    color: "#2563EB",
  },
  {
    id: "feedback",
    title: "Feedback Written",
    description: "Contextual AI feedback for the student",
    icon: FileText,
    color: "#0EA5E9",
  },
  {
    id: "result",
    title: "Result Published",
    description: "Student and admin notified instantly",
    icon: BarChart3,
    color: "#22C55E",
  },
];

// ─── Analytics Metrics ────────────────────────────────────────────────────────

export const ANALYTICS_METRICS: AnalyticsMetric[] = [
  {
    id: "exams",
    label: "Exams Conducted",
    value: "12400",
    suffix: "+",
    description: "Across all institutions",
  },
  {
    id: "students",
    label: "Students Assessed",
    value: "340000",
    suffix: "+",
    description: "Monitored & evaluated",
  },
  {
    id: "violations",
    label: "Violations Detected",
    value: "98",
    suffix: "%",
    description: "Detection accuracy",
  },
  {
    id: "time",
    label: "Evaluation Time",
    value: "90",
    suffix: "%",
    description: "Faster than manual",
  },
];

// ─── Feature Exploration ──────────────────────────────────────────────────────

export const FEATURES: Feature[] = [
  {
    id: "ai-proctoring",
    title: "AI Proctoring",
    description:
      "Real-time computer vision monitors every exam session, detecting suspicious behavior automatically without human intervention.",
    benefits: [
      "99.2% detection accuracy",
      "Zero manual monitoring overhead",
      "Real-time violation alerts",
    ],
    barValue: 99,
    icon: Shield,
  },
  {
    id: "phone-detection",
    title: "Mobile Phone Detection",
    description:
      "Advanced object detection identifies smartphones and other electronic devices in the camera frame instantly.",
    benefits: [
      "Detects 20+ device types",
      "Works in low lighting",
      "Instant admin notification",
    ],
    barValue: 95,
    icon: Smartphone,
  },
  {
    id: "face-detection",
    title: "Multiple Face Detection",
    description:
      "Flags when more than one person is visible in the exam frame, preventing proxy examination attempts.",
    benefits: [
      "Simultaneous multi-face analysis",
      "Screenshot evidence capture",
      "Configurable tolerance threshold",
    ],
    barValue: 97,
    icon: Users,
  },
  {
    id: "gaze-detection",
    title: "Looking Away Detection",
    description:
      "Tracks eye and head movement to detect when students look away from the screen for suspicious durations.",
    benefits: [
      "Head pose estimation",
      "Configurable threshold",
      "Timestamped violation log",
    ],
    barValue: 92,
    icon: Eye,
  },
  {
    id: "tab-switch",
    title: "Tab Switch Detection",
    description:
      "Browser-level monitoring prevents students from switching to other tabs, windows, or applications during exams.",
    benefits: [
      "Browser focus tracking",
      "Copy-paste prevention",
      "Full-screen enforcement",
    ],
    barValue: 100,
    icon: MousePointerClick,
  },
  {
    id: "bulk-import",
    title: "Bulk Question Import",
    description:
      "Transform existing Excel or CSV question banks into live online assessments in under a minute.",
    benefits: [
      "Excel & CSV support",
      "10,000+ questions per import",
      "Auto-format detection",
    ],
    barValue: 88,
    icon: Upload,
  },
  {
    id: "coding",
    title: "Coding Assessments",
    description:
      "Full IDE environment in the browser with support for 10+ languages, custom test cases, and auto-scoring.",
    benefits: [
      "10+ language support",
      "Live code execution",
      "Test case validation",
    ],
    barValue: 85,
    icon: Code2,
  },
  {
    id: "analytics",
    title: "Analytics Dashboard",
    description:
      "Transform raw examination data into actionable academic insights with interactive charts and leaderboards.",
    benefits: [
      "Real-time performance tracking",
      "Violation heatmaps",
      "Export to PDF/CSV",
    ],
    barValue: 90,
    icon: LayoutDashboard,
  },
];

// ─── FAQ ──────────────────────────────────────────────────────────────────────

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: "how-proctoring",
    question: "How does AI proctoring work?",
    answer:
      "ProctAI uses computer vision models running in the browser to analyze the student's webcam feed in real time. It detects faces, objects (like phones), gaze direction, and environmental anomalies. Every violation is logged with a timestamp and screenshot evidence, and administrators receive instant notifications.",
  },
  {
    id: "remote-exams",
    question: "Can students take exams remotely?",
    answer:
      "Yes. ProctAI is designed for fully remote examinations. Students access exams through a secure browser link. The AI proctoring activates automatically once the exam begins, and no physical invigilation is required. All that students need is a webcam, microphone, and stable internet connection.",
  },
  {
    id: "coding-assessments",
    question: "Does ProctAI support coding assessments?",
    answer:
      "Yes. ProctAI includes a full in-browser coding environment supporting 10+ programming languages including Python, JavaScript, Java, C++, and more. Administrators define test cases and scoring criteria. Code is compiled and executed on our secure servers, and results are returned in real time.",
  },
  {
    id: "excel-import",
    question: "Can we import questions from Excel?",
    answer:
      "Yes. ProctAI supports bulk question import from Excel (.xlsx) and CSV files. Simply format your question bank using our template and upload it. Questions, options, correct answers, marks, and negative marking values are all imported automatically. A single upload can process 10,000+ questions.",
  },
  {
    id: "cheating-detected",
    question: "What happens when cheating is detected?",
    answer:
      "When a violation is detected, ProctAI immediately logs the event with a timestamp, captures a screenshot of the violation, increments the violation counter, and sends an alert to the administrator. If violations exceed the configured threshold, the exam can be automatically terminated and the student locked out.",
  },
  {
    id: "subjective-evaluation",
    question: "How are subjective answers evaluated?",
    answer:
      "Subjective answers are evaluated by ProctAI's AI evaluation engine, which compares student responses against model answers using semantic similarity, keyword matching, and contextual understanding. Each answer receives a score and detailed AI-generated feedback. Administrators can review, override, or adjust scores manually before publishing results.",
  },
];

// ─── Why ProctAI (Comparison) ─────────────────────────────────────────────────

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    traditional: "Manual Evaluation",
    proctai: "Automated AI Evaluation",
    icon: Bot,
  },
  {
    traditional: "Physical Invigilation",
    proctai: "AI-Powered Monitoring",
    icon: Shield,
  },
  {
    traditional: "Spreadsheet Results",
    proctai: "Live Analytics Dashboard",
    icon: BarChart3,
  },
  {
    traditional: "Manual Question Entry",
    proctai: "Bulk Import in Seconds",
    icon: Upload,
  },
  {
    traditional: "Limited Insights",
    proctai: "Real-Time Performance Reporting",
    icon: TrendingUp,
  },
  {
    traditional: "Days to Evaluate",
    proctai: "Results in Minutes",
    icon: Clock,
  },
  {
    traditional: "No Cheating Evidence",
    proctai: "Timestamped Screenshot Proof",
    icon: Camera,
  },
  {
    traditional: "No Security",
    proctai: "End-to-End Encrypted Exams",
    icon: Lock,
  },
];

// ─── Bulk Import Steps ────────────────────────────────────────────────────────

export const BULK_IMPORT_STEPS: BulkImportStep[] = [
  {
    id: 1,
    title: "Upload Excel File",
    description: "Drag & drop your existing question bank",
    icon: Upload,
  },
  {
    id: 2,
    title: "Rows Extracted",
    description: "Questions, options & answers parsed automatically",
    icon: FileText,
  },
  {
    id: 3,
    title: "Questions Generated",
    description: "Formatted and validated in real time",
    icon: CheckSquare,
  },
  {
    id: 4,
    title: "Exam Created",
    description: "Ready to configure with settings & timer",
    icon: LayoutDashboard,
  },
  {
    id: 5,
    title: "Ready to Publish",
    description: "Share link with students instantly",
    icon: Check,
  },
];
