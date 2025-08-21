import { Router } from "express";
import Stripe from "stripe";
import { prisma } from "../lib/prisma";

const r = Router();

function getStripe() {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) {
    throw new Error("STRIPE_SECRET_KEY is missing in .env");
  }
  return new Stripe(key, { apiVersion: "2024-06-20" });
}

// إنشاء جلسة دفع
r.post("/checkout", async (req, res) => {
  try {
    const stripe = getStripe();
    const { quantity = 1 } = req.body ?? {};
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: [{ price: process.env.STRIPE_PRICE_ID!, quantity }],
      success_url: `${process.env.PUBLIC_FRONTEND_URL}/dashboard?paid=1`,
      // إن ما عندك صفحة /pricing خلِّ الإلغاء يروح للصفحة الرئيسية
      cancel_url: `${process.env.PUBLIC_FRONTEND_URL}/`,
    });
    return res.json({ url: session.url });
  } catch (e: any) {
    return res.status(500).json({ error: e.message || "stripe error" });
  }
});

// Webhook (تذكير: raw body مفعّل في server/index.ts لمسار /api/stripe/webhook)
r.post("/webhook", async (req, res) => {
  try {
    const stripe = getStripe();
    const sig = req.headers["stripe-signature"] as string;
    const raw = (req as any).body;
    const secret = process.env.STRIPE_WEBHOOK_SECRET!;
    const event = stripe.webhooks.constructEvent(raw, sig, secret);

    if (event.type === "checkout.session.completed") {
      const session = event.data.object as Stripe.Checkout.Session;
      await prisma.payment.create({
        data: {
          stripeSessionId: session.id,
          amount: session.amount_total ?? 0,
          currency: session.currency ?? "usd",
          status: session.payment_status ?? "paid",
        },
      });
    }

    return res.json({ received: true });
  } catch (e: any) {
    return res.status(400).send(`Webhook Error: ${e.message}`);
  }
});

export default r;
