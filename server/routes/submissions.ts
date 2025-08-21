import { Router } from "express";
import { prisma } from "../lib/prisma";
import { requireAuth, requireRole } from "../middleware/auth";

const r = Router();

r.get("/", requireAuth, requireRole("OWNER","ADMIN","MILITARY"), async (req, res) => {
  const list = await prisma.submission.findMany({ orderBy: { createdAt: "desc" }, take: 100 });
  res.json(list);
});

export default r;
