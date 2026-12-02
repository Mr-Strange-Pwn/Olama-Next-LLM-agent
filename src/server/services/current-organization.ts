import { auth } from "@/lib/auth";
import { prisma } from "@/server/db/prisma";
import { redirect } from "next/navigation";

export async function getCurrentOrganization() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  const membership = await prisma.membership.findFirst({
    where: { userId: session.user.id },
    include: { organization: true },
    orderBy: { createdAt: "asc" }
  });
  if (!membership) throw new Error("No organization membership found.");
  return { organization: membership.organization, membership };
}
