import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getSessionUserFromRequest } from "@/lib/auth-edge";

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname.startsWith("/admin")) {
    const user = await getSessionUserFromRequest(request);
    if (!user) {
      return new NextResponse("Unauthorized", { status: 401 });
    }
    const isOrganizer = user.role === "ORGANIZER";
    const isSuperAdmin = user.role === "SUPER_ADMIN";
    if (!isOrganizer && !isSuperAdmin) {
      return new NextResponse("Forbidden", { status: 403 });
    }
    if (isOrganizer && !user.organizationId) {
      return new NextResponse("Forbidden", { status: 403 });
    }
  }

  if (pathname.startsWith("/super-admin")) {
    const user = await getSessionUserFromRequest(request);
    if (!user) {
      return new NextResponse("Unauthorized", { status: 401 });
    }
    if (user.role !== "SUPER_ADMIN") {
      return new NextResponse("Forbidden", { status: 403 });
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/super-admin/:path*"],
};
