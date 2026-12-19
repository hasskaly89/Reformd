import type { NextRequest } from "next/server";

import { shortLinkRedirect } from "@/lib/short-links";

export const dynamic = "force-dynamic";

export function GET(req: NextRequest) {
  return shortLinkRedirect("49kp", req);
}
