import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, service, budget, message } = body ?? {};
    if (!name || !email || !message) {
      return NextResponse.json({ error: "Please complete your name, email and project message." }, { status: 400 });
    }
    const apiKey = process.env.RESEND_API_KEY;
    const to = process.env.CONTACT_TO;
    const from = process.env.CONTACT_FROM || "PixelCraft Website <onboarding@resend.dev>";
    if (!apiKey || !to) {
      return NextResponse.json({ error: "The contact form is ready, but email delivery is not configured yet. Please use the email or WhatsApp links instead." }, { status: 503 });
    }
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from, to: [to], reply_to: email,
        subject: `New PixelCraft enquiry from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\nService: ${service || "Not specified"}\nBudget: ${budget || "Not specified"}\n\nMessage:\n${message}`
      })
    });
    if (!response.ok) return NextResponse.json({ error: "We couldn't deliver your message. Please try email or WhatsApp instead." }, { status: 502 });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Invalid request. Please try again." }, { status: 400 });
  }
}
