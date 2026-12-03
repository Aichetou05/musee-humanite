
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const userAgent = request.headers.get("user-agent") ?? "";
  const accept = request.headers.get("accept") ?? "";

  const isTerminalClient =
    /curl|wget|httpie/i.test(userAgent) ||
    (!accept.includes("text/html") &&
      (accept.includes("*/*") || accept.includes("text/plain")));

  if (!isTerminalClient) {
    return NextResponse.next();
  }

  const url = request.nextUrl.clone();
  const originalPath = url.pathname;

  url.pathname =
    originalPath === "/"
      ? "/terminal"
      : `/terminal${originalPath}`;

  return NextResponse.rewrite(url);
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico).*)",
  ],
};
