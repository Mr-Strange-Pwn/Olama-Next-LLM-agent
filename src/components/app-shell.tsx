import Link from "next/link";
import { signOut } from "@/lib/auth";

const links = [
  ["Overview", "/dashboard"],
  ["Transactions", "/transactions"],
  ["Team", "/team"],
  ["AI Copilot", "/copilot"]
];

export function AppShell({ children, userName }: { children: React.ReactNode; userName: string }) {
  return (
    <div className="min-h-screen md:flex">
      <aside className="w-full md:w-64 bg-slate-950 text-white p-5 md:min-h-screen">
        <Link href="/dashboard" className="text-xl font-bold tracking-wide">◈ PulseBoard</Link>
        <p className="text-xs text-slate-400 mt-2">WORKSPACE</p>
        <nav className="mt-7 space-y-2">{links.map(([label, href]) => <Link key={href} href={href} className="block rounded-lg px-3 py-2 text-sm text-slate-200 hover:bg-slate-800">{label}</Link>)}</nav>
        <div className="mt-10 border-t border-slate-800 pt-4 text-sm text-slate-300">
          <p>{userName}</p>
          <form action={async () => { "use server"; await signOut({ redirectTo: "/login" }); }}>
            <button className="mt-3 text-indigo-300">Sign out</button>
          </form>
        </div>
      </aside>
      <main className="min-w-0 flex-1 p-5 md:p-9">{children}</main>
    </div>
  );
}
