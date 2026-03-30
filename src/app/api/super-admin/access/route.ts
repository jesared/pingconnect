import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAuth } from "@clerk/nextjs/server";
import { createClerkClient } from "@clerk/backend";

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
  const status = String(formData.get("status") ?? "");

  if (!targetUserId || !["APPROVED", "REJECTED"].includes(status)) {
    return new NextResponse("Invalid request", { status: 400 });
  }

  await prisma.user.update({
    where: { id: targetUserId },
    data: { accessStatus: status as "APPROVED" | "REJECTED" },
  });

  await prisma.organizationLog.create({
    data: {
      organizationId: (
        await prisma.user.findUnique({ where: { id: targetUserId } })
      )
        ?.organizationId ?? "",
      type: status === "APPROVED" ? "BILLING" : "SECURITY",
      message:
        status === "APPROVED"
          ? "Organizer access approved"
          : "Organizer access rejected",
    },
  });

  return NextResponse.redirect(
    new URL(
      "/super-admin/access?success=1",
      process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000"
    )
  );
}
