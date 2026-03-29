import { jwtVerify } from "jose";
import type { NextRequest } from "next/server";

export type Role = "SUPER_ADMIN" | "ORGANIZER" | "USER";

export type SessionUser = {
  id: string;
  email?: string;
  role: Role;
  organizationId?: string | null;
};

const encoder = new TextEncoder();

export async function getSessionUserFromRequest(
  request: NextRequest
): Promise<SessionUser | null> {
  const token = request.cookies.get("pc_session")?.value;
  if (!token) return null;

  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error("JWT_SECRET is not set");
  }

  try {
    const { payload } = await jwtVerify(token, encoder.encode(secret));
    return {
      id: String(payload.sub ?? ""),
      email: typeof payload.email === "string" ? payload.email : undefined,
      role: (payload.role as Role) ?? "USER",
      organizationId:
        typeof payload.organizationId === "string"
          ? payload.organizationId
          : null,
    };
  } catch {
    return null;
  }
}
