// Tell Bing (and every IndexNow engine) that Elite Tempo pages changed.
// Run after a production deploy: node scripts/indexnow.mjs
const key = (await import('node:fs')).readFileSync(new URL('../app/elite-tempo/indexnow-key.txt/route.ts', import.meta.url), 'utf8').match(/KEY = "(\w+)"/)[1]
const xml = await (await fetch('https://elitetempo.app/sitemap.xml')).text()
const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])
const r = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: 'elitetempo.app', key, keyLocation: 'https://elitetempo.app/indexnow-key.txt', urlList }),
})
console.log(r.status, urlList.length, 'urls', await r.text())
