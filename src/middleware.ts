import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const MAINTENANCE =
  (process.env.NEXT_PUBLIC_MAINTENANCE_MODE ?? "true") === "true";

const SKIP = ["/maintenance", "/_next", "/favicon.ico", "/images"];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (MAINTENANCE) {
    if (SKIP.some((p) => pathname.startsWith(p))) return NextResponse.next();

    if (pathname.startsWith("/api")) {
      return NextResponse.json(
        { error: "Service Unavailable", maintenance: true },
        { status: 503, headers: { "Retry-After": "3600" } }
      );
    }

    const url = request.nextUrl.clone();
    url.pathname = "/maintenance";
    const res = NextResponse.rewrite(url);
    res.headers.set("Retry-After", "3600");
    return res;
  }

  if (pathname === "/maintenance") {
    const url = request.nextUrl.clone();
    url.pathname = "/";
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
