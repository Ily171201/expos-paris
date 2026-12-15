// Récupère les expositions en cours à Paris (API ouverte de la Ville de Paris)
// et écrit data/expos.json. Lancé automatiquement par GitHub Actions.
const fs = require("fs");
const BASE = "https://opendata.paris.fr/api/explore/v2.1/catalog/datasets/que-faire-a-paris-/records";
const clean = (s) => String(s || "").replace(/<[^>]*>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
const isExpo = (r) => /expo/.test([r.category, r.qfap_tags, r.tags, r.title].flat().join(" ").toLowerCase());
function normalize(r) {
  const end = r.date_end ? new Date(r.date_end) : null;
  const start = r.date_start ? new Date(r.date_start) : null;
  return {
    id: String(r.id || r.event_id || r.url || r.title),
    title: clean(r.title), teaser: clean(r.lead_text), venue: clean(r.address_name),
    address: clean([r.address_street, r.address_zipcode, r.address_city].filter(Boolean).join(" ")),
    start: start && !isNaN(start) ? start.toISOString() : null,
    end: end && !isNaN(end) ? end.toISOString() : null,
    image: r.cover_url || null, price: clean(r.price_detail),
    free: /gratuit/.test(String(r.price_type || "").toLowerCase()),
    url: r.url || r.access_link || null,
  };
}
(async () => {
  const today = new Date().toISOString().slice(0, 10);
  const rows = [];
  for (let offset = 0; offset < 1000; offset += 100) {
    const qs = new URLSearchParams({ limit: "100", offset: String(offset), where: `date_end >= date'${today}'`, order_by: "date_end asc" });
    const res = await fetch(`${BASE}?${qs}`, { headers: { accept: "application/json" } });
    if (!res.ok) throw new Error("Paris Open Data: HTTP " + res.status);
    const json = await res.json();
    rows.push(...(json.results || []));
    if ((json.results || []).length < 100) break;
  }
  const seen = new Set();
  const items = rows.filter(isExpo).map(normalize).filter((e) => e.title && e.end)
    .filter((e) => (seen.has(e.title + e.venue) ? false : seen.add(e.title + e.venue)));
  if (!items.length) throw new Error("Aucune exposition trouvée : vérifier les champs dans scripts/update.js");
  fs.mkdirSync("data", { recursive: true });
  fs.writeFileSync("data/expos.json", JSON.stringify({ updatedAt: new Date().toISOString(), items }, null, 1));
  console.log(items.length + " expositions");
})().catch((e) => { console.error(e); process.exit(1); });
