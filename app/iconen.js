// ============================================================
// iconen.js — één strakke set lijn-iconen (i.p.v. emoji)
//
// Gebruik in HTML:  <svg class="ik"><use href="#i-huis"/></svg>
// Gebruik in JS:    ikoon("huis")  -> geeft die SVG als tekst terug
// Alle iconen: 24×24, lijn 2px, kleur = de tekstkleur (currentColor).
// Stijl geïnspireerd op open-source lijn-iconen (zoals Lucide).
// ============================================================

const ICOON_PADEN = {
  huis: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  kalender: '<rect x="3" y="4.5" width="18" height="16.5" rx="2.5"/><path d="M16 2.5v4M8 2.5v4M3 10h18"/>',
  grafiek: '<path d="M3 3v18h18"/><path d="m7 14 4-4 3 3 6-7"/>',
  bel: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
  persoon: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  personen: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M18.5 20a6.5 6.5 0 0 0-3-5.5"/>',
  vink: '<path d="M20 6 9 17l-5-5"/>',
  kruis: '<path d="M18 6 6 18M6 6l12 12"/>',
  vlam: '<path d="M12 22a7 7 0 0 0 7-7c0-3-2-5.5-3.5-7-.5 2-1.5 3-3 3.5C13 8 12 5 9.5 2.5 9 6 5 9 5 15a7 7 0 0 0 7 7z"/>',
  doel: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',
  medaille: '<circle cx="12" cy="9" r="6"/><path d="m8.5 13.8-1.5 7.7 5-3 5 3-1.5-7.7"/>',
  schild: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
  kaart: '<path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3z"/><path d="M9 3v15M15 6v15"/>',
  klok: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  wolk: '<path d="M17.5 19H8a6 6 0 1 1 5.7-8h1.8a4 4 0 0 1 2 8z"/>',
  slot: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  bericht: '<path d="M21 15a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  hart: '<path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7z"/>',
  activiteit: '<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',
  halter: '<path d="M6.5 6.5v11M17.5 6.5v11M3 9.5v5M21 9.5v5M6.5 12h11"/>',
  fiets: '<circle cx="5.5" cy="17" r="3.5"/><circle cx="18.5" cy="17" r="3.5"/><path d="M5.5 17 9 9h6l3.5 8M9 9 7.5 6H5M15 9l-3 8"/>',
  wandelen: '<circle cx="13" cy="4" r="1.8"/><path d="m9.5 21 2.5-6 2.5 2.5V21M10 9.5 13 8l2.5 3.5L18 12M13 8l-1 5.5-3 1.5"/>',
  lopen: '<circle cx="15" cy="4" r="1.8"/><path d="M5 21l3.5-5.5 3.5 1.5 1-4.5M13 12.5 15.5 15l3-1M8 9l3.5-2 3.5 2 1.5 3"/>',
  water: '<path d="M2 7c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0M2 12c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0M2 17c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/>',
  trap: '<path d="M3 21h5v-5h5v-5h5V6h3"/>',
  touw: '<path d="M6 3v6M18 3v6"/><path d="M6 9c0 8 12 8 12 0"/>',
  racket: '<circle cx="9.5" cy="9.5" r="6"/><path d="m14 14 6.5 6.5M7 7.5l5 5M12 7.5l-5 5"/>',
  bliksem: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
  ster: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
  sparkle: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>',
  download: '<path d="M12 3v12m-5-5 5 5 5-5"/><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/>',
  pijlRechts: '<path d="M5 12h14m-6-6 6 6-6 6"/>',
  chevron: '<path d="m9 6 6 6-6 6"/>',
  meer: '<circle cx="5" cy="12" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="19" cy="12" r="1.3"/>',
  diamant: '<path d="M6 3h12l4 6-10 12L2 9z"/><path d="M2 9h20M12 21 8 9l2-6M12 21l4-12-2-6"/>',
  weegschaal: '<path d="M12 3v18M7 21h10M5 7h14"/><path d="m5 7-3 7a3.5 3.5 0 0 0 6 0zM19 7l-3 7a3.5 3.5 0 0 0 6 0z"/>',
  cadeau: '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13M5 12v8a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-8M12 8S11 3 8 3a2.5 2.5 0 0 0 0 5M12 8s1-5 4-5a2.5 2.5 0 0 1 0 5"/>',
  verstuur: '<path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/>',
  telefoon: '<rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M11 18h2"/>',
  feest: '<path d="M4 20 9 5l10 10z"/><path d="M14 4V2M18 8h2M17 5l1.5-1.5M10 10l4 4"/>',
  zon: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  zandloper: '<path d="M6 2h12M6 22h12M7 2c0 5 10 6 10 10S7 17 7 22M17 2c0 5-10 6-10 10s10 5 10 10"/>',
};

// SVG-sprite één keer in de pagina zetten
(function zetIconenKlaar() {
  const ns = "http://www.w3.org/2000/svg";
  const sprite = document.createElementNS(ns, "svg");
  sprite.setAttribute("aria-hidden", "true");
  sprite.style.display = "none";
  sprite.innerHTML = Object.entries(ICOON_PADEN)
    .map(([naam, pad]) => `<symbol id="i-${naam}" viewBox="0 0 24 24">${pad}</symbol>`).join("");
  document.body.prepend(sprite);
})();

function ikoon(naam, klasse = "") {
  return `<svg class="ik ${klasse}" aria-hidden="true"><use href="#i-${naam}"/></svg>`;
}

// Welk icoon hoort bij welke sport/beweging? (vrije tekst, dus op trefwoorden)
function sportIkoonNaam(sport) {
  const s = String(sport || "").toLowerCase();
  if (/wandel|stap|hike|nordic/.test(s)) return "wandelen";
  if (/fiets|bike|spinning|mountain/.test(s)) return "fiets";
  if (/loop|run|jog|hardlo/.test(s)) return "lopen";
  if (/zwem|swim|aqua/.test(s)) return "water";
  if (/trap/.test(s)) return "trap";
  if (/touw/.test(s)) return "touw";
  if (/padel|tennis|squash|badminton|pingpong/.test(s)) return "racket";
  if (/kracht|squat|bench|deadlift|fitness|gym|halter|push|pull|plank|crossfit|hyrox/.test(s)) return "halter";
  return "activiteit";
}
