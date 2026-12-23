"use client";
import { useEffect, useRef, useState } from "react";

const SPORT_CONFIG: Record<string, any> = {
  fudbal:  { label: "Fudbal",  unit: "golova",  short: "UG",   defaultLine: 2.5,   hasBtts: true },
  kosarka: { label: "Košarka", unit: "poena",   short: "UP",   defaultLine: 162.5, hasBtts: false },
  tenis:   { label: "Tenis",   unit: "gemova",  short: "UGEM", defaultLine: 21.5,  hasBtts: false },
  hokej:   { label: "Hokej",   unit: "golova",  short: "UG",   defaultLine: 5.5,   hasBtts: true },
  odbojka: { label: "Odbojka", unit: "poena",   short: "UP",   defaultLine: 178.5, hasBtts: false },
  korneri: { label: "Korneri", unit: "kornera", short: "KOR",  defaultLine: 9.5,   hasBtts: false },
  kartoni: { label: "Kartoni", unit: "kartona", short: "KART", defaultLine: 4.5,   hasBtts: false }
};

// Različiti stilovi pisanja da svaka analiza zvuči drugačije
const INTRO_STYLES = [
  (home: string, away: string) => `${home} u ovaj duel ulazi u specifičnom ritmu, dok ${away} pokazuje karakter ekipe koja ume da namuči svakog protivnika.`,
  (home: string, away: string) => `Pred nama je susret u kojem se sudaraju dve različite filozofije igre — ${home} traži dominaciju, a ${away} zna kako da kazni svaku grešku.`,
  (home: string, away: string) => `Forma govori mnого, ali brojevi još više. ${home} i ${away} dolaze sa različitim očekivanjima, a teren će pokazati ko je u pravu.`,
  (home: string, away: string) => `Ako pogledamo poslednje mečeve, jasno je da ${home} ima svoj stil, ali ${away} nije ekipa koja se predaje unapred.`,
  (home: string, away: string) => `Ovaj meč nosi zanimljivu dinamiku: ${home} želi da nametne tempo, dok ${away} traži prostor za kontru.`
];

const FORM_DESCRIPTIONS = [
  "u izraženo ofanzivnom ritmu",
  "u tvrdoj defanzivnoj formi",
  "u uravnoteženom ritmu",
  "sa jasnom tendencijom ka otvorenoj igri",
  "sa dosta oscilacija u igri",
  "u fazi stabilizacije rezultata"
];

const CONCLUSIONS = [
  (home: string, away: string) => `Sve ukazuje na neizvestan susret u kojem će ${away} želeti da nametne svoj ritam, dok ${home} mora da bude strpljiv i disciplinovan.`,
  (home: string, away: string) => `Očekuje se otvorena borba, ali i taktička zrelost. ${home} ima prednost terena, ali ${away} ume da kazni svaku grešku.`,
  (home: string, away: string) => `Ako se držimo brojeva, prednost je na strani domaćina, ali ${away} je pokazao da ume da iznenadi.`,
  (home: string, away: string) => `Ovo je meč u kojem detalji odlučuju — ${home} traži sigurnost, a ${away} priliku za bodove.`,
  (home: string, away: string) => `Bez obzira na formu, ${away} dolazi sa jasnim planom, dok ${home} mora da pokaže više od pukog posedovanja lopte.`
];

const FORM_PHRASES = [
  "nizu bez poraza",
  "seriji pozitivnih rezultata",
  "promenljivoj formi",
  "dobroj seriji na domaćem terenu",
  "nizu mečeva sa visokim brojem golova"
];

export default function Home() {
  const [sport, setSport] = useState("fudbal");
  const [rawText, setRawText] = useState("");
  const [outputText, setOutputText] = useState("");
  const [odds, setOdds] = useState<Record<string, string>>({});
  const [toast, setToast] = useState("");
  const [result, setResult] = useState<any>(null);
  const barRef = useRef<HTMLCanvasElement>(null);
  const areaRef = useRef<HTMLCanvasElement>(null);
  const barChartRef = useRef<any>(null);
  const areaChartRef = useRef<any>(null);

  useEffect(() => {
    const d = new Date().toLocaleDateString("sr-RS", { weekday: "long", year: "numeric", month: "long", day: "numeric" });
    const el = document.getElementById("todayDate");
    if (el) el.textContent = d;
    import("chart.js/auto").then((mod) => { (window as any).Chart = mod.default; });
  }, []);

  function showToast(msg: string) { setToast(msg); setTimeout(() => setToast(""), 2200); }
  function setO(id: string, val: string) { setOdds(o => ({ ...o, [id]: val })); }
  function pickRandom<T>(arr: T[]): T { return arr[Math.floor(Math.random() * arr.length)]; }

  function field(id: string, label: string, placeholder: string, val = "") {
    return (
      <div key={id}>
        <label className="block text-[10px] font-semibold uppercase tracking-wide text-slate-300/80 mb-1">{label}</label>
        <input type="text" value={odds[id] ?? val} onChange={e => setO(id, e.target.value)} placeholder={placeholder}
          className="input-base w-full rounded-xl px-3 py-2 text-xs font-semibold placeholder-slate-500" />
      </div>
    );
  }

  function renderOdds() {
    if (sport === "fudbal") return [
      field("odd1","1","1.85"),field("oddX","X","3.40"),field("odd2","2","4.20"),
      field("oddGg","GG","1.75"),field("oddNg","NG","1.95"),
      field("oddOver","3+ (UG 2.5+)","1.70","1.70"),field("oddUnder","0-2 (UG 2.5-)","2.10"),
      field("oddX2","X2","1.82"),field("odd1X","1X","1.30"),
    ];
    if (sport === "korneri") return [
      field("corHomeTotal","Domaćin ukupno","13.5","13.5"),field("corAwayTotal","Gost ukupno","12.8","12.8"),
      field("corHomeFor","Domaćin izvodi","5.8","5.8"),field("corAwayFor","Gost izvodi","5.4","5.4"),
      field("corH2h","H2H prosek","10.7","10.7"),field("lineVal","Granica","9.5","9.5"),field("oddOver","Kvota Over","1.59","1.59"),
    ];
    if (sport === "kartoni") return [
      field("refName","Ime sudije","Simone Galipò","Simone Galipò"),field("refMatches","Mečevi","113","113"),
      field("refCards","Žuti/Crveni","613/38","613/38"),field("refSeasonAvg","Prosek sezone","6.60","6.60"),
      field("refHalves","1H / 2H","1.60/4.80","1.60/4.80"),field("refPcts","Over% / BTB%","80/100","80/100"),
      field("oddOver","Kvota Over","1.50","1.50"),
    ];
    if (sport === "kosarka") return [
      field("odd1","Pobeda 1","1.65"),field("odd2","Pobeda 2","2.25"),field("hcpVal","Hendikep","-4.5"),
      field("oddHcp","Kvota Hcp","1.90"),field("lineVal","Poeni granica","162.5","162.5"),
      field("oddOver","Over poeni","1.85","1.85"),field("oddUnder","Under poeni","1.85"),
    ];
    return [
      field("odd1","Pobeda 1","1.55"),field("odd2","Pobeda 2","2.45"),field("lineVal","Granica","21.5","21.5"),
      field("oddOver","Over","1.80","1.80"),field("oddUnder","Under","1.95"),
      field("oddSets","3 seta (2.5+)","2.30"),field("oddHcp","Hcp","1.85"),
    ];
  }

  // ================= PARSER =================
  function extractHeader(text: string) {
    const lines = text.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
    let home = "", away = "", dateTime = "", league = "";

    for (const l of lines.slice(0, 15)) {
      if (!home && !away) {
        const vs = l.match(/^([A-Za-zČĆŽŠĐčćžšđ0-9\.\- ]{2,35}?)\s*(?:vs\.?|v\.?|[-–—])\s*([A-Za-zČĆŽŠĐčćžšđ0-9\.\- ]{2,35}?)(?:\s+\d+.*)?$/i);
        if (vs && !/kolo|liga|serie|eerste|divisie|cup|kup|league|premier/i.test(l)) {
          home = vs[1].trim(); away = vs[2].trim(); continue;
        }
      }
      if (!dateTime && /\d{1,2}[.:]\d{1,2}[.:]\d{2,4}|\d{1,2}:\d{2}/.test(l)) { dateTime = l; continue; }
      if (!league && /Liga|Serie|Divisie|Eerste|Ligue|Bundesliga|Premier|Championship|Super Lig|Super League|Eredivisie|Cup|Kup|NBA|ATP|WTA|Euro/i.test(l)) {
        league = l; continue;
      }
    }

    if (!home || !away) {
      const candidates = lines.filter(l =>
        l.length >= 3 && l.length <= 40 &&
        /[A-Za-zČĆŽŠĐčćžšđ]{3,}/.test(l) &&
        !/^\d/.test(l) &&
        !/^(GC|FT|AET|PEN|HT|W|D|L|P|N|I|SL|1H|2H)$/i.test(l) &&
        !/kolo|liga|serie|eerste|divisie|cup|kup|league|premier|round/i.test(l) &&
        !/u poslednj|u prethodn|ekipa|tim|gost|domaćin|predlog|kvota|analiza/i.test(l)
      );
      const unique = [...new Set(candidates)];
      if (unique.length >= 2) {
        if (!home) home = unique[0];
        if (!away) away = unique[1];
      }
    }

    if (!home) home = "Domaćin";
    if (!away) away = "Gost";
    return { matchTitle: `${home} – ${away}`, home, away, dateTime, league };
  }

  function extractScores(text: string, sp: string) {
    const maxVal = sp === "kosarka" || sp === "odbojka" ? 250 : 25;
    const out: any[] = [];
    const inlineMatches = text.match(/(?:^|\s|\(|\[)(\d{1,3})\s*[:\-]\s*(\d{1,3})(?=$|\s|\)|\]|,|\.)/g) || [];
    for (const raw of inlineMatches) {
      const m = raw.trim().replace(/^[(\[]|[)\]]$/g, "");
      const [a, b] = m.split(/[:\-]/).map(n => parseInt(n.trim(), 10));
      if (isNaN(a) || isNaN(b) || a > maxVal || b > maxVal) continue;
      if (a >= 10 && a <= 23 && b >= 0 && b <= 59 && m.includes(":")) continue;
      out.push({ a, b, total: a + b, btts: a > 0 && b > 0 });
    }
    if (out.length === 0) {
      const lines = text.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
      for (let i = 0; i < lines.length - 1; i++) {
        if (/^\d{1,3}$/.test(lines[i]) && /^\d{1,3}$/.test(lines[i + 1])) {
          const a = parseInt(lines[i], 10), b = parseInt(lines[i + 1], 10);
          if (a <= maxVal && b <= maxVal) { out.push({ a, b, total: a + b, btts: a > 0 && b > 0 }); i++; }
        }
      }
    }
    return out;
  }

  function poissonProb(lambda: number, k: number) {
    let p = Math.exp(-lambda);
    for (let i = 1; i <= k; i++) p = p * lambda / i;
    return p;
  }

  function calcPoisson(hAvg: number, aAvg: number) {
    const maxG = 6;
    let p1 = 0, px = 0, p2 = 0, over25 = 0, btts = 0;
    const scoreMatrix: Record<string, number> = {};
    for (let i = 0; i <= maxG; i++) {
      for (let j = 0; j <= maxG; j++) {
        const p = poissonProb(hAvg, i) * poissonProb(aAvg, j);
        scoreMatrix[`${i}:${j}`] = p;
        if (i > j) p1 += p; else if (i === j) px += p; else p2 += p;
        if (i + j > 2.5) over25 += p;
        if (i > 0 && j > 0) btts += p;
      }
    }
    const topScores = Object.entries(scoreMatrix).sort((a, b) => b[1] - a[1]).slice(0, 4);
    return { p1, px, p2, over25, btts, topScores };
  }

  // ================= GENERATE =================
  async function generate() {
    const cfg = SPORT_CONFIG[sport];
    const line = parseFloat(odds.lineVal || String(cfg.defaultLine));
    const oddsVal = odds.oddOver || "1.70";
    const header = extractHeader(rawText);
    const scores = extractScores(rawText, sport);
    const hasScores = scores.length > 0;

    // ========== KARTONI ==========
    if (sport === "kartoni") {
      const refName = odds.refName || "Nepoznat sudija";
      const refMatches = parseInt(odds.refMatches || "100", 10);
      const cardsRaw = (odds.refCards || "500/30").split("/");
      const yellowTotal = parseInt(cardsRaw[0], 10) || 500;
      const redTotal = parseInt(cardsRaw[1], 10) || 30;
      const yAvg = yellowTotal / refMatches;
      const rAvg = redTotal / refMatches;
      const seasonAvg = parseFloat(odds.refSeasonAvg || "6.00");
      const halves = (odds.refHalves || "1.50/4.50").split("/");
      const h1 = parseFloat(halves[0] || "1.50");
      const h2 = parseFloat(halves[1] || "4.50");
      const pcts = (odds.refPcts || "75/95").split("/");
      const overPct = pcts[0] || "75";
      const btbPct = pcts[1] || "95";
      const refLeague = header.league || "lige";

      const out = [
        `Ime Sudije je ${refName} – iskusni sudija koji se odlikuje izuzetno oštrim disciplinskim kriterijumom – na ${refMatches} meča u karijeri pokazao je ${yellowTotal} žutih i ${redTotal} crvenih kartona, što daje visok prosek od ${yAvg.toFixed(2)} žutih i ${rAvg.toFixed(2)} crvenih kartona po utakmici. Njegov stil karakteriše često deljenje opomena i stroga kontrola igre, što potvrđuju i podaci iz ${refLeague} gde mu je karijerni prosek opomena čak ${yAvg.toFixed(2)} žutih kartona po meču.`,
        ``,
        `U kontekstu predstojećeg duela ${header.matchTitle}${header.dateTime ? ` (${header.dateTime})` : ""}, treba imati u vidu da je ${refName} u tekućoj sezoni u proseku pokazivao čak ${seasonAvg.toFixed(2)} žutih kartona, dok je granicu od ${line} žutih kartona prešao na ${overPct}% utakmica. Pored toga, ${refName} retko poseže za kartonima u prvom poluvremenu (prosečno ${h1.toFixed(2)} kartona u 1H), dok se pravi karton-fest obično dešava u nastavku gde beleži prosečno ${h2.toFixed(2)} opomena. Njegovi disciplinski parametri jasno ukazuju da su mečevi ovog sudije idealni za igranje na veći broj kartona, s obzirom na to da su oba tima redovno opomenuta na njegovim mečevima (${btbPct}% BTB). Dodatni komentar o opcijama over/under nalaže oprez u prvom delu igre, ali snažan pritisak u drugom poluvremenu, što granicu od ${line} kartona na celom meču čini izvrsnim izborom.`,
        ``,
        `👉Predlog: over ${line} kartona`,
        `📈Kvota: ${oddsVal}`
      ].join("\n");

      setResult({
        kpiAvg: seasonAvg.toFixed(2), kpiAvgSub: "sezona",
        kpiOver: `${overPct}%`, kpiOverSub: `Over ${line}`,
        kpiThirdLabel: "BTB %", kpiThird: `${btbPct}%`,
        kpiPick: `OVER ${line}`, kpiOdd: `@${oddsVal}`,
        detectBadge: refName,
        chartLabels: ["Karijera", "Sezona", "1H", "2H"],
        chartValues: [+yAvg.toFixed(2), seasonAvg, h1, h2],
        chartLine: line, outputText: out
      });
      setOutputText(out);
      drawCharts(["Karijera","Sezona","1H","2H"], [+yAvg.toFixed(2), seasonAvg, h1, h2], line);
      showToast("Analiza kartona spremna");
      return;
    }

    // ========== KORNERI ==========
    if (sport === "korneri") {
      const hTot = parseFloat(odds.corHomeTotal || "13.5");
      const aTot = parseFloat(odds.corAwayTotal || "12.8");
      const hFor = parseFloat(odds.corHomeFor || "5.8");
      const aFor = parseFloat(odds.corAwayFor || "5.4");
      const h2h = parseFloat(odds.corH2h || "10.7");
      const avgCor = (hTot + aTot) / 2;

      const out = [
        `⛳️ PREDLOG BROJ KORNERA! ⛳️`,
        `${header.dateTime || ""} - ${header.league || ""}`,
        `${header.matchTitle}`,
        `PREDLOG: OVER ${line} kornera (${Math.floor(line) + 1} ili više)`,
        `Kvota - ${oddsVal}`,
        ``,
        `U proseku na utakmicama ${header.home}-a izvede se ${hTot.toFixed(1)} kornera.`,
        `U proseku na utakmicama ${header.away} izvede se ${aTot.toFixed(1)} kornera.`,
        `${header.home} ove sezone prosečno izvodi ${hFor.toFixed(1)} kornera po utakmici.`,
        `${header.away} ove sezone prosečno izvodi ${aFor.toFixed(1)} kornera po utakmici.`,
        `Na poslednjih 6 međusobnih duela viđeno je u proseku ${h2h.toFixed(1)} kornera.`,
        ``,
        `${header.league || "Ovo takmičenje"} je poznato po izuzetno otvorenom fudbalu, a ovi timovi u poslednjim kolima beleže visoke proseke od preko ${Math.floor(avgCor)} kornera po meču. ${header.home} na domaćem terenu igra agresivno sa dosta centaršuteva.`
      ].join("\n");

      setResult({
        kpiAvg: avgCor.toFixed(1), kpiAvgSub: "kornera",
        kpiOver: h2h.toFixed(1), kpiOverSub: "H2H prosek",
        kpiThirdLabel: "Zbir timova", kpiThird: (hFor + aFor).toFixed(1),
        kpiPick: `OVER ${line}`, kpiOdd: `@${oddsVal}`,
        detectBadge: "Korneri",
        chartLabels: [header.home, header.away, "H2H", "Zbir"],
        chartValues: [hTot, aTot, h2h, +(hFor + aFor).toFixed(1)],
        chartLine: line, outputText: out
      });
      setOutputText(out);
      drawCharts([header.home, header.away, "H2H", "Zbir"], [hTot, aTot, h2h, +(hFor + aFor).toFixed(1)], line);
      showToast("Analiza kornera spremna");
      return;
    }

    // ========== FUDBAL / OSTALI ==========
    const avgAll = hasScores ? scores.reduce((s, x) => s + x.total, 0) / scores.length : line;
    const avgHome = hasScores ? scores.reduce((s, x) => s + x.a, 0) / scores.length : avgAll / 2;
    const avgAway = hasScores ? scores.reduce((s, x) => s + x.b, 0) / scores.length : avgAll / 2;
    const overPct = hasScores ? (scores.filter(x => x.total > line).length / scores.length) * 100 : 55;
    const ggPct = hasScores ? (scores.filter(x => x.btts).length / scores.length) * 100 : 50;
    const homeWinPct = hasScores ? (scores.filter(x => x.a > x.b).length / scores.length) * 100 : 40;
    const awayWinPct = hasScores ? (scores.filter(x => x.a < x.b).length / scores.length) * 100 : 35;

    const poisson = calcPoisson(avgHome, avgAway);
    const odd1 = parseFloat(odds.odd1 || "1.85");
    const oddX = parseFloat(odds.oddX || "3.40");
    const odd2 = parseFloat(odds.odd2 || "4.20");
    const oddOverVal = parseFloat(odds.oddOver || "1.70");
    const oddGg = parseFloat(odds.oddGg || "1.75");
    const oddX2 = parseFloat(odds.oddX2 || "1.82");
    const odd1X = parseFloat(odds.odd1X || "1.30");

    const value1 = ((poisson.p1 - 1/odd1) * 100).toFixed(1);
    const valueX = ((poisson.px - 1/oddX) * 100).toFixed(1);
    const value2 = ((poisson.p2 - 1/odd2) * 100).toFixed(1);
    const valueOver = ((poisson.over25 - 1/oddOverVal) * 100).toFixed(1);
    const valueGg = ((poisson.btts - 1/oddGg) * 100).toFixed(1);
    const valueX2 = (((poisson.px + poisson.p2) - 1/oddX2) * 100).toFixed(1);
    const value1X = (((poisson.p1 + poisson.px) - 1/odd1X) * 100).toFixed(1);

    const bestValue = Math.max(+value1, +valueX, +value2, +valueOver, +valueGg, +valueX2, +value1X);
    const bestBet =
      +value1 === bestValue ? `1 (${odd1})` :
      +valueX === bestValue ? `X (${oddX})` :
      +value2 === bestValue ? `2 (${odd2})` :
      +valueOver === bestValue ? `UG 2.5+ (${oddOverVal})` :
      +valueGg === bestValue ? `GG (${oddGg})` :
      +valueX2 === bestValue ? `X2 (${oddX2})` : `1X (${odd1X})`;

    const topScore = poisson.topScores?.[0] ? poisson.topScores[0][0].replace(":", " – ") : "1 – 1";
    const topScoreProb = poisson.topScores?.[0] ? (poisson.topScores[0][1] * 100).toFixed(0) : "12";

    // Dinamička forma iz teksta
    const txt = rawText.toLowerCase();
    const hasWins = /pobed|savladao|trijumf|pobeda/.test(txt);
    const hasDraw = /remi|ner[eš]eno/.test(txt);
    const hasLoss = /poraz|izgubio/.test(txt);
    const formTxt = hasWins && hasDraw && hasLoss ? "promenljivu formu (pobede, remi i porazi)" :
                    hasWins && hasDraw ? "seriju bez poraza sa remijima" :
                    hasWins ? "seriju pobeda" :
                    hasLoss ? "seriju poraza" : "nepoznatu formu";

    const intro = pickRandom(INTRO_STYLES)(header.home, header.away);
    const formDesc = pickRandom(FORM_DESCRIPTIONS);
    const conclusion = pickRandom(CONCLUSIONS)(header.home, header.away);
    const formPhrase = pickRandom(FORM_PHRASES);

    const out = [
      `${header.matchTitle}`,
      `${header.dateTime || ""}`,
      `${header.league || "Fudbal"}`,
      ``,
      intro,
      ``,
      `${header.home} u poslednje kolo ulazi nakon ${formTxt}. U prethodnih pet prvenstvenih utakmica ostvario je ${homeWinPct.toFixed(0)}% pobeda, uz prosek od ${avgHome.toFixed(2)} postignutih golova po meču, dok ekipa igra ${formDesc}.`,
      ``,
      `${header.away} igra veoma dobru sezonu i nalazi se u ${formPhrase}. U poslednjih pet kola ostvarila je ${awayWinPct.toFixed(0)}% pobeda, uz ${ggPct.toFixed(0)}% mečeva u kojima obe ekipe pogađaju mrežu. Gosti su opasni na gostovanjima, gde postižu ${avgAway.toFixed(2)} gola po susretu.`,
      ``,
      conclusion,
      ``,
      `📈 POISSON PROJEKCIJA`,
      `---`,
      `• Verovatnoća 1: ${(poisson.p1*100).toFixed(1)}% (kota ${odd1}, value ${value1}%)`,
      `• Verovatnoća X: ${(poisson.px*100).toFixed(1)}% (kota ${oddX}, value ${valueX}%)`,
      `• Verovatnoća 2: ${(poisson.p2*100).toFixed(1)}% (kota ${odd2}, value ${value2}%)`,
      `• Over 2.5 gola: ${(poisson.over25*100).toFixed(1)}% (kota ${oddOverVal}, value ${valueOver}%)`,
      `• Oba tima daju gol: ${(poisson.btts*100).toFixed(1)}% (kota ${oddGg}, value ${valueGg}%)`,
      `• X2: ${((poisson.px + poisson.p2)*100).toFixed(1)}% (kota ${oddX2}, value ${valueX2}%)`,
      `• 1X: ${((poisson.p1 + poisson.px)*100).toFixed(1)}% (kota ${odd1X}, value ${value1X}%)`,
      ``,
      `⚽ NAJVEROVATNIJI REZULTAT`,
      `---`,
      `Najveća verovatnoća je za rezultat ${topScore} (~${topScoreProb}%).`,
      ``,
      `🎯 PREDLOG`,
      `---`,
      `Na osnovu vrednosti (value) najbolji izbor je: ${bestBet}`,
      `(value ${bestValue.toFixed(1)}%)`,
      ``,
      `⚠️ Analiza je informativnog karaktera. Klađenje nosi rizik.`
    ].join("\n");

    setResult({
      kpiAvg: avgAll.toFixed(2), kpiAvgSub: cfg.unit,
      kpiOver: `${Math.round(overPct)}%`, kpiOverSub: `granica ${line}`,
      kpiThirdLabel: cfg.hasBtts ? "GG procenat" : "Uzorak",
      kpiThird: cfg.hasBtts ? `${Math.round(ggPct)}%` : `${scores.length}`,
      kpiPick: bestBet, kpiOdd: `@${bestValue.toFixed(0)}% value`,
      detectBadge: hasScores ? `${scores.length} rezultata` : "Tekstualni mod",
      chartLabels: hasScores ? scores.slice(0, 8).map((_, i) => `#${i + 1}`) : ["Granica"],
      chartValues: hasScores ? scores.slice(0, 8).map(s => s.total) : [line],
      chartLine: line, outputText: out
    });
    setOutputText(out);
    drawCharts(
      hasScores ? scores.slice(0, 8).map((_, i) => `#${i + 1}`) : ["Granica"],
      hasScores ? scores.slice(0, 8).map(s => s.total) : [line],
      line
    );
    showToast("Analiza spremna");
  }

  function drawCharts(labels: string[], values: number[], line: number) {
    const Chart = (window as any).Chart;
    if (!Chart || !barRef.current || !areaRef.current) return;
    barChartRef.current?.destroy();
    areaChartRef.current?.destroy();

    const barCtx = barRef.current.getContext("2d")!;
    const gradBar = barCtx.createLinearGradient(0, 0, 0, 220);
    gradBar.addColorStop(0, "#38bdf8"); gradBar.addColorStop(1, "#8b5cf6");
    barChartRef.current = new Chart(barCtx, {
      type: "bar",
      data: { labels, datasets: [{ data: values, backgroundColor: values.map(v => v >= line ? gradBar : "#263147"), borderRadius: 8, maxBarThickness: 36 }] },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } },
        scales: { x: { ticks: { color: "#94a3b8", font: { size: 11 } }, grid: { display: false }, border: { display: false } },
          y: { beginAtZero: true, ticks: { color: "#64748b", font: { size: 11 } }, grid: { color: "#1e293b" }, border: { display: false } } } }
    });

    const areaCtx = areaRef.current.getContext("2d")!;
    const gradArea = areaCtx.createLinearGradient(0, 0, 0, 220);
    gradArea.addColorStop(0, "rgba(139, 92, 246, 0.45)"); gradArea.addColorStop(1, "rgba(56, 189, 248, 0.02)");
    areaChartRef.current = new Chart(areaCtx, {
      type: "line",
      data: { labels, datasets: [
        { data: values, borderColor: "#a78bfa", backgroundColor: gradArea, fill: true, tension: 0.4, pointRadius: 3, pointBackgroundColor: "#38bdf8" },
        { data: labels.map(() => line), borderColor: "#38bdf8", borderDash: [4, 4], borderWidth: 1.5, pointRadius: 0, fill: false }
      ] },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } },
        scales: { x: { ticks: { color: "#94a3b8", font: { size: 11 } }, grid: { display: false }, border: { display: false } },
          y: { beginAtZero: true, ticks: { color: "#64748b", font: { size: 11 } }, grid: { color: "#1e293b" }, border: { display: false } } } }
    });
  }

  function loadExample() {
    if (sport === "korneri") setRawText("VVV-Venlo - Jong Utrecht\n16:30 19.12.2026.\nHolandija Eerste Divisie");
    else if (sport === "kartoni") setRawText("Mantova – Benevento\n12.12.2026. 15:00\nItalija Serie B");
    else setRawText("Čelsi – Aston Vila\n21.12.2026. – 21:00\nPremijer liga – 16. kolo\n\nČelsi u poslednje kolo pred kraj godine ulazi nakon promenljivih rezultata. U prethodnih pet prvenstvenih utakmica ostvario je dve pobede, dva poraza i jedan remi, uz čak 11 postignutih i 11 primljenih golova. Na svom terenu savladao je Kristal Palas (2:1) i Liverpul (3:0), dok je u poslednjem gostovanju protiv Mančester sitija odigrao 3:3.\n\nAston Vila igra veoma dobru sezonu. U poslednjih pet kola ostvarila je dve pobede i tri remija, a posebno impresivna bila je u prethodnom susretu, kada je savladala Koventri sa 6:0. Ekipa Unaija Emerija veoma je opasna na gostovanjima.");
    setTimeout(generate, 100);
  }

  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      {toast && (<div className="fixed bottom-5 right-5 z-50 px-4 py-2.5 rounded-xl bg-slate-900 border border-sky-500/40 text-xs font-semibold text-white shadow-2xl">{toast}</div>)}

      <aside className="sidebar w-full lg:w-64 shrink-0 flex flex-col justify-between p-4 gap-4">
        <div className="space-y-6">
          <div className="flex items-center gap-3 px-2 pt-1">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-sky-500 to-violet-600 flex items-center justify-center shadow-lg">
              <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                <path d="M3 3v18h18"/><path d="M7 16v-4"/><path d="M12 16V8"/><path d="M17 16v-6"/>
              </svg>
            </div>
            <div>
              <div className="text-sm font-extrabold text-white">Analiza Pro</div>
              <div className="text-[11px] text-slate-400">Bez API • Offline ready</div>
            </div>
          </div>
          <div>
            <div className="px-3 mb-2 text-[10px] font-semibold uppercase tracking-wider text-slate-500">Sportovi & Tržišta</div>
            <nav className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-1 gap-1.5">
              {Object.entries(SPORT_CONFIG).map(([key, cfg]) => (
                <button key={key} onClick={() => setSport(key)}
                  className={`nav-btn flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-semibold text-slate-300 hover:bg-slate-800/60 border ${sport === key ? "active" : "border-transparent"}`}>
                  <span>{key === "fudbal" ? "⚽" : key === "kosarka" ? "🏀" : key === "tenis" ? "🎾" : key === "hokej" ? "🏒" : key === "odbojka" ? "🏐" : key === "korneri" ? "⛳" : "🟨"}</span>
                  <span>{cfg.label}</span>
                </button>
              ))}
            </nav>
          </div>
        </div>
        <div className="hidden lg:block text-[11px] text-slate-500 px-2 pt-4 border-t border-slate-800/80">GitHub + Vercel PWA</div>
      </aside>

      <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6 max-w-[1440px] w-full mx-auto">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-white">{SPORT_CONFIG[sport].label} Dashboard</h1>
            <p id="todayDate" className="text-xs text-slate-400 mt-0.5"></p>
          </div>
          <div className="flex items-center gap-2.5">
            <button onClick={loadExample} className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-100 border border-slate-700 transition">Učitaj primer</button>
            <button onClick={() => { setRawText(""); setOutputText(""); setResult(null); }} className="px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white hover:bg-slate-800/70 transition">Očisti</button>
            <button onClick={generate} className="px-4 py-2 rounded-xl text-xs font-bold bg-gradient-to-r from-sky-500 to-violet-600 hover:from-sky-400 hover:to-violet-500 text-white shadow-lg shadow-sky-500/20 transition">+ Generiši analizu</button>
          </div>
        </header>

        <section className="grid grid-cols-2 xl:grid-cols-4 gap-4">
          <div className="kpi-card rounded-2xl p-4">
            <div className="text-[11px] font-medium text-slate-400">Prosek mečeva</div>
            <div className="flex items-baseline gap-2 mt-2">
              <span className="text-2xl font-extrabold text-white tabular-nums">{result?.kpiAvg || "0.00"}</span>
              <span className="text-[11px] font-semibold text-sky-400">{result?.kpiAvgSub || SPORT_CONFIG[sport].unit}</span>
            </div>
          </div>
          <div className="kpi-card rounded-2xl p-4">
            <div className="text-[11px] font-medium text-slate-400">Over procenat</div>
            <div className="flex items-baseline gap-2 mt-2">
              <span className="text-2xl font-extrabold text-emerald-400 tabular-nums">{result?.kpiOver || "0%"}</span>
              <span className="text-[11px] text-slate-400">{result?.kpiOverSub || `granica ${SPORT_CONFIG[sport].defaultLine}`}</span>
            </div>
          </div>
          <div className="kpi-card rounded-2xl p-4">
            <div className="text-[11px] font-medium text-slate-400">{result?.kpiThirdLabel || (SPORT_CONFIG[sport].hasBtts ? "GG procenat" : "Uzorak")}</div>
            <div className="flex items-baseline gap-2 mt-2">
              <span className="text-2xl font-extrabold text-violet-400 tabular-nums">{result?.kpiThird || "0%"}</span>
              <span className="text-[11px] text-slate-400">trend</span>
            </div>
          </div>
          <div className="kpi-card rounded-2xl p-4">
            <div className="text-[11px] font-medium text-slate-400">Aktivni predlog</div>
            <div className="flex items-baseline gap-2 mt-2">
              <span className="text-lg font-extrabold text-amber-400 truncate">{result?.kpiPick || "—"}</span>
              <span className="text-xs font-bold text-slate-300 tabular-nums">{result?.kpiOdd || ""}</span>
            </div>
          </div>
        </section>

        <section className="hero-panel rounded-3xl p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-sm font-bold text-white">Kvote i podaci za analizu</h2>
              <p className="text-[11px] text-slate-300/80">Polja za kvote se automatski prilagođavaju izabranom sportu</p>
            </div>
            <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-slate-900/80 border border-slate-700 text-sky-300">{result?.detectBadge || "Čeka unos"}</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">{renderOdds()}</div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
            <div className="lg:col-span-7 flex flex-col">
              <label className="text-[11px] font-semibold text-slate-200 mb-1.5">Nalepi sve podatke meča (copy / paste)</label>
              <textarea value={rawText} onChange={e => setRawText(e.target.value)} rows={8}
                placeholder="Nalepi ovde par, datum, vreme, ligu i sve podatke..."
                className="input-base w-full flex-1 rounded-2xl p-4 text-sm leading-relaxed placeholder-slate-500 resize-y" />
            </div>
            <div className="lg:col-span-5 flex flex-col">
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-[11px] font-semibold text-slate-200">Gotova analiza za objavu</label>
                <button onClick={() => { navigator.clipboard.writeText(outputText); showToast("Tekst kopiran"); }}
                  className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-sky-500 hover:bg-sky-400 text-slate-950 transition">Kopiraj tekst</button>
              </div>
              <textarea value={outputText} readOnly rows={8}
                placeholder="Ovde će se pojaviti sređena analiza..."
                className="input-base w-full flex-1 rounded-2xl p-4 text-sm leading-relaxed text-slate-100 placeholder-slate-500 resize-y" />
            </div>
          </div>
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="glass-panel rounded-2xl p-5">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h3 className="text-sm font-bold text-white">Statistika po meču</h3>
                <p className="text-[11px] text-slate-400">Poređenje rezultata sa izabranom granicom</p>
              </div>
              <span className="text-[11px] font-semibold text-sky-400">{result ? `Granica ${result.chartLine}` : ""}</span>
            </div>
            <div className="relative h-56 w-full"><canvas ref={barRef} /></div>
          </div>
          <div className="glass-panel rounded-2xl p-5">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h3 className="text-sm font-bold text-white">Aktivnost & Trend</h3>
                <p className="text-[11px] text-slate-400">Kretanje efikasnosti kroz poslednje mečeve</p>
              </div>
              <span className="text-[11px] font-semibold text-violet-400">{result ? `${result.chartValues.length} tačaka` : ""}</span>
            </div>
            <div className="relative h-56 w-full"><canvas ref={areaRef} /></div>
          </div>
        </section>
      </main>
    </div>
  );
}
