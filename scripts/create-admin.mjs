import { existsSync } from "node:fs";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

if (existsSync(".env")) {
  process.loadEnvFile(".env");
}

const prisma = new PrismaClient();

async function main() {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;
  const name = process.env.ADMIN_NAME?.trim() || "Zicky Admin";

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new Error("Set ADMIN_EMAIL in .env to a valid email address.");
  }
  if (!password || password.length < 12) {
    throw new Error("Set ADMIN_PASSWORD in .env to a unique password with at least 12 characters.");
  }

  const passwordHash = await bcrypt.hash(password, 12);
  const user = await prisma.user.create({
    data: { name, email, passwordHash, role: "SUPER_ADMIN", active: true },
    select: { email: true, role: true },
  });
  console.log(`Created ${user.role} account for ${user.email}.`);
}

main()
  .catch((error) => {
    console.error("Could not create admin account:", error.message);
    process.exitCode = 1;
  })
  .finally(async () => prisma.$disconnect());
