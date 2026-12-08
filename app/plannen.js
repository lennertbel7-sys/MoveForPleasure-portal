// ============================================================
// plannen.js — een plan om je doel te halen
//
// Kant-en-klare plannen van 4 tot 8 weken. Elke week weet je precies
// wat je doet. Gratis volg je één plan tegelijk.
//
// Zo blijft het motiverend:
//  - elke beweegdag telt mee (je hoeft niet precies het plan te volgen);
//  - elke gehaalde week wordt gevierd;
//  - een week gemist? Geen straf: je herhaalt hem gewoon;
//  - op Vandaag zie je meteen wat je vandaag kan doen.
//
// Bewaard in je profiel (dus ook op je andere toestellen):
//   profiel.plan = { id, start: "maandag als 2026-12-07", gevierd: [1, 2], klaar: false }
// Gebruikt: profiel, bewaarProfiel, weekdoel, bewaarWeekdoel (data.js),
//           maandagVan, actieveDagen, vulWeekVoor (planning.js), ikoon
// ============================================================

const PLANNEN = [
  {
    id: "5km", naam: "Van 0 naar 5 km", icoon: "lopen", sport: "Hardlopen",
    voor: "Je wil leren lopen, ook als je nu nog geen minuut volhoudt.",
    finish: "Je loopt 30 minuten aan één stuk. Dat is ongeveer 5 km.",
    weken: [
      { sessies: 3, minuten: 25, wat: "8× 1 min lopen, 1½ min wandelen", tip: "Langzaam is perfect. Kan je nog praten tijdens het lopen? Dan zit je goed." },
      { sessies: 3, minuten: 25, wat: "6× 2 min lopen, 1 min wandelen", tip: "Week 1 zit erin. Je lichaam went er al aan, ook als het nog niet zo voelt." },
      { sessies: 3, minuten: 25, wat: "5× 3 min lopen, 1 min wandelen", tip: "Drie minuten aan een stuk: twee weken geleden was dat nog ver weg." },
      { sessies: 3, minuten: 30, wat: "4× 5 min lopen, 1 min wandelen", tip: "Halfweg! Vanaf nu zie je het verschil echt." },
      { sessies: 3, minuten: 30, wat: "3× 8 min lopen, 1 min wandelen", tip: "Zwaar moment? Dat is normaal in week 5. Vertraag gerust: wandelen mag altijd." },
      { sessies: 3, minuten: 30, wat: "2× 12 min lopen, 2 min wandelen", tip: "Je loopt nu al bijna een half uur. Wees trots op jezelf." },
      { sessies: 3, minuten: 30, wat: "20 min lopen zonder stoppen", tip: "Twintig minuten aan een stuk. Je bent een loper." },
      { sessies: 3, minuten: 35, wat: "25 tot 30 min lopen: je 5 km", tip: "De laatste week. Geniet ervan, de finish ligt voor je." },
    ],
  },
  {
    id: "wandelen", naam: "Elke dag een wandeling", icoon: "wandelen", sport: "Wandelen",
    voor: "Je wil een vaste gewoonte, zonder dat het zwaar wordt.",
    finish: "Wandelen hoort elke dag bij je leven.",
    weken: [
      { sessies: 4, minuten: 15, wat: "15 min wandelen", tip: "Kies een vast moment, bv. na het eten. Dan hoef je er niet over na te denken." },
      { sessies: 5, minuten: 20, wat: "20 min wandelen", tip: "Neem eens een andere route. Nieuwe straten maken het leuker." },
      { sessies: 6, minuten: 25, wat: "25 min wandelen", tip: "Vraag iemand mee. Samen wandelen gaat vanzelf." },
      { sessies: 7, minuten: 30, wat: "30 min wandelen", tip: "Elke dag! Na deze week is het een gewoonte die blijft." },
    ],
  },
  {
    id: "sterker", naam: "Sterker in 6 weken", icoon: "halter", sport: "Krachttraining",
    voor: "Je wil sterker worden, thuis en zonder materiaal.",
    finish: "Je doet 3 rondes van je oefeningen en voelt je sterker.",
    weken: [
      { sessies: 2, minuten: 15, wat: "2 rondes: 8 squats, 5 push-ups tegen de muur, 20 s plank", tip: "Rustig en netjes is beter dan snel. Techniek eerst." },
      { sessies: 3, minuten: 15, wat: "2 rondes: 10 squats, 8 push-ups tegen de muur, 25 s plank", tip: "Spierpijn de dag erna? Dat betekent dat je spieren groeien." },
      { sessies: 3, minuten: 20, wat: "3 rondes: 10 squats, 6 push-ups op de knieën, 30 s plank", tip: "Halfweg. Je zal merken dat trappen al makkelijker gaan." },
      { sessies: 3, minuten: 20, wat: "3 rondes: 12 squats, 8 push-ups op de knieën, 10 lunges, 30 s plank", tip: "Een nieuwe oefening erbij. Je kan meer dan je denkt." },
      { sessies: 3, minuten: 25, wat: "3 rondes: 15 squats, 10 push-ups op de knieën, 12 lunges, 40 s plank", tip: "Bijna. Merk je hoe sterk je al geworden bent?" },
      { sessies: 3, minuten: 25, wat: "3 rondes: 15 squats, 5 echte push-ups, 12 lunges, 45 s plank", tip: "De laatste week. Probeer eens een echte push-up: je kan het." },
    ],
  },
  {
    id: "energie", naam: "Meer energie in 4 weken", icoon: "bliksem", sport: "",
    voor: "Je wil je fitter voelen, met beweging die je leuk vindt.",
    finish: "Bewegen geeft je energie in plaats van dat het energie kost.",
    weken: [
      { sessies: 3, minuten: 20, wat: "20 min iets wat je leuk vindt: fietsen, dansen, zwemmen…", tip: "Er bestaat geen verkeerde keuze. Als je het graag doet, hou je het vol." },
      { sessies: 3, minuten: 25, wat: "25 min bewegen, probeer eens iets nieuws", tip: "Nieuw proberen houdt het spannend. Padel? Yoga? Een fietstocht?" },
      { sessies: 4, minuten: 25, wat: "25 min bewegen, één keer met iemand samen", tip: "Samen bewegen geeft dubbel zoveel energie." },
      { sessies: 4, minuten: 30, wat: "30 min bewegen waar je blij van wordt", tip: "Laatste week. Voel je het verschil met vier weken geleden?" },
    ],
  },
];

const plnEl = (id) => document.getElementById(id);
let gekozenPlanId = null; // welk plan staat open in de keuzelijst

// ----- Rekenen -----
function actiefPlan() {
  const p = profiel.plan;
  if (!p || !p.id) return null;
  const plan = p.id === "ai" ? maakAiPlan(p.eigen) : PLANNEN.find(x => x.id === p.id);
  return plan ? { plan, stand: p } : null;
}

// ----- Plan op maat (AI, Edge Function "ai-plan") -----
// Elk lid kan één gratis plan op maat laten maken. Dat bewaren we in
// de tabel ai_plannen; als je het start, komt een kopie in profiel.plan.eigen.
let aiPlan = null;        // het plan op maat van dit lid (of null)
let aiBezig = false;      // wordt er net een gemaakt?
let aiFout = "";
const MAX_BIJSTUREN = 3;  // gratis versie
let aiResterend = MAX_BIJSTUREN; // hoe vaak je je plan nog kan laten bijsturen
let bijsturenOpen = false, bijsturenBezig = false, bijsturenFout = "";

function maakAiPlan(eigen) {
  if (!eigen || !Array.isArray(eigen.weken) || !eigen.weken.length) return null;
  return { ...eigen, id: "ai", icoon: sportIkoonNaam(eigen.sport), sport: eigen.sport === "Anders" ? "" : eigen.sport, opMaat: true };
}

async function laadAiPlan() {
  aiPlan = null;
  if (typeof db === "undefined" || !db || !gebruiker) return;
  const { data } = await db.from("ai_plannen").select("plan, status, bijsturingen").maybeSingle();
  aiPlan = data && data.status === "klaar" ? maakAiPlan(data.plan) : null;
  aiResterend = MAX_BIJSTUREN - (data?.bijsturingen || 0);
  if (!actiefPlan()) tekenPlanKaart();
}

async function vraagAiPlan(doel) {
  aiBezig = true; aiFout = "";
  tekenPlanKaart();
  try {
    const { data: sessie } = await db.auth.getSession();
    const r = await fetch(`${SUPABASE_URL}/functions/v1/ai-plan`, {
      method: "POST",
      headers: { "Content-Type": "application/json", apikey: SUPABASE_KEY, Authorization: `Bearer ${sessie.session.access_token}` },
      body: JSON.stringify({ doel, dagen: weekdoel, niveau: profiel.niveau || "" }),
    });
    const antwoord = await r.json().catch(() => ({}));
    if (!r.ok || !antwoord.plan) throw new Error(antwoord.fout || "Je plan maken lukte nu niet. Probeer het straks opnieuw.");
    aiPlan = maakAiPlan(antwoord.plan);
    if (typeof antwoord.resterend === "number") aiResterend = antwoord.resterend;
    gekozenPlanId = "ai";
  } catch (e) {
    aiFout = navigator.onLine ? e.message : "Geen internet. Probeer het opnieuw als je online bent.";
  } finally {
    aiBezig = false;
    tekenPlanKaart();
  }
}

function plusDagen(datumTekst, dagen) {
  const d = new Date(datumTekst + "T12:00:00");
  d.setDate(d.getDate() + dagen);
  return datumNaarTekst(d);
}

// Welke planweek is het nu? (1 = eerste week; 0 = plan start nog; > aantal = voorbij)
function huidigePlanweek(stand) {
  const nu = new Date(maandagVan(vandaagTekst()) + "T12:00:00");
  const start = new Date(stand.start + "T12:00:00");
  return Math.round((nu - start) / (7 * 86400000)) + 1;
}

// Hoeveel beweegdagen in planweek n?
function beweegdagenInPlanweek(stand, n) {
  const maandag = plusDagen(stand.start, (n - 1) * 7);
  const dagen = actieveDagen();
  let teller = 0;
  for (let i = 0; i < 7; i++) if (dagen.has(plusDagen(maandag, i))) teller++;
  return teller;
}

function weekGehaald(plan, stand, n) {
  return beweegdagenInPlanweek(stand, n) >= plan.weken[n - 1].sessies;
}

// ----- Acties -----
function startPlan(id, volgendeWeek) {
  const plan = id === "ai" ? aiPlan : PLANNEN.find(x => x.id === id);
  if (!plan) return;
  const maandag = maandagVan(vandaagTekst());
  const eigen = id === "ai"
    ? { naam: plan.naam, sport: plan.sport || "Anders", voor: plan.voor, persoonlijk: plan.persoonlijk, finish: plan.finish, weken: plan.weken }
    : undefined;
  bewaarProfiel({ ...profiel, plan: { id, start: volgendeWeek ? plusDagen(maandag, 7) : maandag, gevierd: [], klaar: false, ...(eigen ? { eigen } : {}) } });
  // Je weekritme minstens zo hoog als week 1 van je plan, en je week alvast invullen
  const nodig = plan.weken[0].sessies;
  if (weekdoel < nodig) bewaarWeekdoel(nodig);
  if (typeof vulWeekVoor === "function") vulWeekVoor(plan.sport || favorieteSport());
  gekozenPlanId = null;
  vernieuwAlles();
  toonViering(plan.icoon, `Je plan is gestart!`,
    volgendeWeek
      ? `"${plan.naam}" begint maandag. Je week staat al in je planning. Klein beginnen, stap voor stap.`
      : `"${plan.naam}": week 1 staat klaar in je planning. Klein beginnen, stap voor stap. Wij moedigen je aan.`);
}

function stopPlan() {
  if (!confirm("Wil je stoppen met dit plan? Je beweging blijft gewoon bewaard.")) return;
  const { plan, stand } = actiefPlan();
  const voltooid = stand.klaar;
  bewaarProfiel({ ...profiel, plan: null });
  vernieuwAlles();
  toonToast(voltooid ? "Klaar voor iets nieuws. Kies je volgende plan." : `Gestopt met "${plan.naam}". Je kan altijd opnieuw beginnen.`);
}

// Week gemist? Dan schuift je plan een week op: je doet die week gewoon opnieuw.
function herhaalWeek() {
  const { stand } = actiefPlan();
  bewaarProfiel({ ...profiel, plan: { ...stand, start: plusDagen(stand.start, 7) } });
  vernieuwAlles();
  toonToast("Geen probleem. Deze week doe je die week gewoon opnieuw.");
}

// Na een log (app.js, vierResultaat): week gehaald of plan voltooid? Dan vieren we dat.
function planViering() {
  const actief = actiefPlan();
  if (!actief) return null;
  const { plan, stand } = actief;
  const n = huidigePlanweek(stand);
  if (n < 1 || n > plan.weken.length) return null;
  if ((stand.gevierd || []).includes(n) || !weekGehaald(plan, stand, n)) return null;
  const laatste = n === plan.weken.length;
  const gehaald = plan.weken.filter((_, i) => i + 1 === n || (stand.gevierd || []).includes(i + 1)).length;
  bewaarProfiel({ ...profiel, plan: { ...stand, gevierd: [...(stand.gevierd || []), n], klaar: laatste || stand.klaar } });
  if (laatste) {
    return { icoon: "medaille", titel: "Plan voltooid!",
      tekst: `Je haalde "${plan.naam}". ${plan.finish} ${gehaald} van de ${plan.weken.length} weken gehaald: wat een prestatie.` };
  }
  const nog = plan.weken.length - n;
  return { icoon: "doel", titel: `Week ${n} van je plan: gehaald!`,
    tekst: `${nog === 1 ? "Nog één week" : `Nog ${nog} weken`} tot je finish. Volgende week: ${plan.weken[n].wat.toLowerCase()}.` };
}

// ----- Tekenen: Planning-scherm -----
function tekenPlanKaart() {
  const vak = plnEl("plan-kaart");
  if (!vak) return;
  vak.innerHTML = "";
  const actief = actiefPlan();
  if (!actief) return tekenPlanKeuze(vak);

  const { plan, stand } = actief;
  const n = huidigePlanweek(stand);
  const totaal = plan.weken.length;

  // Kop: icoon, naam, welke week
  const kop = document.createElement("div");
  kop.className = "plan-kop";
  kop.innerHTML = `<span class="plan-icoon">${ikoon(plan.icoon)}</span><div><strong></strong><small></small></div>`;
  kop.querySelector("strong").textContent = plan.naam;
  kop.querySelector("small").textContent =
    n < 1 ? `Start maandag ${leesbareDatum(stand.start).split(" ")[1]}`
    : n > totaal ? "Afgelopen"
    : `Week ${n} van ${totaal}`;
  vak.appendChild(kop);

  // Voortgang: één blokje per week
  vak.appendChild(maakWekenBalk(plan, stand, n));

  // Plan op maat: de persoonlijke boodschap blijft de eerste week staan
  if (plan.persoonlijk && n <= 1) {
    const brief = document.createElement("p");
    brief.className = "plan-persoonlijk";
    brief.textContent = plan.persoonlijk;
    vak.appendChild(brief);
  }

  if (n > totaal) return tekenPlanAfgelopen(vak, plan, stand);

  if (n < 1) {
    const p = document.createElement("p");
    p.className = "plan-peptalk";
    p.textContent = `Je plan begint maandag met: ${plan.weken[0].wat.toLowerCase()}. Zin om al te oefenen? Elke beweging is meegenomen.`;
    vak.appendChild(p);
  } else {
    // Vorige week niet gehaald en deze week nog niets? Biedt aan om te herhalen.
    if (n > 1 && !weekGehaald(plan, stand, n - 1) && beweegdagenInPlanweek(stand, n) === 0) {
      const hint = document.createElement("div");
      hint.className = "plan-herhaal";
      const t = document.createElement("p");
      t.textContent = `Week ${n - 1} lukte niet helemaal. Dat overkomt iedereen. Wil je die week gewoon opnieuw doen?`;
      const knop = document.createElement("button");
      knop.type = "button";
      knop.className = "knop-klein-app";
      knop.textContent = `Week ${n - 1} herhalen`;
      knop.onclick = herhaalWeek;
      hint.append(t, knop);
      vak.appendChild(hint);
    }
    vak.appendChild(maakDezeWeek(plan, stand, n));
  }

  // Plan op maat: laten bijsturen door Claude
  if (plan.opMaat) vak.appendChild(maakBijsturenBlok());

  // Onderaan: in je planning zetten + stoppen
  const acties = document.createElement("div");
  acties.className = "plan-acties";
  const inPlanning = document.createElement("button");
  inPlanning.type = "button";
  inPlanning.className = "knop-klein-app";
  inPlanning.innerHTML = ikoon("kalender") + "Zet in mijn weekplanning";
  inPlanning.onclick = () => {
    const week = plan.weken[Math.max(0, Math.min(n, totaal) - 1)];
    if (weekdoel < week.sessies) bewaarWeekdoel(week.sessies);
    const erbij = vulWeekVoor(plan.sport || favorieteSport());
    toonToast(erbij.length ? "Je plan staat in je weekplanning." : "Je weekplanning heeft al genoeg beweegdagen.");
  };
  const stop = document.createElement("button");
  stop.type = "button";
  stop.className = "link-knop plan-stop";
  stop.textContent = "Stoppen met dit plan";
  stop.onclick = stopPlan;
  acties.append(inPlanning, stop);
  vak.appendChild(acties);
}

function maakWekenBalk(plan, stand, n) {
  const balk = document.createElement("div");
  balk.className = "plan-weken";
  balk.setAttribute("role", "img");
  let gehaald = 0;
  plan.weken.forEach((_, i) => {
    const w = i + 1;
    const blok = document.createElement("span");
    let soort = "later";
    if (w < n) soort = weekGehaald(plan, stand, w) ? "gehaald" : "gemist";
    else if (w === n) soort = weekGehaald(plan, stand, w) ? "gehaald" : "nu";
    if (soort === "gehaald") gehaald++;
    blok.className = "plan-week " + soort;
    balk.appendChild(blok);
  });
  balk.setAttribute("aria-label", `${gehaald} van ${plan.weken.length} weken gehaald`);
  return balk;
}

function maakDezeWeek(plan, stand, n) {
  const week = plan.weken[n - 1];
  const gedaan = beweegdagenInPlanweek(stand, n);
  const doos = document.createElement("div");
  doos.className = "plan-deze-week";

  const label = document.createElement("span");
  label.className = "plan-label";
  label.textContent = "Deze week";
  const wat = document.createElement("p");
  wat.className = "plan-wat";
  wat.textContent = week.wat;
  const duur = document.createElement("small");
  duur.className = "gedempt";
  duur.textContent = `${week.sessies} keer deze week · ongeveer ${week.minuten} min per keer`;

  // Bolletjes: één per sessie deze week
  const bollen = document.createElement("div");
  bollen.className = "plan-bollen";
  for (let i = 0; i < week.sessies; i++) {
    const b = document.createElement("i");
    if (i < gedaan) { b.className = "gedaan"; b.innerHTML = ikoon("vink"); }
    bollen.appendChild(b);
  }
  const stand2 = document.createElement("p");
  stand2.className = "plan-stand";
  const nog = week.sessies - gedaan;
  stand2.textContent = nog <= 0
    ? "Week gehaald! Alles wat je nu nog doet is bonus."
    : gedaan === 0
      ? `Nog ${week.sessies} keer deze week. De eerste is de belangrijkste.`
      : `${gedaan} van ${week.sessies} gedaan. Nog ${nog} te gaan.`;
  if (nog <= 0) stand2.classList.add("klaar");

  const tip = document.createElement("p");
  tip.className = "plan-peptalk";
  tip.textContent = week.tip;

  doos.append(label, wat, duur, bollen, stand2, tip);
  return doos;
}

function tekenPlanAfgelopen(vak, plan, stand) {
  const gehaald = plan.weken.filter((_, i) => weekGehaald(plan, stand, i + 1)).length;
  const p = document.createElement("p");
  p.className = "plan-peptalk";
  p.textContent = stand.klaar
    ? `Je haalde dit plan, met ${gehaald} van de ${plan.weken.length} weken gehaald. ${plan.finish}`
    : `Het plan is voorbij. Je haalde ${gehaald} van de ${plan.weken.length} weken, en elke week telt. Opnieuw proberen of iets anders kiezen?`;
  const knop = document.createElement("button");
  knop.type = "button";
  knop.className = "plan-start";
  knop.textContent = "Kies een nieuw plan";
  knop.onclick = () => { bewaarProfiel({ ...profiel, plan: null }); vernieuwAlles(); };
  vak.append(p, knop);
}

// Nog geen plan: de keuzelijst
function tekenPlanKeuze(vak) {
  const intro = document.createElement("p");
  intro.className = "gedempt";
  intro.textContent = "Kies een plan en weet elke week precies wat je doet. Klein beginnen, stap voor stap naar je doel.";
  vak.appendChild(intro);

  vak.appendChild(maakAiBlok());

  const lijst = document.createElement("div");
  lijst.className = "plan-lijst";
  const alle = aiPlan ? [aiPlan, ...aanbevolenPlannen()] : aanbevolenPlannen();
  alle.forEach(plan => {
    const open = gekozenPlanId === plan.id;
    const kaart = document.createElement("div");
    kaart.className = "plan-optie" + (open ? " open" : "");
    const knop = document.createElement("button");
    knop.type = "button";
    knop.className = "plan-optie-kop";
    knop.setAttribute("aria-expanded", open);
    const perWeek = [...new Set(plan.weken.map(w => w.sessies))];
    knop.innerHTML = `<span class="plan-icoon">${ikoon(plan.icoon)}</span><span class="plan-optie-tekst"><strong></strong><small></small></span>${ikoon("chevron", "plan-pijl")}`;
    knop.querySelector("strong").textContent = plan.naam;
    knop.querySelector("small").textContent = (plan.opMaat ? "Jouw plan op maat · " : "") +
      `${plan.weken.length} weken · ${perWeek.length > 1 ? `${perWeek[0]} tot ${perWeek[perWeek.length - 1]}` : perWeek[0]}× per week`;
    knop.onclick = () => { gekozenPlanId = open ? null : plan.id; tekenPlanKaart(); };
    kaart.appendChild(knop);

    if (open) {
      const detail = document.createElement("div");
      detail.className = "plan-detail";
      const voor = document.createElement("p");
      voor.textContent = plan.voor;
      if (plan.persoonlijk) {
        const brief = document.createElement("p");
        brief.className = "plan-persoonlijk";
        brief.textContent = plan.persoonlijk;
        detail.appendChild(brief);
      }
      const finish = document.createElement("p");
      finish.className = "plan-finish";
      finish.innerHTML = ikoon("doel");
      finish.append(`Aan de finish: ${plan.finish.charAt(0).toLowerCase()}${plan.finish.slice(1)}`);
      const weken = document.createElement("ol");
      weken.className = "plan-weekoverzicht";
      plan.weken.forEach((w, i) => {
        const li = document.createElement("li");
        li.innerHTML = `<span>Week ${i + 1}</span><span class="plan-week-wat"></span>`;
        li.lastChild.textContent = w.wat;
        if (perWeek.length > 1) {
          const keer = document.createElement("small");
          keer.textContent = `${w.sessies}× per week`;
          li.lastChild.appendChild(keer);
        }
        weken.appendChild(li);
      });
      const vandaagDagNr = (new Date().getDay() + 6) % 7; // 0 = maandag
      const start = document.createElement("button");
      start.type = "button";
      start.className = "plan-start";
      start.textContent = "Start deze week";
      start.onclick = () => startPlan(plan.id, false);
      detail.append(voor, finish, weken, start);
      if (plan.opMaat) detail.appendChild(maakBijsturenBlok());
      // Al donderdag of later? Dan is volgende maandag starten misschien fijner.
      if (vandaagDagNr >= 3) {
        const later = document.createElement("button");
        later.type = "button";
        later.className = "link-knop plan-later";
        later.textContent = "Liever maandag starten";
        later.onclick = () => startPlan(plan.id, true);
        detail.appendChild(later);
      }
      kaart.appendChild(detail);
    }
    lijst.appendChild(kaart);
  });
  vak.appendChild(lijst);

  const pro = document.createElement("p");
  pro.className = "gedempt klein-uitleg plan-pro";
  pro.textContent = "Gratis volg je één plan tegelijk. Met Pro straks meerdere plannen, en een plan dat zich aanpast als je een week mist. ";
  const meer = document.createElement("button");
  meer.type = "button";
  meer.className = "link-knop pro-open";
  meer.textContent = "Meer over Pro";
  meer.onclick = () => typeof openPro === "function" && openPro();
  pro.appendChild(meer);
  vak.appendChild(pro);
}

// ----- Bijsturen: Claude past je plan aan (gratis max 3 keer) -----
async function stuurPlanBij(wens) {
  bijsturenBezig = true; bijsturenFout = "";
  tekenPlanKaart();
  try {
    const { data: sessie } = await db.auth.getSession();
    const r = await fetch(`${SUPABASE_URL}/functions/v1/ai-plan`, {
      method: "POST",
      headers: { "Content-Type": "application/json", apikey: SUPABASE_KEY, Authorization: `Bearer ${sessie.session.access_token}` },
      body: JSON.stringify({ bijsturen: wens }),
    });
    const antwoord = await r.json().catch(() => ({}));
    if (typeof antwoord.resterend === "number") aiResterend = antwoord.resterend;
    if (!r.ok || !antwoord.plan) throw new Error(antwoord.fout || "Je plan aanpassen lukte nu niet. Probeer het straks opnieuw.");
    aiPlan = maakAiPlan(antwoord.plan);
    // Volg je dit plan al? Dan meteen de nieuwe versie gebruiken (je start en je vieringen blijven)
    const p = profiel.plan;
    if (p && p.id === "ai") {
      const { naam, sport, voor, persoonlijk, finish, weken } = antwoord.plan;
      bewaarProfiel({ ...profiel, plan: { ...p, eigen: { naam, sport, voor, persoonlijk, finish, weken } } });
    }
    bijsturenOpen = false;
    sessionStorage.removeItem("mfp-ai-wens");
    vernieuwAlles();
    toonToast(aiResterend > 0
      ? `Je plan is aangepast. Je kan nog ${aiResterend} keer bijsturen.`
      : "Je plan is aangepast. Dit was je laatste gratis bijsturing.");
  } catch (e) {
    bijsturenFout = navigator.onLine ? e.message : "Geen internet. Probeer het opnieuw als je online bent.";
  } finally {
    bijsturenBezig = false;
    tekenPlanKaart();
  }
}

function maakBijsturenBlok() {
  const blok = document.createElement("div");
  blok.className = "plan-bijsturen";
  if (bijsturenBezig) {
    blok.innerHTML = `<p class="plan-ai-bezig"><span class="spinner-klein" aria-hidden="true"></span>Je plan wordt aangepast…</p>`;
    return blok;
  }
  if (aiResterend <= 0) {
    const p = document.createElement("p");
    p.className = "gedempt klein-uitleg";
    p.textContent = "Je hebt je plan 3 keer laten bijsturen. Met Pro kan je straks vaker bijsturen.";
    blok.appendChild(p);
    return blok;
  }
  if (!bijsturenOpen) {
    const knop = document.createElement("button");
    knop.type = "button";
    knop.className = "knop-klein-app";
    knop.innerHTML = ikoon("sparkle") + `Plan bijsturen <span class="plan-teller">nog ${aiResterend} van ${MAX_BIJSTUREN}</span>`;
    knop.onclick = () => { bijsturenOpen = true; bijsturenFout = ""; tekenPlanKaart(); setTimeout(() => plnEl("ai-wens")?.focus(), 0); };
    blok.appendChild(knop);
    return blok;
  }
  const label = document.createElement("label");
  label.className = "veld-label";
  label.htmlFor = "ai-wens";
  label.textContent = "Wat moet er anders aan je plan?";
  const veld = document.createElement("textarea");
  veld.id = "ai-wens";
  veld.rows = 2;
  veld.maxLength = 400;
  veld.placeholder = "bv. liever wandelen dan fietsen, of week 3 is te zwaar, of ik kan maar 2 keer per week";
  veld.value = sessionStorage.getItem("mfp-ai-wens") || "";
  veld.addEventListener("input", () => sessionStorage.setItem("mfp-ai-wens", veld.value));
  const uitleg = document.createElement("p");
  uitleg.className = "gedempt klein-uitleg";
  uitleg.textContent = `Je kan je plan nog ${aiResterend} keer laten bijsturen. Je vooruitgang en vieringen blijven gewoon staan.`;
  const fout = document.createElement("p");
  fout.className = "plan-ai-fout";
  fout.textContent = bijsturenFout;
  fout.hidden = !bijsturenFout;
  const rij = document.createElement("div");
  rij.className = "plan-bijsturen-knoppen";
  const ok = document.createElement("button");
  ok.type = "button";
  ok.className = "plan-start";
  ok.textContent = "Pas mijn plan aan";
  ok.onclick = () => {
    const wens = veld.value.trim();
    if (wens.length < 5) { bijsturenFout = "Schrijf kort wat er anders moet."; tekenPlanKaart(); return; }
    stuurPlanBij(wens);
  };
  const annuleer = document.createElement("button");
  annuleer.type = "button";
  annuleer.className = "link-knop";
  annuleer.textContent = "Annuleren";
  annuleer.onclick = () => { bijsturenOpen = false; bijsturenFout = ""; tekenPlanKaart(); };
  rij.append(ok, annuleer);
  blok.append(label, veld, uitleg, fout, rij);
  return blok;
}

// "Maak een plan op maat": je doel in eigen woorden → Claude maakt je plan
function maakAiBlok() {
  const blok = document.createElement("div");
  blok.className = "plan-ai";
  if (aiPlan) return blok; // al gemaakt: staat bovenaan in de lijst
  if (typeof gebruiker === "undefined" || !gebruiker) return blok;

  const kop = document.createElement("div");
  kop.className = "plan-ai-kop";
  kop.innerHTML = `<span class="plan-icoon">${ikoon("sparkle")}</span><div><strong>Een plan op maat</strong><small>Gratis, één keer</small></div>`;
  blok.appendChild(kop);

  if (aiBezig) {
    const bezig = document.createElement("p");
    bezig.className = "plan-ai-bezig";
    bezig.innerHTML = `<span class="spinner-klein" aria-hidden="true"></span>`;
    bezig.append("Je plan wordt gemaakt. Dat duurt ongeveer een halve minuut…");
    blok.appendChild(bezig);
    return blok;
  }

  const label = document.createElement("label");
  label.className = "veld-label";
  label.htmlFor = "ai-doel";
  label.textContent = "Wat wil je bereiken, en waarom is dat belangrijk voor jou?";
  const veld = document.createElement("textarea");
  veld.id = "ai-doel";
  veld.rows = 3;
  veld.maxLength = 600;
  veld.placeholder = "bv. Ik wil deze zomer met mijn kinderen gaan fietsen zonder uitgeput te zijn. Ik zit veel achter mijn bureau en mis energie.";
  veld.value = sessionStorage.getItem("mfp-ai-doel") || profiel.doelTekst || "";
  veld.addEventListener("input", () => sessionStorage.setItem("mfp-ai-doel", veld.value));
  const uitleg = document.createElement("p");
  uitleg.className = "gedempt klein-uitleg";
  uitleg.textContent = `We houden rekening met je weekritme (${weekdoel} ${weekdoel === 1 ? "dag" : "dagen"}) en je niveau. Je tekst wordt door Anthropic (Claude) verwerkt om je plan te maken. Schrijf er geen medische gegevens in.`;
  const fout = document.createElement("p");
  fout.className = "plan-ai-fout";
  fout.textContent = aiFout;
  fout.hidden = !aiFout;
  const knop = document.createElement("button");
  knop.type = "button";
  knop.className = "plan-start";
  knop.innerHTML = ikoon("sparkle") + "Maak mijn plan";
  knop.onclick = () => {
    const doel = veld.value.trim();
    if (doel.length < 10) { aiFout = "Vertel iets meer over je doel, in een zin of twee."; tekenPlanKaart(); return; }
    vraagAiPlan(doel);
  };
  blok.append(label, veld, uitleg, fout, knop);

  const of = document.createElement("p");
  of.className = "plan-of";
  of.textContent = "of kies een kant-en-klaar plan";
  blok.appendChild(of);
  return blok;
}

// Het plan dat bij je doel past, komt bovenaan
function aanbevolenPlannen() {
  const voorkeur = { conditie: "5km", afvallen: "wandelen", volhouden: "wandelen", sterker: "sterker", fit: "energie" }[profiel.doel];
  const tekst = (profiel.doelTekst || "").toLowerCase();
  const uitTekst = /5 ?km|lopen|loop|run/.test(tekst) ? "5km" : /kracht|sterk/.test(tekst) ? "sterker" : /wandel/.test(tekst) ? "wandelen" : null;
  const eerst = uitTekst || voorkeur;
  return [...PLANNEN].sort((a, b) => (b.id === eerst) - (a.id === eerst));
}

// ----- Tekenen: Vandaag-scherm (klein) -----
function maakPlanVandaag() {
  const actief = actiefPlan();
  if (!actief) return null;
  const { plan, stand } = actief;
  const n = huidigePlanweek(stand);
  if (n > plan.weken.length) return null;
  const knop = document.createElement("button");
  knop.type = "button";
  knop.className = "plan-vandaag";
  knop.onclick = () => toonTab("schema");
  const kop = document.createElement("span");
  kop.className = "plan-vandaag-kop";
  kop.innerHTML = ikoon(plan.icoon);
  kop.append(n < 1 ? `${plan.naam} · start maandag` : `${plan.naam} · week ${n} van ${plan.weken.length}`);
  knop.appendChild(kop);
  knop.appendChild(maakWekenBalk(plan, stand, n));
  if (n >= 1) {
    const week = plan.weken[n - 1];
    const gedaan = beweegdagenInPlanweek(stand, n);
    const zin = document.createElement("span");
    zin.className = "plan-vandaag-zin";
    zin.textContent = gedaan >= week.sessies
      ? "Deze week gehaald. Alles extra is bonus."
      : actieveDagen().has(vandaagTekst())
        ? `Vandaag al bewogen. Nog ${week.sessies - gedaan} keer deze week.`
        : `Vandaag: ${week.wat.charAt(0).toLowerCase()}${week.wat.slice(1)}`;
    knop.appendChild(zin);
  }
  return knop;
}
