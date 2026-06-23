import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { contactFormSchema } from "@/lib/validations";
import type { Lead } from "@/types";

const resend = new Resend(process.env.RESEND_API_KEY);

// ─── Lead Repository (future DB integration point) ────────────────────────────
// When Prisma is added, replace this with prisma.lead.create()
async function saveLead(lead: Lead): Promise<string> {
  // TODO: Replace with Prisma insert
  // await prisma.lead.create({ data: lead });
  const leadId = `lead_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
  console.log("[Lead Repository] Saving lead:", { leadId, email: lead.email });
  return leadId;
}

// ─── Email Template ───────────────────────────────────────────────────────────
function buildEmailHtml(data: Lead): string {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>New Demo Request — ProctAI</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; background: #f8fafc; margin: 0; padding: 40px 20px; }
    .container { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 12px; overflow: hidden; border: 1px solid #e2e8f0; }
    .header { background: #1E3A8A; padding: 32px 40px; }
    .header h1 { color: #ffffff; margin: 0; font-size: 22px; font-weight: 600; }
    .header p { color: #93c5fd; margin: 8px 0 0; font-size: 14px; }
    .body { padding: 32px 40px; }
    .field { margin-bottom: 20px; }
    .label { font-size: 11px; font-weight: 600; color: #64748b; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 4px; }
    .value { font-size: 15px; color: #0f172a; font-weight: 500; }
    .divider { border: none; border-top: 1px solid #e2e8f0; margin: 24px 0; }
    .footer { padding: 20px 40px; background: #f8fafc; font-size: 12px; color: #94a3b8; text-align: center; }
    .badge { display: inline-block; background: #dbeafe; color: #1d4ed8; padding: 4px 10px; border-radius: 20px; font-size: 12px; font-weight: 600; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>New Demo Request</h1>
      <p>A potential client has submitted a request from proctai.in</p>
    </div>
    <div class="body">
      <div class="field">
        <div class="label">Full Name</div>
        <div class="value">${data.fullName}</div>
      </div>
      <div class="field">
        <div class="label">Institution</div>
        <div class="value">${data.institutionName}</div>
      </div>
      <div class="field">
        <div class="label">Designation</div>
        <div class="value">${data.designation}</div>
      </div>
      <hr class="divider" />
      <div class="field">
        <div class="label">Email</div>
        <div class="value">${data.email}</div>
      </div>
      <div class="field">
        <div class="label">Phone</div>
        <div class="value">${data.phone}</div>
      </div>
      <hr class="divider" />
      <div class="field">
        <div class="label">Number of Students</div>
        <div class="value">${data.numberOfStudents}</div>
      </div>
      <div class="field">
        <div class="label">Current Examination Method</div>
        <div class="value"><span class="badge">${data.currentExamMethod}</span></div>
      </div>
      <hr class="divider" />
      <div class="field">
        <div class="label">Message</div>
        <div class="value">${data.message || "No message provided"}</div>
      </div>
    </div>
    <div class="footer">
      This email was sent automatically from proctai.in • ${new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })} IST
    </div>
  </div>
</body>
</html>
  `.trim();
}

// ─── POST /api/contact ────────────────────────────────────────────────────────
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate with Zod
    const parsed = contactFormSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          message: "Validation failed",
          error: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const data = parsed.data;

    // Build lead object
    const lead: Lead = {
      fullName: data.fullName,
      institutionName: data.institutionName,
      designation: data.designation,
      phone: data.phone,
      email: data.email,
      numberOfStudents: data.numberOfStudents,
      currentExamMethod: data.currentExamMethod,
      message: data.message,
      source: "website_contact",
      createdAt: new Date(),
      status: "new",
    };

    // Save lead (future DB)
    const leadId = await saveLead(lead);

    // Send email via Resend
    const toEmail = process.env.PROCTAI_EMAIL ?? "hello@proctai.in";
    const fromEmail = process.env.RESEND_FROM_EMAIL ?? "leads@proctai.in";

    const { error: resendError } = await resend.emails.send({
      from: `ProctAI Leads <${fromEmail}>`,
      to: [toEmail],
      replyTo: data.email,
      subject: `New Demo Request from ${data.institutionName} — ProctAI`,
      html: buildEmailHtml(lead),
    });

    if (resendError) {
      console.error("[Resend Error]", resendError);
      // Do not expose email failure to client — lead is still captured
    }

    return NextResponse.json(
      {
        success: true,
        message: "Your request has been received. We'll contact you within 24 hours.",
        data: { leadId },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("[Contact API Error]", error);
    return NextResponse.json(
      {
        success: false,
        message: "Something went wrong. Please try again or email us directly.",
        error: "INTERNAL_SERVER_ERROR",
      },
      { status: 500 }
    );
  }
}
