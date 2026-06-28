import { z } from 'zod';

/**
 * Base field validators for reuse across schemas
 */
const nameSchema = z.string().min(1, 'Name is required').max(100, 'Name must be less than 100 characters').trim();
const emailSchema = z.string().email('Invalid email address').toLowerCase().trim();
const phoneSchema = z.string()
  .min(10, 'Phone number must be at least 10 characters')
  .max(20, 'Phone number must be less than 20 characters')
  .regex(/^[\d\s+\-()]+$/, 'Phone number can only contain digits, spaces, +, -, and parentheses')
  .trim();
const institutionSchema = z.string().min(1, 'Institution is required').max(200, 'Institution must be less than 200 characters').trim();

/**
 * Frontend contact form schema (with UI field names)
 */
export const contactFormSchema = z.object({
  fullName: nameSchema,
  institutionName: institutionSchema,
  designation: z.string().min(1, 'Designation is required').max(100, 'Designation must be less than 100 characters').trim(),
  email: emailSchema,
  phone: phoneSchema,
  numberOfStudents: z.union([
    z.string().optional(), // Allow string ranges like "101-500"
    z.number().int().positive().optional(),
  ]).optional(),
  currentExamMethod: z.string().optional(),
  message: z.string().min(1, 'Message is required').max(2000, 'Message must be less than 2000 characters').trim(),
  _honeypot: z.string().optional(),
});

/**
 * Backend contact form schema (API field names)
 */
export const ContactFormSchema = z.object({
  name: nameSchema,
  institution: institutionSchema,
  designation: z.string().min(1, 'Designation is required').max(100, 'Designation must be less than 100 characters').trim(),
  email: emailSchema,
  phone: phoneSchema,
  studentCount: z.union([
    z.string(), // Allow string ranges like "101-500"
    z.number().int().positive(),
  ]).optional(),
  message: z.string().min(1, 'Message is required').max(2000, 'Message must be less than 2000 characters').trim(),
  _honeypot: z.string().optional(),
});

/**
 * Demo request validation schema
 * Validates all fields for demo request submissions
 */
export const DemoRequestSchema = z.object({
  name: nameSchema,
  institution: institutionSchema,
  email: emailSchema,
  phone: phoneSchema,
  preferredDate: z.string()
    .datetime('Invalid date format')
    .refine(
      (date) => new Date(date) > new Date(),
      { message: 'Preferred date must be in the future' }
    ),
  _honeypot: z.string().optional(),
});

/**
 * TypeScript types inferred from Zod schemas
 */
export type ContactFormData = z.infer<typeof ContactFormSchema>;
export type DemoRequestData = z.infer<typeof DemoRequestSchema>;

/**
 * Aliases for backward compatibility
 */
export type ContactFormValues = z.infer<typeof contactFormSchema>;
