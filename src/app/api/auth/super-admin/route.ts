import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { createSessionToken } from "@/lib/tokens";

export const runtime = "nodejs";

export async function POST() {
  const email = "superadmin@pingconnect.dev";
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    return new NextResponse("Super admin user not found", { status: 404 });
  }

  const token = await createSessionToken({
    sub: user.id,
    role: "SUPER_ADMIN",
    email: user.email,
    organizationId: null,
  });

  const response = NextResponse.redirect(
    new URL("/super-admin/dashboard", process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000")
  );
  response.cookies.set("pc_session", token, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
  });

  return response;
}
