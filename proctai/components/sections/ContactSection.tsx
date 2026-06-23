"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactFormSchema, type ContactFormValues } from "@/lib/validations";
import { submitContactForm } from "@/actions/contact";
import { EASE_OUT_EXPO } from "@/lib/animations";
import { CheckCircle2, AlertCircle, Loader2, Shield, Clock } from "lucide-react";

// ─── Form Field ───────────────────────────────────────────────────────────────

interface FieldProps {
  label: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
  id: string;
}

function Field({ label, error, required, children, id }: FieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={id}
        className="text-sm font-medium text-[#374151]"
      >
        {label}
        {required && <span className="text-[#EF4444] ml-0.5">*</span>}
      </label>
      {children}
      {error && (
        <p className="text-xs text-[#EF4444] flex items-center gap-1.5">
          <AlertCircle style={{ width: "12px", height: "12px" }} />
          {error}
        </p>
      )}
    </div>
  );
}

const inputClass =
  "w-full px-4 py-3 rounded-xl border text-sm text-[#0F172A] bg-white outline-none transition-all duration-200 placeholder:text-[#CBD5E1]";
const inputStyle = {
  border: "1.5px solid #E5E7EB",
};

// ─── Success State ────────────────────────────────────────────────────────────

function SuccessState() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
      className="flex flex-col items-center justify-center text-center py-16 gap-5"
    >
      <div className="w-16 h-16 rounded-full flex items-center justify-center"
        style={{ background: "#F0FDF4", border: "2px solid #BBF7D0" }}>
        <CheckCircle2 className="w-8 h-8 text-green-500" />
      </div>
      <div>
        <h3 className="text-xl font-bold text-[#0F172A]" style={{ fontFamily: "var(--font-playfair)" }}>
          Request Received!
        </h3>
        <p className="text-[#64748B] mt-2 text-sm leading-relaxed">
          Thank you for reaching out. Our team will contact you within 24 hours
          to schedule a personalized demo.
        </p>
      </div>
      <div className="flex items-center gap-2 text-xs text-[#94A3B8]">
        <Clock style={{ width: "12px", height: "12px" }} />
        Response within 24 hours
      </div>
    </motion.div>
  );
}

// ─── Contact Section ──────────────────────────────────────────────────────────

export function ContactSection() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const [formState, setFormState] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
  });

  const onSubmit = async (data: ContactFormValues) => {
    setFormState("loading");
    setErrorMessage("");

    try {
      const result = await submitContactForm(data);

      if (result.success) {
        setFormState("success");
        reset();
      } else {
        setFormState("error");
        setErrorMessage(
          result.message || "Something went wrong. Please try again."
        );
      }
    } catch {
      setFormState("error");
      setErrorMessage("Unable to submit. Please email us at hello@proctai.in");
    }
  };

  return (
    <section
      ref={ref}
      className="section-padding bg-[#FAFAF8]"
      id="contact"
      aria-label="Contact ProctAI"
    >
      <div className="container-wide">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left: Copy */}
          <div className="lg:pt-4">
            <motion.span
              className="section-label"
              initial={{ opacity: 0, y: 12 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
            >
              Book a Demo
            </motion.span>
            <motion.h2
              className="text-display-lg text-[#0F172A] mt-3"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1, ease: EASE_OUT_EXPO }}
            >
              Ready to Modernize Your Assessment Process?
            </motion.h2>
            <motion.p
              className="text-[#64748B] text-lg mt-5 leading-relaxed"
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2, ease: EASE_OUT_EXPO }}
            >
              Schedule a personalized demo and discover how ProctAI can
              transform your examination workflow — from creation to results.
            </motion.p>

            {/* Trust signals */}
            <motion.div
              className="mt-10 flex flex-col gap-4"
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3, ease: EASE_OUT_EXPO }}
            >
              {[
                { icon: Clock, label: "Response within 24 hours" },
                { icon: Shield, label: "No spam. Your data is safe." },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="flex items-center gap-3">
                    <div
                      className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ background: "rgba(37,99,235,0.08)" }}
                    >
                      <Icon
                        style={{ width: "15px", height: "15px", color: "#2563EB" }}
                        strokeWidth={1.75}
                      />
                    </div>
                    <span className="text-sm text-[#374151]">{item.label}</span>
                  </div>
                );
              })}
            </motion.div>

            {/* Contact info */}
            <motion.div
              className="mt-10 pt-8 border-t flex flex-col gap-2"
              style={{ borderColor: "#E5E7EB" }}
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <p className="text-xs font-semibold uppercase tracking-widest text-[#94A3B8]">
                Or reach us directly
              </p>
              <a
                href="mailto:hello@proctai.in"
                className="text-[#2563EB] font-semibold text-sm hover:underline"
              >
                hello@proctai.in
              </a>
            </motion.div>
          </div>

          {/* Right: Form */}
          <motion.div
            className="card-base p-8 lg:p-10"
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: EASE_OUT_EXPO }}
          >
            {formState === "success" ? (
              <SuccessState />
            ) : (
              <form
                onSubmit={handleSubmit(onSubmit)}
                noValidate
                aria-label="Demo request form"
              >
                <h3 className="text-lg font-bold text-[#0F172A] mb-6"
                  style={{ fontFamily: "var(--font-playfair)" }}>
                  Request a Demo
                </h3>

                <div className="flex flex-col gap-5">
                  {/* Row: Name */}
                  <Field
                    label="Full Name"
                    error={errors.fullName?.message}
                    required
                    id="fullName"
                  >
                    <input
                      id="fullName"
                      type="text"
                      placeholder="Dr. Ramesh Kumar"
                      className={inputClass}
                      style={inputStyle}
                      {...register("fullName")}
                      aria-invalid={!!errors.fullName}
                    />
                  </Field>

                  {/* Row: Institution */}
                  <Field
                    label="Institution Name"
                    error={errors.institutionName?.message}
                    required
                    id="institutionName"
                  >
                    <input
                      id="institutionName"
                      type="text"
                      placeholder="ABC College of Engineering"
                      className={inputClass}
                      style={inputStyle}
                      {...register("institutionName")}
                      aria-invalid={!!errors.institutionName}
                    />
                  </Field>

                  {/* Row: Designation */}
                  <Field
                    label="Designation"
                    error={errors.designation?.message}
                    required
                    id="designation"
                  >
                    <input
                      id="designation"
                      type="text"
                      placeholder="Director / Principal / HOD"
                      className={inputClass}
                      style={inputStyle}
                      {...register("designation")}
                      aria-invalid={!!errors.designation}
                    />
                  </Field>

                  {/* Row: Phone + Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <Field
                      label="Phone Number"
                      error={errors.phone?.message}
                      required
                      id="phone"
                    >
                      <input
                        id="phone"
                        type="tel"
                        placeholder="+91 98765 43210"
                        className={inputClass}
                        style={inputStyle}
                        {...register("phone")}
                        aria-invalid={!!errors.phone}
                      />
                    </Field>
                    <Field
                      label="Email Address"
                      error={errors.email?.message}
                      required
                      id="email"
                    >
                      <input
                        id="email"
                        type="email"
                        placeholder="you@institution.edu"
                        className={inputClass}
                        style={inputStyle}
                        {...register("email")}
                        aria-invalid={!!errors.email}
                      />
                    </Field>
                  </div>

                  {/* Row: Students + Exam Method */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <Field
                      label="Number of Students"
                      error={errors.numberOfStudents?.message}
                      required
                      id="numberOfStudents"
                    >
                      <select
                        id="numberOfStudents"
                        className={inputClass}
                        style={{ ...inputStyle, color: "#0F172A" }}
                        {...register("numberOfStudents")}
                        aria-invalid={!!errors.numberOfStudents}
                        defaultValue=""
                      >
                        <option value="" disabled>
                          Select range
                        </option>
                        <option value="1-100">1 – 100</option>
                        <option value="101-500">101 – 500</option>
                        <option value="501-1000">501 – 1,000</option>
                        <option value="1001-5000">1,001 – 5,000</option>
                        <option value="5000+">5,000+</option>
                      </select>
                    </Field>

                    <Field
                      label="Current Exam Method"
                      error={errors.currentExamMethod?.message}
                      required
                      id="currentExamMethod"
                    >
                      <select
                        id="currentExamMethod"
                        className={inputClass}
                        style={{ ...inputStyle, color: "#0F172A" }}
                        {...register("currentExamMethod")}
                        aria-invalid={!!errors.currentExamMethod}
                        defaultValue=""
                      >
                        <option value="" disabled>
                          Select method
                        </option>
                        <option value="offline">Offline / Paper Exams</option>
                        <option value="google-forms">Google Forms</option>
                        <option value="existing-lms">Existing LMS</option>
                        <option value="other">Other</option>
                      </select>
                    </Field>
                  </div>

                  {/* Message */}
                  <Field
                    label="Message"
                    error={errors.message?.message}
                    required
                    id="message"
                  >
                    <textarea
                      id="message"
                      rows={4}
                      placeholder="Tell us about your examination needs, number of exams per year, subjects, etc."
                      className={inputClass}
                      style={{ ...inputStyle, resize: "none" }}
                      {...register("message")}
                      aria-invalid={!!errors.message}
                    />
                  </Field>

                  {/* Error state */}
                  {formState === "error" && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex items-center gap-2 text-sm text-[#EF4444] px-4 py-3 rounded-xl"
                      style={{ background: "#FEF2F2", border: "1px solid #FECACA" }}
                    >
                      <AlertCircle style={{ width: "14px", height: "14px" }} />
                      {errorMessage}
                    </motion.div>
                  )}

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={formState === "loading"}
                    className="btn-primary w-full py-4 text-base"
                    id="contact-submit-btn"
                  >
                    {formState === "loading" ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" style={{ width: "16px", height: "16px" }} />
                        Submitting...
                      </>
                    ) : (
                      "Book Demo"
                    )}
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
