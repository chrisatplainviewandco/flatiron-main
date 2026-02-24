import { NextResponse } from "next/server";
import { Resend } from "resend";

// Set RESEND_API_KEY in .env.local (get a key at resend.com).
// Optional: CONTACT_FROM_EMAIL for a custom "from" address (e.g. noreply@yourdomain.com).
const TO_EMAIL = "bb@flatironrealtycapital.com";
const FROM_EMAIL = process.env.CONTACT_FROM_EMAIL ?? "Flatiron Website <onboarding@resend.dev>";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone, message } = body;

    if (!name || typeof name !== "string" || !name.trim()) {
      return NextResponse.json(
        { error: "Name is required" },
        { status: 400 }
      );
    }
    if (!email || typeof email !== "string" || !email.trim()) {
      return NextResponse.json(
        { error: "Email is required" },
        { status: 400 }
      );
    }

    if (!process.env.RESEND_API_KEY) {
      console.error("RESEND_API_KEY is not set");
      return NextResponse.json(
        { error: "Email is not configured" },
        { status: 500 }
      );
    }

    const resend = new Resend(process.env.RESEND_API_KEY);
    const { data, error } = await resend.emails.send({
      from: FROM_EMAIL,
      to: [TO_EMAIL],
      subject: `Contact form: ${name.trim()}`,
      replyTo: email.trim(),
      text: [
        `Name: ${name.trim()}`,
        `Email: ${email.trim()}`,
        phone && phone.trim() ? `Phone: ${phone.trim()}` : null,
        message && message.trim() ? `\nMessage:\n${message.trim()}` : null,
      ]
        .filter(Boolean)
        .join("\n"),
    });

    if (error) {
      console.error("Resend error:", error);
      const message =
        typeof error === "object" && error !== null && "message" in error
          ? String((error as { message?: string }).message)
          : "Failed to send email";
      return NextResponse.json(
        { error: process.env.NODE_ENV === "development" ? message : "Failed to send email" },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (e) {
    console.error("Contact API error:", e);
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}
