// Tell Bing (and other IndexNow engines) that pages changed, so they recrawl within hours.
// Run AFTER a deploy is live (Bing fetches the key file from the live site):
//   npm run indexnow                 -> submits every URL in the live sitemap
//   npm run indexnow -- /about /tx   -> submits only these paths
// The key is public by design; its file is public/<key>.txt. Added 2026-12-12.
const SITE = "https://stackconsultingai.com";
const KEY = "8c298867664a217592a8b076e0a4de80";

let urls = process.argv.slice(2).map(p => (p.startsWith("http") ? p : SITE + p));
if (urls.length === 0) {
  const xml = await (await fetch(`${SITE}/sitemap.xml`)).text();
  urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
}

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: new URL(SITE).host, key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList: urls }),
});
console.log(`IndexNow: ${res.status} ${res.statusText} for ${urls.length} URLs`);
if (res.status >= 400) process.exit(1);
