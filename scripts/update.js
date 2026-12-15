// Récupère les expositions en cours à Paris (API ouverte de la Ville de Paris),
// ne garde que les musées / galeries / fondations, ajoute data/manual.json
// (grands musées suivis à la main) et écrit data/expos.json.
const fs = require("fs");
const BASE = "https://opendata.paris.fr/api/explore/v2.1/catalog/datasets/que-faire-a-paris-/records";
const clean = (s) => String(s || "").replace(/<[^>]*>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
const NOT_EXPO = /visite guid|visite comment|visite nocturne|visite conf|projection|concert|conf[ée]rence|spectacle|atelier (enfant|famille|d.[ée]criture|de)|march[ée]|rencontre avec|d[ée]dicace|lecture|soir[ée]e|\bbal\b|brunch|stage |cin[ée]ma/i;
const isExpo = (r) => /expo/.test([r.category, r.qfap_tags, r.tags, r.title].flat().join(" ").toLowerCase()) && !NOT_EXPO.test(String(r.title || ""));
// Lieux écartés : bibliothèques, mairies, centres d'animation, espaces publics, santé...
const DROP = /biblioth|m[ée]diath|mairie|ehpad|aphp|h[ôo]pital|paris anim|socioculturel|square|^place |parc |jardin|piscine|canal|fa[çc]ades|[ée]glise|chapelle|temple|[ée]cole|lyc[ée]e|universit|march[ée]|gymnase|conservatoire|^\d+ |^\d+,? |rue |boulevard|blvd/i;
// Lieux gardés : musées, galeries, fondations, centres d'art...
const KEEP = /mus[ée]e|galerie|gallery|fondation|palais|collection|bourse (de|du) commerce|maison europ|cit[ée] de l|cit[ée] internationale|centre culturel|centre d.art|lafayette|jeu de paume|monnaie|conciergerie|orangerie|pompidou|arts d[ée]coratifs|institut|atelier|fluctuart|korner|cartier|hôtel de|h[ôo]tel de/i;
const keepVenue = (v) => !!v && !DROP.test(v) && KEEP.test(v);
const ALIAS = [[/^bourse (de|du) commerce.*/i, "Bourse de Commerce — Pinault Collection"], [/.*ancienne fondation cartier.*/i, "Ancienne Fondation Cartier"]];
const normVenue = (v) => { for (const [re, to] of ALIAS) if (re.test(v)) return to; return v; };
function normalize(r) {
  const end = r.date_end ? new Date(r.date_end) : null;
  const start = r.date_start ? new Date(r.date_start) : null;
  return {
    id: String(r.id || r.event_id || r.url || r.title),
    title: clean(r.title), teaser: clean(r.lead_text), venue: normVenue(clean(r.address_name)),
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
    const qs = new URLSearchParams({ limit: "100", offset: String(offset), where: "date_end >= date'" + today + "'", order_by: "date_end asc" });
    const res = await fetch(BASE + "?" + qs, { headers: { accept: "application/json" } });
    if (!res.ok) throw new Error("Paris Open Data: HTTP " + res.status);
    const json = await res.json();
    rows.push(...(json.results || []));
    if ((json.results || []).length < 100) break;
  }
  let manual = [];
  try { manual = JSON.parse(fs.readFileSync("data/manual.json", "utf8")).items || []; } catch (e) { console.log("manual.json absent ou illisible"); }
  const seen = new Set();
  const all = rows.filter(isExpo).map(normalize).filter((e) => e.title && e.end && keepVenue(e.venue)).concat(manual.filter((e) => e.title && e.end && new Date(e.end) >= new Date(today)));
  const items = all.filter((e) => { const k = e.title.toLowerCase() + "|" + e.venue.toLowerCase(); if (seen.has(k)) return false; seen.add(k); return true; });
  if (!items.length) throw new Error("Aucune exposition trouvée : vérifier les champs dans scripts/update.js");
  fs.mkdirSync("data", { recursive: true });
  fs.writeFileSync("data/expos.json", JSON.stringify({ updatedAt: new Date().toISOString(), items }, null, 1));
  console.log(items.length + " expositions (" + manual.length + " manuelles)");
})().catch((e) => { console.error(e); process.exit(1); });
