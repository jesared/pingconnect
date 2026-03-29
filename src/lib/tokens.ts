import { SignJWT } from "jose";

export async function createSessionToken(payload: {
  sub: string;
  role: "SUPER_ADMIN" | "ORGANIZER" | "USER";
  email?: string;
  organizationId?: string | null;
}) {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error("JWT_SECRET is not set");
  }
  const enc = new TextEncoder();
  return new SignJWT({
    role: payload.role,
    organizationId: payload.organizationId ?? null,
    email: payload.email,
  })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(payload.sub)
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(enc.encode(secret));
}
