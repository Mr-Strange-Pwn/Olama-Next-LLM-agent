import { getCurrentOrganization } from "@/server/services/current-organization";
import { prisma } from "@/server/db/prisma";
import { formatINR } from "@/lib/utils";
import Link from "next/link";

type Props = { searchParams: Promise<{ q?: string; page?: string; status?: string }> };

export default async function TransactionsPage({ searchParams }: Props) {
  const params = await searchParams;
  const { organization } = await getCurrentOrganization();
  const page = Math.max(1, Number(params.page ?? "1") || 1);
  const pageSize = 10;
  const where = {
    organizationId: organization.id,
    ...(params.status ? { status: params.status as "COMPLETED" | "PENDING" | "REFUNDED" } : {}),
    ...(params.q ? { OR: [
      { customerName: { contains: params.q, mode: "insensitive" as const } },
      { customerEmail: { contains: params.q, mode: "insensitive" as const } },
      { reference: { contains: params.q, mode: "insensitive" as const } }
    ] } : {})
  };
  const [rows, total] = await Promise.all([
    prisma.transaction.findMany({ where, orderBy: { occurredAt: "desc" }, skip: (page - 1) * pageSize, take: pageSize }),
    prisma.transaction.count({ where })
  ]);

  return <div className="space-y-6">
    <header><h1 className="text-3xl font-bold">Transactions</h1><p className="muted mt-2">Search and review workspace payments.</p></header>
    <form className="panel p-4 flex flex-wrap gap-3">
      <input name="q" defaultValue={params.q} placeholder="Search customer or reference" className="min-w-64 flex-1 rounded-lg border p-2" />
      <select name="status" defaultValue={params.status ?? ""} className="rounded-lg border p-2"><option value="">All statuses</option><option value="COMPLETED">Completed</option><option value="PENDING">Pending</option><option value="REFUNDED">Refunded</option></select>
      <button className="rounded-lg bg-indigo-600 px-4 py-2 text-white">Apply filters</button>
    </form>
    <div className="panel overflow-x-auto"><table className="w-full text-left text-sm"><thead className="bg-slate-50"><tr>{["Reference","Customer","Date","Status","Amount"].map(x => <th key={x} className="p-4 font-semibold">{x}</th>)}</tr></thead><tbody>{rows.map(row => <tr key={row.id} className="border-t"><td className="p-4">{row.reference}</td><td className="p-4"><p className="font-medium">{row.customerName}</p><p className="muted text-xs">{row.customerEmail}</p></td><td className="p-4">{row.occurredAt.toLocaleDateString("en-IN")}</td><td className="p-4">{row.status}</td><td className="p-4 font-semibold">{formatINR(row.amountCents)}</td></tr>)}</tbody></table>{rows.length === 0 && <p className="p-6 muted">No matching transactions.</p>}</div>
    <div className="flex items-center justify-between text-sm"><span className="muted">{total} results · Page {page}</span><div className="flex gap-3">{page > 1 && <Link className="text-indigo-600" href={`/transactions?page=${page - 1}&q=${encodeURIComponent(params.q ?? "")}&status=${params.status ?? ""}`}>Previous</Link>}{page * pageSize < total && <Link className="text-indigo-600" href={`/transactions?page=${page + 1}&q=${encodeURIComponent(params.q ?? "")}&status=${params.status ?? ""}`}>Next</Link>}</div></div>
  </div>;
}
