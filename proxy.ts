import { NextRequest, NextResponse } from "next/server";

const ADMIN_COOKIE = "crystal_clean_admin";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  console.log("PROXY:", pathname);

  // ============================================
  // PUBLIC ROUTES
  // ============================================

  // Admin login page
  if (pathname === "/admin/login") {
    return NextResponse.next();
  }

  // Admin login API
  if (pathname === "/api/admin/login") {
    return NextResponse.next();
  }

  // Customer order tracking API
  if (pathname === "/api/track") {
    return NextResponse.next();
  }

  // Customer tracking page
  if (pathname === "/track-order") {
    return NextResponse.next();
  }

  // ============================================
  // PROTECT ADMIN PAGES
  // ============================================

  if (
    pathname === "/admin" ||
    pathname.startsWith("/admin/")
  ) {
    const cookie = request.cookies.get(
      ADMIN_COOKIE
    );

    console.log(
      "ADMIN COOKIE:",
      cookie?.value
    );

    if (
      cookie?.value !== "authenticated"
    ) {
      return NextResponse.redirect(
        new URL(
          "/admin/login",
          request.url
        )
      );
    }

    return NextResponse.next();
  }

  // ============================================
  // PROTECT ADMIN APIs
  // ============================================

  if (
    pathname === "/api/admin" ||
    pathname.startsWith("/api/admin/")
  ) {
    const cookie = request.cookies.get(
      ADMIN_COOKIE
    );

    if (
      cookie?.value !== "authenticated"
    ) {
      return NextResponse.json(
        {
          error:
            "Unauthorized. Admin login required.",
        },
        {
          status: 401,
        }
      );
    }

    return NextResponse.next();
  }

  // ============================================
  // EVERYTHING ELSE
  // ============================================

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/admin/:path*",
    "/api/admin/:path*",
    "/api/track",
    "/track-order",
  ],
};