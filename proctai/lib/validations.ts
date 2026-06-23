import { z } from "zod";

// ─── Contact Form Schema ──────────────────────────────────────────────────────

export const contactFormSchema = z.object({
  fullName: z
    .string()
    .min(2, "Full name must be at least 2 characters")
    .max(100, "Full name is too long"),
  institutionName: z
    .string()
    .min(2, "Institution name must be at least 2 characters")
    .max(200, "Institution name is too long"),
  designation: z
    .string()
    .min(2, "Designation must be at least 2 characters")
    .max(100, "Designation is too long"),
  phone: z
    .string()
    .min(10, "Please enter a valid phone number")
    .max(15, "Phone number is too long")
    .regex(/^[+\d\s\-()]+$/, "Please enter a valid phone number"),
  email: z
    .string()
    .email("Please enter a valid email address")
    .max(255, "Email is too long"),
  numberOfStudents: z
    .string()
    .min(1, "Please select the number of students"),
  currentExamMethod: z
    .string()
    .min(1, "Please select your current examination method"),
  message: z
    .string()
    .min(10, "Message must be at least 10 characters")
    .max(1000, "Message is too long"),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;

// ─── Demo Request Schema ──────────────────────────────────────────────────────

export const demoRequestSchema = z.object({
  fullName: z
    .string()
    .min(2, "Full name must be at least 2 characters"),
  institutionName: z
    .string()
    .min(2, "Institution name must be at least 2 characters"),
  email: z
    .string()
    .email("Please enter a valid email address"),
  phone: z
    .string()
    .min(10, "Please enter a valid phone number"),
  preferredDate: z
    .string()
    .optional(),
});

export type DemoRequestValues = z.infer<typeof demoRequestSchema>;
