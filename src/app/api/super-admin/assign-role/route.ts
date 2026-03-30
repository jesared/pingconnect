import { NextResponse } from "next/server";
import { getAuth } from "@clerk/nextjs/server";
import { createClerkClient } from "@clerk/backend";
import { prisma } from "@/lib/prisma";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const { userId: actorId } = getAuth(request);
  if (!actorId) {
    return new NextResponse("Unauthorized", { status: 401 });
  }

  if (!process.env.CLERK_SECRET_KEY) {
    return new NextResponse("Missing CLERK_SECRET_KEY", { status: 500 });
  }

  const client = createClerkClient({
    secretKey: process.env.CLERK_SECRET_KEY,
  });
  const me = await client.users.getUser(actorId);
  const myRole = (me.publicMetadata?.role as string) ?? "USER";
  if (myRole !== "SUPER_ADMIN") {
    return new NextResponse("Forbidden", { status: 403 });
  }

  const formData = await request.formData();
  const targetUserId = String(formData.get("userId") ?? "");
  const role = String(formData.get("role") ?? "USER");
  const organizationId = String(formData.get("organizationId") ?? "");

  if (!targetUserId) {
    return new NextResponse("Missing userId", { status: 400 });
  }
  if (role === "ORGANIZER" && !organizationId) {
    return new NextResponse("organizationId required for ORGANIZER", {
      status: 400,
    });
  }

  const targetUser = await client.users.getUser(targetUserId);

  await client.users.updateUserMetadata(targetUserId, {
    publicMetadata: {
      role,
      organizationId: organizationId || null,
    },
  });

  const email = targetUser.primaryEmailAddress?.emailAddress ?? "";
  const name =
    [targetUser.firstName, targetUser.lastName].filter(Boolean).join(" ") ||
    null;

  if (email) {
    await prisma.user.upsert({
      where: { email },
      update: {
        name,
        role: role as "SUPER_ADMIN" | "ORGANIZER" | "USER",
        organizationId: organizationId || null,
        accessStatus: role === "ORGANIZER" ? "APPROVED" : "APPROVED",
      },
      create: {
        email,
        name,
        role: role as "SUPER_ADMIN" | "ORGANIZER" | "USER",
        organizationId: organizationId || null,
        accessStatus: role === "ORGANIZER" ? "APPROVED" : "APPROVED",
      },
    });
  }

  if (organizationId) {
    await prisma.organizationLog.create({
      data: {
        organizationId,
        type: "SECURITY",
        message: `Role assigned: ${role}`,
      },
    });
  }

  return NextResponse.redirect(
    new URL(
      "/super-admin/access?success=1",
      process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000"
    )
  );
}
