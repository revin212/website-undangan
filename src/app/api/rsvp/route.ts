import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { z } from "zod";

import { loadInvitationConfig } from "@/lib/config";

const rsvpPayloadSchema = z.object({
  name: z.string().min(2),
  attendance: z.enum(["yes", "no"]),
  guestCount: z.number().int().min(1).max(10).optional(),
  phone: z.string().optional(),
  message: z.string().optional(),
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
    const payload = rsvpPayloadSchema.parse(body);
    const invitation = await loadInvitationConfig();

    const transporter = createTransport();
    const now = new Date();

    const subject = `${invitation.email.subjectPrefix} RSVP - ${payload.name}`;
    const text = [
      "RSVP baru masuk",
      "",
      `Nama: ${payload.name}`,
      `Kehadiran: ${payload.attendance === "yes" ? "Hadir" : "Tidak hadir"}`,
      payload.guestCount ? `Jumlah tamu: ${payload.guestCount}` : undefined,
      payload.phone ? `No. HP: ${payload.phone}` : undefined,
      payload.message ? `Pesan: ${payload.message}` : undefined,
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

