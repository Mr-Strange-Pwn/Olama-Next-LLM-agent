import { NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/lib/auth";
import { prisma } from "@/server/db/prisma";
import { getCurrentOrganization } from "@/server/services/current-organization";

const createSchema = z.object({
  customerName: z.string().min(2).max(120),
  customerEmail: z.string().email(),
  amountCents: z.number().int().positive().max(100000000),
  status: z.enum(["COMPLETED", "PENDING", "REFUNDED"]).default("COMPLETED")
});

export async function GET(request: Request) {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { organization } = await getCurrentOrganization();
  const { searchParams } = new URL(request.url);
  const page = Math.max(1, Number(searchParams.get("page") ?? 1));
  const pageSize = Math.min(50, Math.max(1, Number(searchParams.get("pageSize") ?? 10)));
  const [data, total] = await Promise.all([
    prisma.transaction.findMany({
      where: { organizationId: organization.id },
      orderBy: { occurredAt: "desc" },
      skip: (page - 1) * pageSize,
      take: pageSize
    }),
    prisma.transaction.count({ where: { organizationId: organization.id } })
  ]);
  return NextResponse.json({ data, page, pageSize, total, totalPages: Math.ceil(total / pageSize) });
}

export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const parsed = createSchema.safeParse(await request.json());
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  const { organization } = await getCurrentOrganization();
  const transaction = await prisma.transaction.create({
    data: {
      ...parsed.data,
      organizationId: organization.id,
      reference: `PB-${crypto.randomUUID().slice(0, 10).toUpperCase()}`
    }
  });
  return NextResponse.json(transaction, { status: 201 });
}
