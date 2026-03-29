import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const formData = await request.formData();
  const userId = String(formData.get("userId") ?? "");
  const status = String(formData.get("status") ?? "");

  if (!userId || !["APPROVED", "REJECTED"].includes(status)) {
    return new NextResponse("Invalid request", { status: 400 });
  }

  await prisma.user.update({
    where: { id: userId },
    data: { accessStatus: status as "APPROVED" | "REJECTED" },
  });

  await prisma.organizationLog.create({
    data: {
      organizationId: (await prisma.user.findUnique({ where: { id: userId } }))
        ?.organizationId ?? "",
      type: status === "APPROVED" ? "BILLING" : "SECURITY",
      message:
        status === "APPROVED"
          ? "Organizer access approved"
          : "Organizer access rejected",
    },
  });

  return NextResponse.redirect(
    new URL("/super-admin/access", process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000")
  );
}
