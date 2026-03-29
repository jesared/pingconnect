import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const runtime = "nodejs";

export async function POST() {
  const orgName = "Demo Org Access";
  const email = "pending.organizer@pingconnect.dev";

  const existingOrg = await prisma.organization.findFirst({
    where: { name: orgName },
  });
  const organization =
    existingOrg ??
    (await prisma.organization.create({
      data: {
        name: orgName,
        plan: "STARTER",
        status: "ACTIVE",
        mrrCents: 9900,
        seatLimit: 25,
        eventLimit: 5,
      },
    }));

  await prisma.user.upsert({
    where: { email },
    update: {
      role: "ORGANIZER",
      organizationId: organization.id,
      accessStatus: "PENDING",
    },
    create: {
      email,
      role: "ORGANIZER",
      organizationId: organization.id,
      accessStatus: "PENDING",
    },
  });

  await prisma.organizationLog.create({
    data: {
      organizationId: organization.id,
      type: "INFO",
      message: "Access request created",
    },
  });

  return NextResponse.redirect(
    new URL("/super-admin/access", process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000")
  );
}
