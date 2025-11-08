import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { auth } from "./lib/auth";

const protectedRoutes = ["/training"];

export async function proxy(request: NextRequest) {
  const session = await auth();
  const pathname = request.nextUrl;

  const isProtected = protectedRoutes.some((route) =>
    pathname.pathname.startsWith(route),
  );

  if (isProtected && !session) {
    return NextResponse.redirect(new URL("api/auth/signin", request.url));
  }

  return NextResponse.next();
}
