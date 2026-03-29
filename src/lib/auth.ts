import { cookies, headers } from "next/headers";
import { jwtVerify } from "jose";

export type Role = "SUPER_ADMIN" | "ORGANIZER" | "USER";

export type SessionUser = {
  id: string;
  email?: string;
  role: Role;
  organizationId?: string | null;
};

const encoder = new TextEncoder();

export async function verifyToken(token: string): Promise<SessionUser | null> {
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

export async function getSessionUser(): Promise<SessionUser | null> {
  const cookieStore = cookies();
  let token: string | undefined;

  if (cookieStore && typeof cookieStore.get === "function") {
    token = cookieStore.get("pc_session")?.value;
  } else {
    const raw = headers().get("cookie");
    token = raw
      ?.split(";")
      .map((part) => part.trim())
      .find((part) => part.startsWith("pc_session="))
      ?.split("=")[1];
  }
  if (!token) return null;
  return verifyToken(token);
}
