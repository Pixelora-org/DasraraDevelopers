import { NextResponse } from "next/server";
import { OWNER_COOKIE } from "@/lib/auth";
import { ownerPassword } from "@/lib/owner-password";

export async function POST(request: Request) {
  const expected = ownerPassword();
  if (!expected) {
    return NextResponse.json(
      { error: "Owner access is not configured" },
      { status: 503 },
    );
  }

  const body = (await request.json()) as { password?: string };
  if (String(body.password || "") !== expected) {
    return NextResponse.json({ error: "Invalid password" }, { status: 401 });
  }

  const res = NextResponse.json({ ok: true });
  res.cookies.set(OWNER_COOKIE, expected, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 24 * 7,
  });
  return res;
}
