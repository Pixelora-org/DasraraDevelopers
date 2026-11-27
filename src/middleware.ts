import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { ownerPassword } from "@/lib/owner-password";

const COOKIE = "dasara_owner";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (pathname === "/owner" || pathname.startsWith("/api/leads")) {
    const ok = request.cookies.get(COOKIE)?.value;
    const expected = ownerPassword();
    if (!expected && pathname.startsWith("/api/")) {
      return NextResponse.json(
        { error: "Owner access is not configured" },
        { status: 503 },
      );
    }
    if (!expected || ok !== expected) {
      if (pathname.startsWith("/api/")) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
      }
      const url = request.nextUrl.clone();
      url.pathname = "/owner/login";
      return NextResponse.redirect(url);
    }
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/owner", "/api/leads/:path*"],
};
