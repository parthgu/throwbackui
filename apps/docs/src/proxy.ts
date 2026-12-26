import { isMarkdownPreferred } from "fumadocs-core/negotiation";
import { NextResponse, type NextRequest } from "next/server";

/** Sends the Markdown version of a docs page to clients that ask for `text/markdown`. */
export default function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (pathname.endsWith(".md") || !isMarkdownPreferred(request)) return NextResponse.next();
  return NextResponse.rewrite(new URL(`${pathname.replace(/\/$/, "")}.md`, request.nextUrl), {
    headers: { Vary: "Accept" },
  });
}

export const config = { matcher: ["/docs", "/docs/:path*"] };
