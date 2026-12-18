// ============================================================
// samen.js: inschrijfformulier voor de zaterdagsessies
// "Samen bewegen op zaterdag" (index.html)
//
// Stuurt een inschrijving naar de Supabase-tabel
// proefsessie_inschrijving. Bezoekers mogen alleen toevoegen
// (zie supabase/migrations/..._proefsessie_inschrijving.sql).
// SUPABASE_URL en SUPABASE_KEY komen uit config.js.
// ============================================================

// ---------- Menubalk en mobiel menu ----------
const topbalk = document.getElementById("topbalk");
const checkScroll = () => topbalk.classList.toggle("gescrold", window.scrollY > 10);
window.addEventListener("scroll", checkScroll, { passive: true });
checkScroll();

const menuKnop = document.getElementById("menu-knop");
const menu = document.getElementById("menu");
function zetMenu(open) {
  menu.classList.toggle("open", open);
  menuKnop.setAttribute("aria-expanded", open);
  menuKnop.setAttribute("aria-label", open ? "Menu sluiten" : "Menu openen");
}
menuKnop.addEventListener("click", () => zetMenu(!menu.classList.contains("open")));
menu.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => zetMenu(false)));
document.addEventListener("keydown", (e) => { if (e.key === "Escape") zetMenu(false); });

// ---------- Inschrijfformulier ----------
// Staat uit (hidden) zolang de tabel nog niet bestaat; dan doet deze code niets.
const formulier = document.getElementById("samen-formulier");
if (formulier && !formulier.hidden) {
const knop = document.getElementById("sb-knop");
const melding = document.getElementById("sb-melding");
const velden = {
  naam: document.getElementById("sb-naam"),
  email: document.getElementById("sb-email"),
  gsm: document.getElementById("sb-gsm"),
  opmerking: document.getElementById("sb-opmerking"),
  akkoord: document.getElementById("sb-akkoord"),
  website: document.getElementById("sb-website") // honingpot
};

function fotoKeuze() {
  return formulier.querySelector('input[name="foto"]:checked')?.value || "";
}

function toonFout(naam, tekst) {
  document.getElementById("fout-" + naam).textContent = tekst;
  const veld = velden[naam];
  if (veld) {
    veld.classList.toggle("ongeldig", Boolean(tekst));
    veld.setAttribute("aria-invalid", Boolean(tekst));
  }
}

function controleer() {
  const naam = velden.naam.value.trim();
  const email = velden.email.value.trim();
  const gsm = velden.gsm.value.trim();
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
  const gsmOk = !gsm || /^[+0-9 ()\/.-]{8,20}$/.test(gsm);

  toonFout("naam", naam ? "" : "Vul je voornaam in.");
  toonFout("email", !email ? "Vul je e-mailadres in." : !emailOk ? "Dit lijkt geen geldig e-mailadres." : "");
  toonFout("gsm", gsmOk ? "" : "Dit lijkt geen geldig gsm-nummer.");
  toonFout("foto", fotoKeuze() ? "" : "Kies ja of nee.");
  toonFout("akkoord", velden.akkoord.checked ? "" : "Vink dit aan om je plek te reserveren.");

  return Boolean(naam) && emailOk && gsmOk && Boolean(fotoKeuze()) && velden.akkoord.checked;
}

function laden(bezig) {
  knop.disabled = bezig;
  knop.classList.toggle("laden", bezig);
  knop.querySelector(".knop-tekst").textContent = bezig ? "Even geduld…" : "Ik kom!";
}

function toonGelukt() {
  formulier.hidden = true;
  const gelukt = document.getElementById("gelukt");
  gelukt.hidden = false;
  gelukt.focus();
}

formulier.addEventListener("submit", async (gebeurtenis) => {
  gebeurtenis.preventDefault();
  melding.textContent = "";

  if (!controleer()) {
    formulier.querySelector(".ongeldig, .veld-fout:not(:empty)")?.scrollIntoView({ block: "center" });
    return;
  }

  // Honingpot ingevuld? Dan is het een bot: doen alsof het gelukt is.
  if (velden.website.value) { toonGelukt(); return; }

  laden(true);
  try {
    const antwoord = await fetch(`${SUPABASE_URL}/rest/v1/proefsessie_inschrijving`, {
      method: "POST",
      headers: {
        apikey: SUPABASE_KEY,
        "Content-Type": "application/json",
        Prefer: "return=minimal"
      },
      body: JSON.stringify({
        voornaam: velden.naam.value.trim(),
        email: velden.email.value.trim().toLowerCase(),
        gsm: velden.gsm.value.trim() || null,
        opmerking: velden.opmerking.value.trim() || null,
        foto_toestemming: fotoKeuze() === "ja",
        bron: new URLSearchParams(location.search).get("bron") // bv. ?bron=flyer
      })
    });

    // 201 = gelukt, 409 = al ingeschreven: voor de bezoeker allebei prima
    if (antwoord.ok || antwoord.status === 409) {
      toonGelukt();
    } else {
      throw new Error("Server gaf status " + antwoord.status);
    }
  } catch (fout) {
    console.error(fout);
    melding.textContent = "Er ging iets mis bij het inschrijven. Controleer je internet en probeer het opnieuw.";
  } finally {
    laden(false);
  }
});
}
