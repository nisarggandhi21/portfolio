import { NextResponse, type NextRequest } from "next/server";

import { legacyWorkHost, siteUrl, workPath } from "@/lib/site";

// The experience page used to live on its own subdomain. It is now /work on
// the main site, so every link to work.nisarg-gandhi.com (old résumés,
// profiles, search results) is sent there permanently.
export function middleware(request: NextRequest) {
  const host = request.headers.get("host")?.split(":")[0] ?? "";

  if (host === legacyWorkHost) {
    return NextResponse.redirect(new URL(workPath, siteUrl), 308);
  }

  return NextResponse.next();
}

export const config = {
  // Pages only: skip Next.js internals, link-preview images and files such as
  // images and feed.xml
  matcher: ["/((?!_next/|.*opengraph-image|.*\\..*).*)"],
};
