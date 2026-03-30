import { NextResponse } from "next/server";
import { getAuth } from "@clerk/nextjs/server";
import { createClerkClient } from "@clerk/backend";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const { userId, sessionId } = getAuth(request);

  if (!process.env.CLERK_SECRET_KEY) {
    return NextResponse.json({
      ok: false,
      reason: "missing CLERK_SECRET_KEY",
    });
  }

  if (!userId) {
    return NextResponse.json({
      ok: false,
      reason: "no userId from auth()",
      hasCookieHeader: Boolean(request.headers.get("cookie")),
      cookieHeader: request.headers.get("cookie") ?? null,
    });
  }

  const client = createClerkClient({
    secretKey: process.env.CLERK_SECRET_KEY,
  });
  const user = await client.users.getUser(userId);

  return NextResponse.json({
    ok: true,
    userId,
    sessionId,
    email: user.primaryEmailAddress?.emailAddress ?? null,
    publicMetadata: user.publicMetadata ?? {},
  });
}
