import { Router } from "express";
import { prisma } from "../lib/prisma";
import { requireAuth, requireRole } from "../middleware/auth";

const r = Router();

r.get("/", requireAuth, requireRole("OWNER","ADMIN","MILITARY"), async (_, res) => {
  const [submissions, payments, revenueAgg] = await Promise.all([
    prisma.submission.count(),
    prisma.payment.count(),
    prisma.payment.aggregate({ _sum: { amount: true } }),
  ]);

  const now = new Date();
  const days = [...Array(7)].map((_, i) => {
    const d = new Date(now);
    d.setDate(now.getDate() - (6 - i));
    return d;
  });

  const timeseries = await Promise.all(days.map(async (d) => {
    const next = new Date(d); next.setDate(d.getDate() + 1);
    const [s, p] = await Promise.all([
      prisma.submission.count({ where: { createdAt: { gte: d, lt: next } } }),
      prisma.payment.count({ where: { createdAt: { gte: d, lt: next } } }),
    ]);
    return { day: d.toISOString().slice(0,10), submissions: s, payments: p };
  }));

  res.json({
    counts: { submissions, payments },
    revenue: revenueAgg._sum.amount ?? 0,
    timeseries,
  });
});

export default r;
