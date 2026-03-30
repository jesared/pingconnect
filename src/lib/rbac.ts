import { auth } from "@clerk/nextjs/server";
import { createClerkClient } from "@clerk/backend";

export type Role = "SUPER_ADMIN" | "ORGANIZER" | "USER";

type UserMetadata = {
  role?: Role;
  organizationId?: string;
};

async function getUserRoleAndOrg() {
  const { userId } = auth();
  if (!userId) {
    throw new Error("UNAUTHORIZED");
  }
  const client = createClerkClient({
    secretKey: process.env.CLERK_SECRET_KEY,
  });
  const user = await client.users.getUser(userId);
  const metadata = user.publicMetadata as UserMetadata;
  return {
    userId,
    role: metadata.role ?? "USER",
    organizationId: metadata.organizationId ?? null,
  };
}

export async function requireSuperAdmin() {
  const user = await getUserRoleAndOrg();
  if (user.role !== "SUPER_ADMIN") {
    throw new Error("FORBIDDEN");
  }
  return user;
}

export async function requireOrganizer() {
  const user = await getUserRoleAndOrg();
  if (user.role !== "ORGANIZER" && user.role !== "SUPER_ADMIN") {
    throw new Error("FORBIDDEN");
  }
  if (user.role === "ORGANIZER" && !user.organizationId) {
    throw new Error("FORBIDDEN");
  }
  return user;
}

export async function requireOrganizationScope() {
  const user = await requireOrganizer();
  if (!user.organizationId) {
    throw new Error("FORBIDDEN");
  }
  return user.organizationId;
}
