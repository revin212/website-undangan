import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { z } from "zod";

import { loadInvitationConfig } from "@/lib/config";

const guestbookPayloadSchema = z.object({
  name: z.string().min(2),
  message: z.string().min(2).max(1000),
  phone: z.string().optional(),
});

function env(name: string) {
  const v = process.env[name];
  if (!v) throw new Error(`Missing env: ${name}`);
  return v;
}

function createTransport() {
  return nodemailer.createTransport({
    host: env("SMTP_HOST"),
    port: Number(env("SMTP_PORT")),
    secure: env("SMTP_SECURE") === "true",
    auth: {
      user: env("SMTP_USER"),
      pass: env("SMTP_PASS"),
    },
  });
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as unknown;
    const payload = guestbookPayloadSchema.parse(body);
    const invitation = await loadInvitationConfig();

    const transporter = createTransport();
    const now = new Date();

    const subject = `${invitation.email.subjectPrefix} Ucapan - ${payload.name}`;
    const text = [
      "Ucapan & doa baru masuk",
      "",
      `Nama: ${payload.name}`,
      payload.phone ? `No. HP: ${payload.phone}` : undefined,
      "",
      "Ucapan:",
      payload.message,
      "",
      `Timestamp: ${now.toISOString()}`,
    ]
      .filter(Boolean)
      .join("\n");

    await transporter.sendMail({
      from: env("SMTP_FROM"),
      to: invitation.email.to,
      subject,
      text,
    });

    return NextResponse.json({ ok: true });
  } catch (e) {
    const message = e instanceof Error ? e.message : "Unknown error";
    return NextResponse.json({ ok: false, error: message }, { status: 400 });
  }
}

