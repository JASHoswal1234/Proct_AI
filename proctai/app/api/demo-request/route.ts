import { NextRequest, NextResponse } from "next/server";

// ─── POST /api/demo-request ───────────────────────────────────────────────────
// Lightweight demo booking endpoint — delegates to main contact route logic
// Future: integrate with Calendly/Cal.com API for automatic scheduling
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Forward to contact endpoint for unified lead handling
    const contactUrl = new URL("/api/contact", request.url);
    const response = await fetch(contactUrl.toString(), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...body,
        message: body.message || "Demo request submitted from quick form.",
        source: "demo_request",
      }),
    });

    const result = await response.json();

    // Future: generate calendar booking link
    // const booking = await calendly.createBooking({ email: body.email, ... });

    return NextResponse.json(
      {
        ...result,
        data: {
          ...result.data,
          bookingId: `demo_${Date.now()}`,
          // calendarLink: booking.url, // Future
        },
      },
      { status: response.status }
    );
  } catch (error) {
    console.error("[Demo Request API Error]", error);
    return NextResponse.json(
      { success: false, message: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
