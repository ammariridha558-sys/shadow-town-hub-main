import "dotenv/config";   // ⬅️ حمّل .env قبل أي شيء
import express from "express";
import path from "path";
import authRouter from "./routes/auth";
import appsRouter from "./routes/applications";
import dashRouter from "./routes/dashboard";
import stripeRouter from "./routes/stripe";
import submissionsRouter from "./routes/submissions";

const app = express();

// Stripe webhook raw body:
app.use("/api/stripe/webhook", express.raw({ type: "*/*" }));
app.use(express.json());
app.use(cors());

// APIs
app.use("/api/auth", authRouter);
app.use("/api/applications", appsRouter);
app.use("/api/dashboard", dashRouter);
app.use("/api/stripe", stripeRouter);
app.use("/api/submissions", submissionsRouter);

// Serve built client in production
const clientBuild = path.join(process.cwd(), "dist");
app.use(express.static(clientBuild));
app.get("*", (_, res) => {
  res.sendFile(path.join(clientBuild, "index.html"));
});

const PORT = process.env.PORT ? Number(process.env.PORT) : 4000;
app.listen(PORT, () => console.log(`API listening on :${PORT}`));
