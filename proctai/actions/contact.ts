"use server";

import type { ContactFormValues } from "@/lib/validations";
import type { ApiResponse, ContactSubmissionResponse } from "@/types";
import { POST as contactHandler } from "@/app/api/contact/route";
import { NextRequest } from "next/server";

// ─── Contact Form Server Action ────────────────────────────────────────────────
// Directly calls the contact route handler
export async function submitContactForm(
  data: ContactFormValues
): Promise<ApiResponse<ContactSubmissionResponse>> {
  try {
    // Create a mock NextRequest object for the route handler
    const request = new NextRequest("https://proctai.in/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    const response = await contactHandler(request);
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
