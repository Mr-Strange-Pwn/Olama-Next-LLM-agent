import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client";
import { hash } from "bcryptjs";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL! });
const prisma = new PrismaClient({ adapter });

async function main() {
  const email = "demo@pulseboard.dev";
  const passwordHash = await hash("PulseBoardDemo123!", 12);
  const user = await prisma.user.upsert({
    where: { email },
    update: { passwordHash },
    create: { name: "Demo User", email, passwordHash }
  });
  const org = await prisma.organization.upsert({
    where: { slug: "demo-workspace" },
    update: {},
    create: { name: "Demo Workspace", slug: "demo-workspace" }
  });
  await prisma.membership.upsert({
    where: { userId_organizationId: { userId: user.id, organizationId: org.id } },
    update: { role: "OWNER" },
    create: { userId: user.id, organizationId: org.id, role: "OWNER" }
  });

  const count = await prisma.transaction.count({ where: { organizationId: org.id } });
  if (count === 0) {
    const names = ["Aarav Sharma", "Maya Patel", "Ishaan Gupta", "Ananya Rao", "Kabir Singh", "Diya Mehta", "Arjun Nair", "Sara Khan", "Rohan Das", "Ira Joshi"];
    await prisma.transaction.createMany({
      data: names.map((name, i) => ({
        organizationId: org.id,
        customerName: name,
        customerEmail: `customer${i + 1}@example.com`,
        amountCents: (120000 + i * 27500),
        status: i % 4 === 0 ? "PENDING" : "COMPLETED",
        reference: `PB-DEMO-${String(i + 1).padStart(4, "0")}`,
        occurredAt: new Date(Date.now() - i * 86400000)
      }))
    });
  }
  console.log("Seeded demo@pulseboard.dev / PulseBoardDemo123!");
}

main().finally(async () => prisma.$disconnect());
