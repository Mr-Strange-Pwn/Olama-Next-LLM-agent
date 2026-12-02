import Link from "next/link";
import { signIn } from "@/lib/auth";
import { redirect } from "next/navigation";

export default function LoginPage() {
  async function login(formData: FormData) {
    "use server";
    await signIn("credentials", {
      email: String(formData.get("email")),
      password: String(formData.get("password")),
      redirectTo: "/dashboard"
    });
  }

  return (
    <main className="min-h-screen grid place-items-center p-6">
      <form action={login} className="panel w-full max-w-md p-8 space-y-5">
        <div><p className="text-indigo-600 font-semibold">PULSEBOARD</p><h1 className="text-2xl font-bold mt-2">Welcome back</h1><p className="muted mt-1">Sign in to your workspace.</p></div>
        <label className="block text-sm font-medium">Email<input name="email" type="email" required className="mt-2 w-full rounded-lg border p-3" /></label>
        <label className="block text-sm font-medium">Password<input name="password" type="password" required minLength={8} className="mt-2 w-full rounded-lg border p-3" /></label>
        <button className="w-full rounded-lg bg-indigo-600 p-3 font-semibold text-white">Sign in</button>
        <p className="text-sm muted">New here? <Link className="text-indigo-600" href="/register">Create an account</Link></p>
      </form>
    </main>
  );
}
