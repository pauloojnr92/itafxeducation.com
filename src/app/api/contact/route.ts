import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

const TO = "support@itafxeducation.com";

export async function POST(req: NextRequest) {
  try {
    const key = process.env.RESEND_API_KEY;
    if (!key) return NextResponse.json({ error: "Mail not configured" }, { status: 503 });
    const resend = new Resend(key);
    const body = await req.json();
    const { name, email, topic, message } = body as {
      name: string;
      email: string;
      topic: string;
      message: string;
    };

    if (!name || !email || !topic || !message) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    const { error } = await resend.emails.send({
      from: `ITAfx Education <noreply@itafxeducation.com>`,
      to: TO,
      replyTo: email,
      subject: `[Contact] ${topic} — ${name}`,
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        `Topic: ${topic}`,
        ``,
        message,
      ].join("\n"),
    });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
