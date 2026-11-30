// ============================================================
// cardio.js: bekende sporten, teksten voor de lijsten en (optionele) rondes
//
// Je mag elke beweging zelf intypen. Voor bekende sporten weten we
// welk icoon erbij hoort en hoe we het "aantal" per ronde noemen
// (sprongen, treden, reps…). Onbekende bewegingen krijgen een algemeen icoon.
//
// Rondes zijn optioneel. Een ronde = tijd (min:sec) + aantal.
// Voorbeeld touwspringen: 5 rondes van 1:00 met 120 sprongen.
// ============================================================

const sportInfo = {
  Hardlopen:    { icoon: "lopen", km: true,  aantal: "meter" },
  Fietsen:      { icoon: "fiets", km: true,  aantal: "aantal" },
  Wandelen:     { icoon: "wandelen", km: true,  aantal: "aantal" },
  Zwemmen:      { icoon: "water", km: true,  aantal: "banen",    tellen: true },
  Traplopen:    { icoon: "trap", km: false, aantal: "treden",   tellen: true },
  Touwspringen: { icoon: "touw", km: false, aantal: "sprongen", tellen: true },
  HYROX:        { icoon: "bliksem", km: true,  aantal: "reps" },
  Padel:        { icoon: "racket", km: false, aantal: "games" },
  CrossFit:     { icoon: "halter", km: false, aantal: "reps" },
  Yoga:         { icoon: "activiteit", km: false, aantal: "aantal" },
  Dansen:       { icoon: "activiteit", km: false, aantal: "aantal" },
  Krachttraining: { icoon: "halter", km: false, aantal: "reps" },
  Tennis:       { icoon: "racket", km: false, aantal: "games" },
  Voetbal:      { icoon: "activiteit", km: true,  aantal: "aantal" },
  Anders:       { icoon: "activiteit", km: true,  aantal: "aantal" }
};

// Hoofdletters maken niet uit: "wandelen" = "Wandelen"
function infoVoor(type) {
  const sleutel = Object.keys(sportInfo).find(k => k.toLowerCase() === String(type || "").trim().toLowerCase());
  return sleutel ? sportInfo[sleutel] : { icoon: sportIkoonNaam(type), km: true, aantal: "aantal" };
}

// "1:05" uit 65 seconden
function tijdTekst(seconden) {
  const m = Math.floor(seconden / 60);
  const s = seconden % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

// Eén regel tekst voor een cardio-item (gebruikt in de lijsten).
// Minuten zijn optioneel: "Traplopen — 300 treden" kan ook.
function cardioTekst(c) {
  const info = infoVoor(c.type);
  const hoofd = [];
  if (c.minuten) hoofd.push(`${c.minuten} min`);
  if (c.km) hoofd.push(`${c.km} km`);
  const delen = hoofd.length ? [hoofd.join(", ")] : [];
  if (c.rondes && c.rondes.length) {
    const totaalAantal = c.rondes.reduce((som, r) => som + (r.aantal || 0), 0);
    delen.push(`${c.rondes.length} ${c.rondes.length === 1 ? "ronde" : "rondes"}`);
    if (totaalAantal) delen.push(`${totaalAantal.toLocaleString("nl-BE")} ${info.aantal}`);
  } else if (c.aantal) {
    delen.push(`${c.aantal.toLocaleString("nl-BE")} ${info.aantal}`);
  }
  return `${c.type}` + (delen.length ? ` — ${delen.join(" · ")}` : "");
}

// Eén regel tekst voor een krachtoefening
function krachtTekst(w) {
  let tekst = `${w.oefening} — ${w.sets}×${w.reps}`;
  if (w.gewicht) tekst += ` @ ${w.gewicht} kg`;
  if (w.minuten) tekst += `, ${w.minuten} min`;
  return tekst;
}

// ===== Rondes (in het beweegformulier, onder "Meer details") =====
const watVeld = document.getElementById("beweeg-wat");
const minutenVeld = document.getElementById("beweeg-minuten");
const rondesKnop = document.getElementById("rondes-knop");
const rondesBlok = document.getElementById("rondes-blok");
const rondesLijst = document.getElementById("rondes-lijst");

// Noemt het "aantal" per ronde naar de sport (sprongen, treden…)
function pasTypeAan() {
  const info = infoVoor(watVeld.value);
  // Telbare sport? Dan een veld "Hoeveel treden?" en is tijd optioneel
  const aantalVak = document.getElementById("beweeg-aantal-vak");
  const aantalVeld = document.getElementById("beweeg-aantal");
  aantalVak.hidden = !info.tellen;
  if (!info.tellen) aantalVeld.value = "";
  document.getElementById("beweeg-aantal-label").textContent = `Hoeveel ${info.aantal}?`;
  aantalVeld.placeholder = info.aantal;
  document.getElementById("beweeg-minuten-label").textContent = info.tellen ? "Hoe lang? (optioneel)" : "Hoe lang?";
  document.getElementById("aantal-kop").textContent = info.aantal.charAt(0).toUpperCase() + info.aantal.slice(1);
  rondesLijst.querySelectorAll(".r-aantal").forEach(veld => { veld.placeholder = info.aantal; });
  vernieuwRondesTotaal();
}
watVeld.addEventListener("input", pasTypeAan);

// ===== Rondes =====
function maakRonde(vorige) {
  const rij = document.createElement("div");
  rij.className = "ronde";
  rij.innerHTML = `
    <span class="ronde-nr"></span>
    <div class="tijd">
      <input type="number" class="r-min" inputmode="numeric" min="0" max="180" placeholder="0" aria-label="Minuten">
      <span>:</span>
      <input type="number" class="r-sec" inputmode="numeric" min="0" max="59" placeholder="00" aria-label="Seconden">
    </div>
    <input type="number" class="r-aantal" inputmode="numeric" min="0" max="100000" aria-label="Aantal">
    <button type="button" class="ronde-wis" aria-label="Ronde verwijderen"><svg class="ik" aria-hidden="true"><use href="#i-kruis"/></svg></button>`;
  rij.querySelector(".r-aantal").placeholder = infoVoor(watVeld.value).aantal;

  // Nieuwe ronde neemt de waarden van de vorige over: sneller invullen
  if (vorige) {
    ["r-min", "r-sec", "r-aantal"].forEach(k => { rij.querySelector("." + k).value = vorige.querySelector("." + k).value; });
  }

  rij.querySelector(".ronde-wis").addEventListener("click", () => {
    rij.remove();
    if (!rondesLijst.children.length) sluitRondes();
    else nummerRondes();
  });
  rij.querySelectorAll("input").forEach(veld => veld.addEventListener("input", vernieuwRondesTotaal));

  rondesLijst.appendChild(rij);
  nummerRondes();
  return rij;
}

function nummerRondes() {
  [...rondesLijst.children].forEach((rij, i) => { rij.querySelector(".ronde-nr").textContent = i + 1; });
  vernieuwRondesTotaal();
}

function openRondes() {
  rondesKnop.hidden = true;
  rondesBlok.hidden = false;
  maakRonde().querySelector(".r-min").focus();
}

function sluitRondes() {
  rondesLijst.innerHTML = "";
  rondesBlok.hidden = true;
  rondesKnop.hidden = false;
  vernieuwRondesTotaal();
}

rondesKnop.addEventListener("click", openRondes);
document.getElementById("rondes-weg").addEventListener("click", sluitRondes);
document.getElementById("ronde-erbij").addEventListener("click", () => {
  const nieuw = maakRonde(rondesLijst.lastElementChild);
  nieuw.querySelector(".r-aantal").focus();
});

// Leest de ingevulde rondes uit (lege rondes tellen niet mee)
function verzamelRondes() {
  return [...rondesLijst.children].map(rij => {
    const min = parseInt(rij.querySelector(".r-min").value) || 0;
    const sec = Math.min(59, parseInt(rij.querySelector(".r-sec").value) || 0);
    return { seconden: min * 60 + sec, aantal: parseInt(rij.querySelector(".r-aantal").value) || 0 };
  }).filter(r => r.seconden > 0 || r.aantal > 0);
}

function vernieuwRondesTotaal() {
  const rondes = verzamelRondes();
  const totaalTekst = document.getElementById("rondes-totaal");
  if (!rondes.length) {
    totaalTekst.textContent = "";
    minutenVeld.placeholder = "minuten";
    return;
  }
  const seconden = rondes.reduce((som, r) => som + r.seconden, 0);
  const aantal = rondes.reduce((som, r) => som + r.aantal, 0);
  const delen = [`${rondes.length} ${rondes.length === 1 ? "ronde" : "rondes"}`];
  if (seconden) delen.push(tijdTekst(seconden));
  if (aantal) delen.push(`${aantal.toLocaleString("nl-BE")} ${infoVoor(watVeld.value).aantal}`);
  totaalTekst.textContent = "Totaal: " + delen.join(" · ");
  // Minuten leeg gelaten? Dan rekenen we ze uit de rondes
  minutenVeld.placeholder = seconden ? `minuten (auto: ${Math.max(1, Math.round(seconden / 60))})` : "minuten";
}

pasTypeAan();
