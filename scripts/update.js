// Récupère les expositions en cours à Paris (API ouverte de la Ville de Paris),
// ne garde que les musées / galeries / fondations, ajoute data/manual.json
// (grands musées suivis à la main) et écrit data/expos.json.
const fs = require("fs");
const BASE = "https://opendata.paris.fr/api/explore/v2.1/catalog/datasets/que-faire-a-paris-/records";
const clean = (s) => String(s || "").replace(/<[^>]*>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
const NOT_EXPO = /visites?\b|ateliers?\b|dans[ée]e\b|^parcours\b|visite guid|visite comment|visite nocturne|visite conf|projection|concert|conf[ée]rence|spectacle|atelier (enfant|famille|d.[ée]criture|de)|march[ée]|rencontre avec|d[ée]dicace|lecture|soir[ée]e|\bbal\b|brunch|stage |cin[ée]ma/i;
const isExpo = (r) => /expo/.test([r.category, r.qfap_tags, r.tags, r.title].flat().join(" ").toLowerCase()) && !NOT_EXPO.test(String(r.title || ""));
// Lieux écartés : bibliothèques, mairies, centres d'animation, espaces publics, santé...
const DROP = /parvis|biblioth|m[ée]diath|mairie|ehpad|aphp|h[ôo]pital|paris anim|socioculturel|square|^place |parc |jardin|piscine|canal|fa[çc]ades|[ée]glise|chapelle|temple|[ée]cole|lyc[ée]e|universit|march[ée]|gymnase|conservatoire|^\d+ |^\d+,? |rue |boulevard|blvd/i;
// Lieux gardés : musées, galeries, fondations, centres d'art...
const KEEP = /mus[ée]e|galerie|gallery|fondation|palais|collection|bourse (de|du) commerce|maison europ|cit[ée] de l|cit[ée] internationale|centre culturel|centre d.art|lafayette|jeu de paume|monnaie|conciergerie|orangerie|pompidou|arts d[ée]coratifs|institut|atelier|fluctuart|korner|cartier|hôtel de|h[ôo]tel de/i;
const keepVenue = (v) => !!v && !DROP.test(v) && KEEP.test(v);
const ALIAS = [[/^bourse (de|du) commerce.*/i, "Bourse de Commerce — Pinault Collection"], [/.*ancienne fondation cartier.*/i, "Ancienne Fondation Cartier"]];
const ALIAS2 = [[/^institut su[ée]dois$/i, "Institut suédois"], [/^mus[ée]e de la lib[ée]ration de paris.*/i, "Musée de la Libération de Paris"]];
const normVenue = (v) => { for (const [re, to] of ALIAS.concat(ALIAS2)) if (re.test(v)) return to; return v; };
// Titres : retire les préfixes « Exposition » et les suffixes « à la <lieu> » que l'API ajoute parfois.
const cleanTitle = (t) => t
  .replace(/^expositions?\s*:\s*/i, "")
  .replace(/^expositions?\s+(de |du |des |d[’'])\s*/i, "")
  .replace(/^[Ee]xpositions?\s+(?=[A-ZÀ-Ý«"“])/, "")
  .replace(/\s+(à|au|aux)\s+(la |l[’']|le |les )?(Cité|SLOW|[Mm]usée|Fondation|[Gg]alerie)(?=\s|$).*$/, "")
  .replace(/\s+/g, " ").trim();
// Écartés : enfants, permanent, promos, doublons connus.
const EXCLUDE = /pok[ée]mon|mon petit carnavalet|exposition permanente|et si entrer dans une galerie/i;
const EXCLUDE_ID = new Set(["127436"]);
function normalize(r) {
  const end = r.date_end ? new Date(r.date_end) : null;
  const start = r.date_start ? new Date(r.date_start) : null;
  return {
    id: String(r.id || r.event_id || r.url || r.title),
    title: cleanTitle(clean(r.title)), teaser: clean(r.lead_text), venue: normVenue(clean(r.address_name)),
    address: clean([r.address_street, r.address_zipcode, r.address_city].filter(Boolean).join(" ")),
    start: start && !isNaN(start) ? start.toISOString() : null,
    end: end && !isNaN(end) ? end.toISOString() : null,
    image: r.cover_url || null, price: clean(r.price_detail),
    free: /gratuit/.test(String(r.price_type || "").toLowerCase()),
    url: r.url || r.access_link || null,
  };
}
// Pour les expos suivies à la main : lit la page officielle (image et description de partage)
// une seule fois, puis réutilise le résultat déjà enregistré.
async function enrichManual(manual) {
  let prev = [];
  try { prev = JSON.parse(fs.readFileSync("data/expos.json", "utf8")).items || []; } catch (e) {}
  const old = new Map(prev.map((e) => [e.id, e]));
  for (const e of manual) {
    const p = old.get(e.id);
    if (p && p.image && !e.image) e.image = p.image;
    if (p && p.teaser && !e.teaser) e.teaser = p.teaser;
    if ((e.image && e.teaser) || !e.url || !/^https:/.test(e.url)) continue;
    try {
      const r = await fetch(e.url, { headers: { "user-agent": "Mozilla/5.0 (compatible; expos-perso/1.0)", accept: "text/html" }, redirect: "follow", signal: AbortSignal.timeout(12000) });
      if (!r.ok) { console.log("HTTP " + r.status + " " + e.url); continue; }
      const html = (await r.text()).slice(0, 500000);
      const tags = html.match(/<meta\b[^>]*>/gi) || [];
      const get = (n) => { for (const t of tags) { if (new RegExp("(property|name)=[\"']" + n + "[\"']", "i").test(t)) { const c = t.match(/content=(["'])([\s\S]*?)\1/i); if (c) return c[2]; } } return ""; };
      const img = get("og:image") || get("twitter:image");
      if (img && !e.image) { try { e.image = new URL(img.replace(/&amp;/g, "&"), e.url).href; } catch (x) {} }
      const desc = clean(get("og:description") || get("description")).replace(/&amp;/g, "&").replace(/&#39;|&rsquo;/g, "’").replace(/&quot;/g, "");
      if (desc && !e.teaser) e.teaser = desc.slice(0, 280);
      console.log((e.image ? "img " : "pas d'img ") + e.title);
    } catch (x) { console.log("échec " + e.url + " : " + x.message); }
  }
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
  await enrichManual(manual);
  const seen = new Set();
  const all = rows.filter(isExpo).map(normalize).filter((e) => e.title && e.end && keepVenue(e.venue) && !EXCLUDE.test(e.title) && !EXCLUDE_ID.has(e.id) && !(e.start && e.start.slice(0, 10) === e.end.slice(0, 10))).concat(manual.filter((e) => e.title && e.end && new Date(e.end) >= new Date(today)));
  const items = all.filter((e) => { const k = e.title.toLowerCase() + "|" + e.venue.toLowerCase(); if (seen.has(k)) return false; seen.add(k); return true; });
  if (!items.length) throw new Error("Aucune exposition trouvée : vérifier les champs dans scripts/update.js");
  // coordonnées GPS (pour l'itinéraire Citymapper), gardées en cache dans expos.json
  const GEO = [[/louvre/i, 48.8606, 2.3376], [/louis vuitton/i, 48.8766, 2.2634], [/mus[ée]e de l.homme/i, 48.8626, 2.2877], [/cit[ée] internationale des arts/i, 48.8545, 2.3578]];
  const okAddr = (a) => /\d|\b(rue|avenue|place|quai|boulevard|bd|cours|esplanade|parvis|passage|all[ée]e|port)\b/i.test(String(a || "").replace(/75\d{3}/g, ""));
  const prev = {};
  try { for (const o of JSON.parse(fs.readFileSync("data/expos.json", "utf8")).items) if (o.lat && okAddr(o.address)) prev[o.address] = [o.lat, o.lng]; } catch (e) {}
  for (const e of items) {
    const g = GEO.find((x) => x[0].test(e.venue || ""));
    if (g) { e.lat = g[1]; e.lng = g[2]; continue; }
    const key = e.address;
    if (!key || !okAddr(key)) { delete e.lat; delete e.lng; continue; }
    if (prev[key]) { e.lat = prev[key][0]; e.lng = prev[key][1]; continue; }
    try {
      const q = /paris|75\d{3}/i.test(key) ? key : key + " Paris";
      const r = await fetch("https://api-adresse.data.gouv.fr/search/?limit=1&q=" + encodeURIComponent(q));
      const f = r.ok ? ((await r.json()).features || [])[0] : null;
      if (f && f.properties.score >= 0.6) {
        const lng = f.geometry.coordinates[0], lat = f.geometry.coordinates[1];
        if (lat > 48.8 && lat < 48.92 && lng > 2.22 && lng < 2.47) { e.lat = +lat.toFixed(5); e.lng = +lng.toFixed(5); prev[key] = [e.lat, e.lng]; }
      }
    } catch (x) {}
  }
  console.log(items.filter((e) => e.lat).length + "/" + items.length + " expositions géolocalisées");
  fs.mkdirSync("data", { recursive: true });
  fs.writeFileSync("data/expos.json", JSON.stringify({ updatedAt: new Date().toISOString(), items }, null, 1));
  console.log(items.length + " expositions (" + manual.length + " manuelles)");
})().catch((e) => { console.error(e); process.exit(1); });
