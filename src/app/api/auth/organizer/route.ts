import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { createSessionToken } from "@/lib/tokens";

export const runtime = "nodejs";

export async function POST() {
  const orgName = "SpinLab Paris";
  const email = "organizer@pingconnect.dev";

  const organization = await prisma.organization.upsert({
    where: { name: orgName },
    update: {},
    create: { name: orgName },
  });

  const user = await prisma.user.upsert({
    where: { email },
    update: { role: "ORGANIZER", organizationId: organization.id },
    create: {
      email,
      role: "ORGANIZER",
      organizationId: organization.id,
    },
  });

  const token = await createSessionToken({
    sub: user.id,
    role: "ORGANIZER",
    email: user.email,
    organizationId: organization.id,
  });

  const response = NextResponse.redirect(
    new URL("/admin/dashboard", process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000")
  );
  response.cookies.set("pc_session", token, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
  });

  return response;
}
