// Für den Unterricht auf true setzen. Vor Veröffentlichung auf false setzen.
const TEST_MODUS = false;
const JAHR = 2026;
const KLASSE = "sa1600"
const KEY = `pixel-advent-${JAHR}-${TEST_MODUS ? "test" : "live"}-${KLASSE}`
const reihenfolge = [
  12, 3, 19, 6, 21, 8, 1, 17, 24, 10, 4, 15, 22, 7, 13, 2, 18, 11, 5, 23, 9, 16,
  20, 14,
];
let geoeffnet = new Set();
try {
  const daten = JSON.parse(localStorage.getItem(KEY) || "[]");
  if (Array.isArray(daten))
    geoeffnet = new Set(
      daten.filter((n) => Number.isInteger(n) && n >= 1 && n <= 24),
    );
} catch {}
let speicherFehler = false;
function speichern() {
  try {
    localStorage.setItem(KEY, JSON.stringify([...geoeffnet]));
  } catch {
    speicherFehler = true;
  }
}
function darfOeffnen(tag) {
  return TEST_MODUS || new Date() >= new Date(JAHR, 11, tag);
}
const ordner = (tag) => `tage/${String(tag).padStart(2, "0")}`;
const popup = document.querySelector("#popup");
const content = document.querySelector("#content");
const klingeln = new Audio("jingle.mp3");
function spieleKlingeln() {
  klingeln.currentTime = 0;
  klingeln
    .play()
    .catch((fehler) =>
      console.error("Jingle konnte nicht abgespielt werden.", fehler),
    );
}
function anzeigen() {
  const grid = document.querySelector("#doors");
  grid.replaceChildren();
  for (const tag of reihenfolge) {
    const frei = darfOeffnen(tag),
      offen = frei && geoeffnet.has(tag);
    const b = document.createElement("button");
    b.className = `door ${offen ? "open" : frei ? "ready" : "locked"}`;
    b.setAttribute(
      "aria-label",
      `${tag}. Dezember – ${offen ? "geöffnet" : frei ? "verfügbar" : "gesperrt"}`,
    );
    if (offen) {
      const img = document.createElement("img");
      img.src = `${ordner(tag)}/bild.png`;
      img.alt = "";
      b.append(img);
    }
    const nr = document.createElement("strong");
    nr.textContent = tag;
    b.append(nr);
    if (!offen) {
      const s = document.createElement("span");
      s.textContent = frei ? "★ ÖFFNEN" : "▣ GESPERRT";
      b.append(s);
    }
    b.onclick = () => {
      if (!darfOeffnen(tag)) {
        alert(`Dieses Türchen öffnet sich am ${tag}. Dezember ${JAHR}.`);
        return;
      }
      spieleKlingeln();
      geoeffnet.add(tag);
      speichern();
      anzeigen();
      document.querySelector("#day-title").textContent = `${tag}. Dezember`;
      content.src = `${ordner(tag)}/index.html`;
      popup.showModal();
    };
    grid.append(b);
  }
  const anzahl = [...geoeffnet].filter(darfOeffnen).length;
  document.querySelector("#status").textContent =
    `${anzahl} / 24 Türchen geöffnet`;
  document.querySelector("#progress").value = anzahl;
  document.querySelector("#mode").textContent =
    (TEST_MODUS ? "TESTMODUS – alle Türchen verfügbar. " : "") +
    (speicherFehler ? "Speichern im Browser nicht verfügbar." : "");
}
document.querySelector("#close").onclick = () => popup.close();
popup.addEventListener("close", () => {
  content.src = "about:blank";
});
document.querySelector("#reset").onclick = () => {
  if (confirm("Alle Türchen wieder schließen?")) {
    geoeffnet.clear();
    speichern();
    anzeigen();
  }
};
window.addEventListener("focus", anzeigen);
setInterval(() => {
  if (!popup.open) anzeigen();
}, 60000);
anzeigen();
