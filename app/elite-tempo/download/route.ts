import { NextResponse, type NextRequest } from "next/server";
import { APP_STORE_URL, PLAY_STORE_URL, etUrl } from "../theme";

/* elitetempo.app/download: one link for every "Download" button and every social
 * bio. An Android phone goes to Google Play, an iPhone or iPad to the App Store, and
 * anything else (a computer) to the home page's download section, which shows both
 * store badges. Never cached, because the answer depends on the visitor's phone. */
export const dynamic = "force-dynamic";

export function GET(req: NextRequest) {
  const ua = req.headers.get("user-agent") ?? "";
  const to = /android/i.test(ua)
    ? PLAY_STORE_URL
    : /iphone|ipad|ipod/i.test(ua)
      ? APP_STORE_URL
      : etUrl("/#pricing");
  const res = NextResponse.redirect(to, 302);
  res.headers.set("Cache-Control", "no-store");
  res.headers.set("Vary", "User-Agent");
  return res;
}
