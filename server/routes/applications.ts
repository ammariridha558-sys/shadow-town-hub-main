import { Router } from "express";
import { prisma } from "../lib/prisma";
import { requireAuth } from "../middleware/auth";
import fetch from "node-fetch";
import nodemailer from "nodemailer";

const r = Router();

async function sendToDiscord(payload: any) {
  const url = process.env.DISCORD_APPLICATIONS_WEBHOOK;
  if (!url) return;
  await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      embeds: [{
        title: "تقديم جديد",
        description: payload.message,
        fields: [
          { name: "الاسم", value: payload.fullName ?? "N/A", inline: true },
          { name: "ديسكورد", value: payload.discordTag ?? "N/A", inline: true },
          { name: "الإيميل", value: payload.email ?? "N/A", inline: true },
          { name: "القسم", value: payload.department ?? "N/A", inline: true },
        ],
        timestamp: new Date().toISOString(),
      }],
    }),
  });
}

async function sendEmail(payload: any) {
  if (!process.env.SMTP_HOST) return;
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: false,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
  });

  await transporter.sendMail({
    from: `"Applications" <${process.env.SMTP_USER}>`,
    to: process.env.APPLICATIONS_TO_EMAIL!,
    subject: `تقديم جديد: ${payload.fullName ?? "Unknown"}`,
    text: JSON.stringify(payload, null, 2),
  });
}

r.post("/", requireAuth, async (req, res) => {
  const body = req.body;
  const userId = (req as any).user?.id as string | undefined;

  const record = await prisma.submission.create({
    data: { type: "job-application", payload: body, createdBy: userId }
  });

  await Promise.all([sendToDiscord(body), sendEmail(body)]);
  res.json({ ok: true, id: record.id });
});

export default r;
