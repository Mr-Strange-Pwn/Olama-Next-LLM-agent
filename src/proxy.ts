
export { auth as proxy } from "@/lib/auth";

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/transactions/:path*",
    "/team/:path*",
    "/settings/:path*"
  ]
};