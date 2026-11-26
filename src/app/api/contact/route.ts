import { NextResponse } from "next/server";

interface ContactPayload {
  name?: string;
  email?: string;
  inquiryType?: string;
  message?: string;
  website?: string; // honeypot
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as ContactPayload;

    // Honeypot check
    if (body.website && body.website.trim().length > 0) {
      return NextResponse.json({ ok: true, message: "Received." }, { status: 200 });
    }

    const name = (body.name || "").trim();
    const email = (body.email || "").trim();
    const inquiryType = (body.inquiryType || "General Opportunity").trim();
    const message = (body.message || "").trim();

    if (name.length < 2) {
      return NextResponse.json(
        { ok: false, error: "Please enter your name (at least 2 characters)." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (message.length < 10) {
      return NextResponse.json(
        { ok: false, error: "Please share a brief message (at least 10 characters)." },
        { status: 400 }
      );
    }

    // Optional webhook forward (e.g. Formspree / Resend / Slack webhook configured via env)
    const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
    if (webhookUrl) {
      await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          inquiryType,
          message,
          submittedAt: new Date().toISOString(),
        }),
      });
    }

    return NextResponse.json(
      {
        ok: true,
        referenceId: `KP-${Date.now().toString(36).toUpperCase()}`,
        message: "Thank you for reaching out. Your inquiry has been recorded.",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload. Please try again." },
      { status: 400 }
    );
  }
}
