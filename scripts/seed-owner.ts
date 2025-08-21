import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";

const prisma = new PrismaClient();

async function main() {
  const email = "admin";
  const password = "admin";
  const hash = await bcrypt.hash(password, 10);

  await prisma.user.upsert({
    where: { email },
    update: { role: "OWNER" },
    create: { email, name: "Site Owner", role: "OWNER", password: hash },
  });

  console.log("Owner seeded:", email, "password:", password);
}

main().finally(() => prisma.$disconnect());
