import { getCurrentOrganization } from "@/server/services/current-organization";
import { prisma } from "@/server/db/prisma";

export default async function TeamPage() {
  const { organization, membership } = await getCurrentOrganization();
  const members = await prisma.membership.findMany({
    where: { organizationId: organization.id },
    include: { user: true },
    orderBy: { createdAt: "asc" }
  });
  return <div className="space-y-6"><header><h1 className="text-3xl font-bold">Team</h1><p className="muted mt-2">Manage access to {organization.name}.</p></header>
    <div className="panel overflow-x-auto"><table className="w-full text-left text-sm"><thead className="bg-slate-50"><tr><th className="p-4">Member</th><th className="p-4">Email</th><th className="p-4">Role</th></tr></thead><tbody>{members.map(m => <tr className="border-t" key={m.id}><td className="p-4 font-medium">{m.user.name ?? "Unnamed"}</td><td className="p-4">{m.user.email}</td><td className="p-4">{m.role}</td></tr>)}</tbody></table></div>
    <p className="muted text-xs">Current account role: {membership.role}. Member invitations and role editing are documented as the next extension.</p>
  </div>;
}
