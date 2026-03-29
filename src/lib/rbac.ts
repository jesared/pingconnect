import { getSessionUser } from "@/lib/auth";

export async function requireSuperAdmin() {
  const user = await getSessionUser();
  if (!user) {
    throw new Error("UNAUTHORIZED");
  }
  if (user.role !== "SUPER_ADMIN") {
    throw new Error("FORBIDDEN");
  }
  return user;
}

export async function requireOrganizer() {
  const user = await getSessionUser();
  if (!user) {
    throw new Error("UNAUTHORIZED");
  }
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
