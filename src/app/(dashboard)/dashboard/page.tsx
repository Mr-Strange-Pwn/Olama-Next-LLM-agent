import { getCurrentOrganization } from "@/server/services/current-organization";
import { prisma } from "@/server/db/prisma";
import { formatINR } from "@/lib/utils";
import { RevenueChart } from "@/features/analytics/revenue-chart";

export default async function DashboardPage() {
  const { organization } = await getCurrentOrganization();
  const [transactions, completed, pending, members] = await Promise.all([
    prisma.transaction.findMany({
      where: { organizationId: organization.id },
      orderBy: { occurredAt: "desc" },
      take: 6
    }),
    prisma.transaction.aggregate({
      where: { organizationId: organization.id, status: "COMPLETED" },
      _sum: { amountCents: true },
      _count: true
    }),
    prisma.transaction.count({ where: { organizationId: organization.id, status: "PENDING" } }),
    prisma.membership.count({ where: { organizationId: organization.id } })
  ]);

  const chartData = Array.from({ length: 7 }, (_, index) => {
    const date = new Date();
    date.setDate(date.getDate() - (6 - index));
    const dayTransactions = transactions.filter(t => t.occurredAt.toDateString() === date.toDateString());
    return { day: date.toLocaleDateString("en-IN", { weekday: "short" }), revenue: dayTransactions.reduce((sum, t) => sum + t.amountCents, 0) / 100 };
  });

  const cards = [
    ["Completed revenue", formatINR(completed._sum.amountCents ?? 0)],
    ["Completed transactions", String(completed._count)],
    ["Pending transactions", String(pending)],
    ["Workspace members", String(members)]
  ];

  return <div className="space-y-7">
    <header><p className="muted text-sm">{organization.name}</p><h1 className="text-3xl font-bold mt-1">Overview</h1><p className="muted mt-2">A live view of your workspace activity.</p></header>
    <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{cards.map(([label, value]) => <div className="panel p-5" key={label}><p className="muted text-sm">{label}</p><p className="text-2xl font-bold mt-3">{value}</p></div>)}</section>
    <section className="grid gap-5 xl:grid-cols-[1.5fr_1fr]">
      <div className="panel p-5"><h2 className="font-semibold text-lg">Revenue activity</h2><p className="muted text-sm mt-1">Last seven days (based on recent transactions)</p><div className="mt-5"><RevenueChart data={chartData} /></div></div>
      <div className="panel p-5"><h2 className="font-semibold text-lg">Recent transactions</h2><div className="mt-4 space-y-4">{transactions.map(t => <div key={t.id} className="flex justify-between gap-3 border-b pb-3 last:border-0"><div><p className="font-medium text-sm">{t.customerName}</p><p className="muted text-xs">{t.reference}</p></div><div className="text-right"><p className="font-semibold text-sm">{formatINR(t.amountCents)}</p><p className="muted text-xs">{t.status.toLowerCase()}</p></div></div>)}{transactions.length === 0 && <p className="muted text-sm">No transactions yet. Run the seed command to load demo data.</p>}</div></div>
    </section>
  </div>;
}
