import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { createSessionToken } from "@/lib/tokens";

export const runtime = "nodejs";

export async function POST() {
  const orgName = "SpinLab Paris";
  const email = "organizer@pingconnect.dev";

  const existingOrg = await prisma.organization.findFirst({
    where: { name: orgName },
  });
  const organization =
    existingOrg ??
    (await prisma.organization.create({
      data: {
        name: orgName,
        plan: "PRO",
        status: "ACTIVE",
        mrrCents: 24900,
        seatLimit: 50,
        eventLimit: 10,
      },
    }));

  const user = await prisma.user.upsert({
    where: { email },
    update: {
      role: "ORGANIZER",
      organizationId: organization.id,
      accessStatus: "APPROVED",
    },
    create: {
      email,
      role: "ORGANIZER",
      organizationId: organization.id,
      accessStatus: "APPROVED",
    },
  });

  await prisma.organizationLog.create({
    data: {
      organizationId: organization.id,
      type: "BILLING",
      message: "Organizer access approved",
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
