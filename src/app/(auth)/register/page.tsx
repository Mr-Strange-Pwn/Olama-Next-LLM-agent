import Link from "next/link";
import { redirect } from "next/navigation";
import { hash } from "bcryptjs";
import { z } from "zod";
import { prisma } from "@/server/db/prisma";
import { signIn } from "@/lib/auth";

const schema = z.object({
  name: z.string().min(2).max(80),
  email: z.string().email(),
  password: z.string().min(8)
});

export default function RegisterPage() {
  async function register(formData: FormData) {
    "use server";
    const parsed = schema.safeParse({
      name: formData.get("name"),
      email: formData.get("email"),
      password: formData.get("password")
    });
    if (!parsed.success) throw new Error("Please provide valid registration details.");
    const email = parsed.data.email.toLowerCase();
    const exists = await prisma.user.findUnique({ where: { email } });
    if (exists) throw new Error("An account with this email already exists.");

    const user = await prisma.user.create({
      data: {
        name: parsed.data.name,
        email,
        passwordHash: await hash(parsed.data.password, 12),
        memberships: {
          create: {
            role: "OWNER",
            organization: {
              create: {
                name: `${parsed.data.name}'s workspace`,
                slug: `workspace-${crypto.randomUUID().slice(0, 8)}`
              }
            }
          }
        }
      }
    });
    await signIn("credentials", { email, password: parsed.data.password, redirectTo: "/dashboard" });
  }

  return (
    <main className="min-h-screen grid place-items-center p-6">
      <form action={register} className="panel w-full max-w-md p-8 space-y-5">
        <div><p className="text-indigo-600 font-semibold">PULSEBOARD</p><h1 className="text-2xl font-bold mt-2">Create your workspace</h1><p className="muted mt-1">Start with your own organization.</p></div>
        <label className="block text-sm font-medium">Name<input name="name" required minLength={2} className="mt-2 w-full rounded-lg border p-3" /></label>
        <label className="block text-sm font-medium">Email<input name="email" type="email" required className="mt-2 w-full rounded-lg border p-3" /></label>
        <label className="block text-sm font-medium">Password<input name="password" type="password" required minLength={8} className="mt-2 w-full rounded-lg border p-3" /></label>
        <button className="w-full rounded-lg bg-indigo-600 p-3 font-semibold text-white">Create account</button>
        <p className="text-sm muted">Already registered? <Link className="text-indigo-600" href="/login">Sign in</Link></p>
      </form>
    </main>
  );
}
