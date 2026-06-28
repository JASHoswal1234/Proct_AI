"use server";

import type { ContactFormValues } from "@/lib/validations";
import type { ApiResponse, ContactSubmissionResponse } from "@/types";

// ─── Contact Form Server Action ────────────────────────────────────────────────
// Calls the /api/contact route — provider-agnostic architecture
export async function submitContactForm(
  data: ContactFormValues
): Promise<ApiResponse<ContactSubmissionResponse>> {
  try {
    // Get base URL from headers in server action
    const baseUrl = process.env.VERCEL_URL 
      ? `https://${process.env.VERCEL_URL}`
      : process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

    const response = await fetch(`${baseUrl}/api/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    const result = await response.json();
    return result;
  } catch (error) {
    console.error("[Server Action] submitContactForm error:", error);
    return {
      success: false,
      message: "Unable to submit form. Please try again.",
      error: "SERVER_ACTION_FAILED",
    };
  }
}
