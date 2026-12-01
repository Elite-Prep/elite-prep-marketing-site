/* IndexNow key (Bing, Yandex, and through Bing, ChatGPT search). Pinging
   https://api.indexnow.org/indexnow with this key and keyLocation
   https://elitetempo.app/indexnow-key.txt tells them a page changed, instead of
   waiting for a crawl. The key is not a secret: it only proves we own the host. */
export const dynamic = "force-static";
export const KEY = "bb3ecde88d3e563b950813c6b7e28f51";
export function GET() {
  return new Response(KEY, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
