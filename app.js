"use strict";

const methods = {
  starrt: {
    name: "STARRT",
    description: "Onderzoek je professionele handelen. Wat deed je, wat was het effect en hoe neem je je inzicht mee naar een volgende situatie?",
    steps: [
      ["Situatie", "Welke concrete situatie wil je onderzoeken?", "Wat gebeurde er vlak vóór het moment dat je wilt onderzoeken?", "Wat nam je zelf waar en wat vulde je achteraf in?"],
      ["Taak", "Wat was jouw rol en verantwoordelijkheid?", "Wat wilde de cliënt bereiken en hoe wist je dat?", "Wat werd er van jou verwacht en waar had je zelf invloed op?"],
      ["Actie", "Wat deed of zei je op het beslissende moment?", "Welke opties zag je toen?", "Welke afweging maakte dat je juist zo handelde?"],
      ["Resultaat", "Wat veranderde er door jouw handelen?", "Waaraan merkte je het effect op de cliënt of diens dagelijks handelen?", "Welke andere factoren kunnen het resultaat verklaren?"],
      ["Reflectie", "Wat leer je over je eigen handelen?", "Welke aanname speelde mee en waarop baseerde je die?", "Wat zou de cliënt of je begeleider als sterk punt of verbeterpunt kunnen zien?", "Hoe beïnvloedde wat je voelde je reactie? Welke twee alternatieven zie je, en wat zou elk voor de cliënt betekenen?"],
      ["Transfer", "In welke andere situatie is dit inzicht bruikbaar?", "Wat hebben beide situaties gemeen?", "Wat vraagt de andere context van je aanpak?"]
    ]
  },
  korthagen: {
    name: "Korthagen",
    description: "Onderzoek hoe je een situatie beleefde. Verken wat je dacht, voelde, wilde en deed, en probeer een alternatief uit.",
    steps: [
      ["Handelen", "Welk moment uit je praktijk wil je onderzoeken?", "Wat gebeurde er en wat was jouw aandeel?", "Wat wilde je op dat moment bereiken?"],
      ["Terugblikken", "Wat dacht, voelde, wilde en deed je op dat moment?", "Wanneer merkte je het gevoel op en wat deed je vervolgens?", "Wat zag je bij de ander en wat vermoed je over diens beleving?"],
      ["Bewustwording", "Wat was voor jou de kern van deze ervaring?", "Hoe hing je gevoel samen met wat je belangrijk vond of nodig had?", "Welk patroon herken je en welke andere verklaring is mogelijk?"],
      ["Alternatieven", "Welke andere reacties passen bij wat je nu begrijpt?", "Wat zou veranderen als je één van je aannames toetst?", "Wat zijn de mogelijke gevolgen van twee alternatieven voor jou en de cliënt?"],
      ["Uitproberen", "Welk alternatief kies je om uit te proberen, en waarom?", "Wat maakt dit alternatief passend bij deze cliënt en situatie?", "Onder welke omstandigheden zou je een andere aanpak kiezen?"]
    ]
  }
};

const writingHelp = {
  starrt: [
    ["Kies één moment dat iets zegt over je leerdoel. Schrijf in de ik-vorm en beschrijf de situatie in de verleden tijd.", "Tijdens het oefenen van een keukenactiviteit gaf ik uitleg terwijl de cliënt materiaal pakte."],
    ["Benoem kort wat jouw opdracht was en wat de cliënt wilde kunnen.", "Mijn taak was om samen met de cliënt te onderzoeken welke volgorde van handelingen haalbaar was."],
    ["Beschrijf precies wat je zelf deed of zei. Kies de handelingen die ertoe deden voor de uitkomst.", "Ik demonstreerde de volledige volgorde en vroeg daarna of alles duidelijk was."],
    ["Onderbouw je beschrijving met iets wat je zag of hoorde. Benoem je interpretatie als je die toevoegt.", "De cliënt vroeg opnieuw welke stap eerst kwam. Ik vermoedde dat ik te veel stappen tegelijk had uitgelegd."],
    ["Neem hier de ruimte. Verbind wat je dacht en voelde met je gedrag, het effect en je leerdoel. Kijk welke feedback of theorie uit je opleiding je uitleg ondersteunt of bijstelt.", "Ik voelde tijdsdruk en nam aan dat voordoen tijd zou besparen. Daardoor vroeg ik pas aan het eind wat duidelijk was. Ik wil eerder nagaan of mijn uitleg aansluit."],
    ["Benoem waar je inzicht ook bruikbaar is en hoe je het aanpast aan die context.", "Ook bij een aankleedoefening wil ik ruimte geven voor eigen keuzes. Bij een cliënt die minder makkelijk praat, kan ik twee opties voordoen."]
  ],
  korthagen: [
    ["Kies één moment waarop je nieuwsgierig werd naar je eigen reactie. Leg uit hoe het moment aansluit bij je leerdoel.", "Ik wilde een cliënt ruimte geven om zelf een oplossing te kiezen tijdens een aankleedoefening."],
    ["Zet willen, denken, voelen en doen eerst op een rij. Beschrijf apart wat je bij de cliënt waarnam en wat je over diens beleving vermoedde.", "Ik wilde afwachten, dacht dat de cliënt vastliep en voelde onrust. Ik gaf een aanwijzing. De cliënt hield even stil. Ik wist nog niet hoe die pauze bedoeld was."],
    ["Onderzoek het verband tussen je gevoel, je aanname, je handelen en de context. Zoek een aanwijzing die je eerste verklaring ondersteunt of waardoor je eraan twijfelt.", "Ik nam aan dat de stilte betekende dat de cliënt hulp nodig had. Mijn onrust maakte dat ik de stilte snel invulde. Misschien was de cliënt nog opties aan het afwegen."],
    ["Vergelijk twee reacties op hetzelfde moment. Benoem per reactie wat die vraagt van jou en wat die mogelijk betekent voor de cliënt.", "Ik kan kort afwachten om ruimte te geven of vragen of de cliënt wil dat ik meedenk. Die vraag geeft de cliënt keuze, maar kan ook het nadenken onderbreken."],
    ["Kies één alternatief uit de vorige stap en onderbouw je keuze. Werk de uitvoering uit in je actieplan.", "Ik kies ervoor bij een pauze eerst denktijd te geven. De cliënt krijgt zo ruimte om zelf een oplossing te zoeken."]
  ]
};

const reviewChecks = [
  "Ik beschrijf één concreet moment en verbind dit aan een leerdoel of competentie.",
  "Ik leg uit hoe wat ik dacht, voelde of wilde mijn handelen beïnvloedde.",
  "Ik maak duidelijk wat ik waarnam en wat mijn interpretatie is.",
  "Ik laat zien wat de feedback veranderde in mijn analyse en verbind waar passend theorie aan mijn ervaring.",
  "Mijn leeractie zegt wat ik ga doen, wanneer ik dit doe en hoe ik het effect beoordeel.",
  "Ik heb mijn uitwerking naast het format en de beoordelingscriteria van mijn opleiding gelegd."
];

const feedbackStep = [
  "Feedback en herziening",
  "Welke feedback helpt je verder en wat verander je daardoor?",
  "Welke concrete vraag stel je aan een medestudent, docent of praktijkbegeleider?",
  "Welk deel van je oorspronkelijke reflectie moet je na de feedback nuanceren of concreter maken?"
];
const followStep = [
  "Actieplan en leervraag",
  "Wat wil je leren en hoe ga je dat oefenen?",
  "Welk klein experiment helpt je om je leervraag te beantwoorden?",
  "Welke waarneming of reactie vertelt je of je aanpak helpt?"
];
const feedbackFields = [
  ["vraag", "Mijn feedbackvraag"], ["reactie", "Ontvangen feedback"],
  ["herziening", "Wat heb ik aangepast en waarom?"]
];
const followFields = [
  ["leervraag", "Mijn leervraag"],
  ["leeractie", "Mijn concrete oefenactie"],
  ["oefenmoment", "In welke praktijksituatie wil ik oefenen?"],
  ["bewijs", "Waaraan merk ik of mijn actie helpt?"],
  ["steun", "Wie of wat kan mij helpen?"]
];

const app = document.querySelector("#main");
const storageLabel = document.querySelector("#storage");
const storeKey = "reflectiewerkplaats-v1";
const cookieKey = "reflectie_laatst";
const savedStatus = "Concepten blijven in deze browser.";
let entries = [];
let previousEntry = "";
let storageIssue = false;

try {
  entries = JSON.parse(localStorage.getItem(storeKey) || "[]");
  if (!Array.isArray(entries)) entries = [];
  entries = entries.filter(entry => entry && typeof entry.id === "string" &&
    Object.prototype.hasOwnProperty.call(methods, entry.method) && entry.answers && typeof entry.answers === "object");
  entries.forEach(entry => {
    if (typeof entry.title !== "string") entry.title = "";
    Object.keys(entry.answers).forEach(key => {
      if (typeof entry.answers[key] !== "string") delete entry.answers[key];
    });
  });
} catch {
  storageIssue = true;
  storageLabel.textContent = "Browseropslag is niet beschikbaar.";
}

function escapeHtml(value = "") {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

function save() {
  try {
    localStorage.setItem(storeKey, JSON.stringify(entries));
    storageIssue = false;
    storageLabel.textContent = savedStatus;
  } catch {
    storageIssue = true;
    storageLabel.textContent = "Opslaan mislukt. Download een PDF vóór je dit tabblad sluit.";
  }
}

function readCookies() {
  try {
    return document.cookie.split(/;\s*/);
  } catch {
    return [];
  }
}

function remember(id) {
  const secure = location.protocol === "https:" ? "; Secure" : "";
  try {
    document.cookie = cookieKey + "=" + id + "; Max-Age=" + (id ? 31536000 : 0) + "; Path=/; SameSite=Lax" + secure;
  } catch {
    // De portfolio-opslag werkt los van cookies.
  }
}

function go(id, index = 0) {
  location.hash = "reflectie/" + id + "/" + index;
}

function newEntryId() {
  return window.crypto && typeof window.crypto.randomUUID === "function" ? window.crypto.randomUUID() :
    Date.now().toString(36) + "-" + Math.random().toString(36).slice(2);
}

function newEntry(method, source = "") {
  const id = newEntryId();
  entries.unshift({id, method, source, title: "", answers: {}, created: new Date().toISOString(), step: 0});
  save();
  go(id);
}

function titleOf(entry) {
  return entry.title.trim() || "Reflectie zonder titel";
}

function stepsFor(entry) {
  return [...methods[entry.method].steps, feedbackStep, followStep, ["Overzicht"]];
}

function fieldsFor(entry, index) {
  const modelCount = methods[entry.method].steps.length;
  if (index === modelCount) return feedbackFields;
  if (index === modelCount + 1) {
    return followFields.concat(entry.answers.uitkomst ? [["uitkomst", "Eerder genoteerde uitkomst"]] : [],
      entry.answers.nieuweVraag ? [["nieuweVraag", "Eerder genoteerde bijstelling"]] : [],
      entry.answers.inzicht ? [["inzicht", "Eerder genoteerd inzicht"]] : [],
      entry.answers.transfer ? [["transfer", "Eerder genoteerde toepassing"]] : []);
  }
  const answer = ["stap" + index, "Jouw reflectie"];
  return index === 0 ? [["leerdoel", "Leerdoel of competentie"], answer] : [answer];
}

function completedCount(entry) {
  return methods[entry.method].steps.filter((_, index) =>
    (entry.answers["stap" + index] || "").trim()
  ).length;
}

const routePlan = [
  ["Oriënteer je", "Lees hoe je een reflectieverslag opbouwt."],
  ["Oefen met vragen", "Koppel coachvragen aan onderdelen van een reflectie."],
  ["Schrijf je eigen reflectie", "Kies een model en werk toe naar een leeractie."]
];

const quiz = [
  ["STARRT", "Wat wilde de cliënt bereiken en waar was ik zelf verantwoordelijk voor?",
    ["Situatie", "Taak", "Resultaat"], 1, "Bij Taak beschrijf je je rol en het doel dat je met de cliënt had."],
  ["STARRT", "Wat zag of hoorde ik direct nadat ik een aanwijzing gaf?",
    ["Resultaat", "Actie", "Reflectie"], 0, "Bij Resultaat beschrijf je wat je handelen opleverde. Wat je zag of hoorde helpt je om dat te onderbouwen."],
  ["Korthagen", "Wat dacht, voelde, wilde en deed ik vlak voordat ik ingreep?",
    ["Bewustwording", "Alternatieven", "Terugblikken"], 2, "Bij Terugblikken verken je wat er in het moment bij jou speelde."],
  ["Korthagen", "Hoe zorgde mijn ongemak met de stilte ervoor dat ik het initiatief overnam?",
    ["Bewustwording", "Handelen", "Uitproberen"], 0, "Bij Bewustwording onderzoek je hoe je gevoel, aannames en gedrag samenhangen."],
  ["STARRT", "In welke andere situatie is dit inzicht bruikbaar en hoe pas ik mijn aanpak daar aan?",
    ["Reflectie", "Transfer", "Resultaat"], 1, "Bij Transfer onderzoek je hoe je een inzicht meeneemt naar een andere situatie."]
];

const lessonKey = "reflectiewerkplaats-oefening-v1";
let lessonStage = 0;
try {
  lessonStage = Math.min(2, Math.max(0, Number(localStorage.getItem(lessonKey)) || 0));
} catch {
  // De route blijft binnen het geopende tabblad beschikbaar.
}

function openLessonStage(stage, heading) {
  lessonStage = Math.max(lessonStage, stage);
  try {
    localStorage.setItem(lessonKey, String(lessonStage));
  } catch {
    // De route blijft binnen het geopende tabblad beschikbaar.
  }
  const target = document.querySelector(heading);
  target.closest("section").hidden = false;
  target.focus();
}

function practiceMarkup() {
  return '<section class="section panel lesson-section" aria-labelledby="practice-heading"' +
    (lessonStage < 1 ? ' hidden' : '') + '><p class="eyebrow">Stap 2 · Oefenen</p>' +
    '<h2 id="practice-heading" tabindex="-1">Welke coachvraag past waar?</h2>' +
    '<p class="practice-case"><strong>Fictieve situatie</strong> Tijdens een keukenactiviteit valt de cliënt stil. Student Sam voelt onrust en geeft meteen een aanwijzing. De cliënt zegt daarna dat die nog aan het nadenken was.</p>' +
    '<p>Kies per vraag het onderdeel waarvoor die vraag het meest helpt. Na het nakijken kun je je antwoorden aanpassen.</p>' +
    '<form id="practice-form">' + quiz.map(([model, question, options], index) =>
      '<fieldset class="practice-item"><legend>' + (index + 1) + '. ' + model + ' · ' + question + '</legend>' +
      options.map((option, position) => '<label><input type="radio" name="vraag' + index + '" value="' +
        position + '" required> ' + option + '</label>').join("") +
      '<p class="practice-feedback" hidden></p></fieldset>'
    ).join("") + '<div class="actions"><button type="submit">Bekijk de feedback</button></div>' +
    '<p id="practice-summary" role="status"></p></form>' +
    '<button data-start-writing' + (lessonStage < 2 ? ' hidden' : '') + '>Ga naar je eigen reflectie</button></section>';
}

const modelChoice = {
  starrt: ["Mijn handelen onderzoeken", "Welk effect had mijn keuze op het dagelijks handelen van de cliënt?"],
  korthagen: ["Mijn beleving begrijpen", "Wat voelde ik op het beslissende moment en hoe beïnvloedde dat mijn reactie?"],
  beide: ["Ik twijfel nog", "Wil je onderzoeken wat je deed en wat het opleverde, of wat je voelde en waarom je zo reageerde? Hetzelfde moment kan bij beide modellen passen."]
};

function cards() {
  return '<div class="grid model-grid">' + Object.entries(methods).map(([key, method]) =>
    '<article class="card model-card" data-model="' + key + '"><span class="chip">' + method.steps.length +
    ' stappen</span><h3>' + method.name + '</h3><p>' + method.description + '</p>' +
    '<details class="model-outline"><summary>Bekijk de opbouw</summary><ol>' +
    method.steps.map(([name, question]) => '<li><strong>' + name + '</strong> ' + question + '</li>').join("") +
    '</ol></details><button data-new="' + key + '">Kies ' + method.name + '</button></article>'
  ).join("") + "</div>";
}

function orientationVideo(id, model) {
  return '<button type="button" class="orientation-video video-preview" data-video="' + id +
    '" data-video-title="' + model + '" aria-label="Bekijk de uitleg over ' + model + '">' +
    '<span class="video-play" aria-hidden="true"></span><span>Bekijk de uitleg</span></button>';
}

function renderStart() {
  const cookie = readCookies().find(item => item.startsWith(cookieKey + "="));
  const lastId = cookie && cookie.split("=")[1];
  const last = entries.find(entry => entry.id === lastId) || entries[0];
  const source = entries.find(entry => entry.id === previousEntry);
  app.innerHTML = '<section class="hero"><div class="hero-copy"><p class="eyebrow">Ergotherapie · Jaar 2</p>' +
    '<h1>Van ervaring naar je volgende stap</h1><p>Kies een moment uit je praktijk, onderzoek wat er speelde en bepaal zelf wat je de volgende keer wilt uitproberen.</p>' +
    '<div class="actions"><button data-scroll-orientation>Begin met oriënteren</button>' +
    (last ? '<a class="button secondary" href="#reflectie/' + last.id + '/' + last.step + '">Ga verder met je reflectie</a>' : '') +
    '</div></div><div class="hero-image" aria-hidden="true"></div></section>' +
    '<section class="section" aria-labelledby="plan-heading"><h2 id="plan-heading">Jouw stappenplan</h2><ol class="route-plan">' +
    routePlan.map(([name, detail], index) => '<li><span class="route-number">' + (index + 1) + '</span><strong>' +
      name + '</strong><span>' + detail + '</span></li>').join("") + '</ol>' +
    '</section><section class="section panel lesson-section" aria-labelledby="orientation-heading">' +
    '<p class="eyebrow">Stap 1 · Oriënteren</p><h2 id="orientation-heading" tabindex="-1">Zo schrijf je een reflectieverslag</h2>' +
    '<p>Kies één concreet moment dat past bij je leerdoel. Schrijf in de ik-vorm en beschrijf kort wat er gebeurde. Onderzoek daarna waarom je zo reageerde, wat je ervan leerde en wat je wilt uitproberen.</p>' +
    '<div class="grid orientation-models"><div><h3>STARRT</h3>' + orientationVideo("-E2_1ZnSDX0", "STARRT") +
    '<p>Beschrijf de situatie, je taak, je actie en het resultaat. Onderzoek bij Reflectie je keuzes. Beschrijf bij Transfer waar je inzicht ook bruikbaar is. In je actieplan leg je vast wat je gaat oefenen.</p>' +
    '<a class="video-link" href="https://www.youtube.com/watch?v=-E2_1ZnSDX0" target="_blank" rel="noopener" aria-label="Open op YouTube: STARRT">Open op YouTube</a></div>' +
    '<div><h3>Korthagen</h3>' + orientationVideo("5UBArx8XiyY", "Korthagen") +
    '<p>Blik terug op wat je dacht, voelde, wilde en deed. Onderzoek bij Bewustwording de samenhang daartussen. Vergelijk alternatieven en kies er één om uit te proberen.</p>' +
    '<a class="video-link" href="https://youtu.be/5UBArx8XiyY" target="_blank" rel="noopener" aria-label="Open op YouTube: Korthagen">Open op YouTube</a></div></div>' +
    '<p>Lees eventueel verder bij <a href="https://www.scribbr.nl/stage/reflectieverslag-en-procesverslag/">Scribbr</a> of <a href="https://tesify.nl/reflectieverslag-schrijven/">Tesify</a>.</p>' +
    '<button data-start-practice>Start de oefening</button></section>' + practiceMarkup() +
    '<section class="section model-section" aria-labelledby="model-heading"' + (lessonStage < 2 ? ' hidden' : '') +
    '><p class="eyebrow">Stap 3 · Zelf schrijven</p><h2 id="model-heading" tabindex="-1">Schrijf je eigen reflectie</h2><h3>Welk model past bij jouw vraag?</h3>' +
    (source ? '<p>Je maakt een vervolg op <strong>' + escapeHtml(titleOf(source)) + '</strong>. Kies wat je deze keer wilt onderzoeken.</p>' :
      '<p>Kies wat je wilt onderzoeken aan één moment uit je stage, practicum of simulatie.</p>') +
    '<div class="choice-buttons" role="group" aria-label="Wat wil je onderzoeken?">' +
    Object.entries(modelChoice).map(([key, [label]]) => '<button class="secondary" data-choice="' + key +
      '" aria-pressed="false">' + label + '</button>').join("") + '</div>' +
    '<p id="choice-response" class="choice-response" aria-live="polite" hidden></p>' + cards() +
    '</section>';
}

function chooseLens(key) {
  app.querySelectorAll("[data-choice]").forEach(button =>
    button.setAttribute("aria-pressed", String(button.dataset.choice === key))
  );
  app.querySelectorAll("[data-model]").forEach(card =>
    card.classList.toggle("suggested", card.dataset.model === key)
  );
  const response = document.querySelector("#choice-response");
  const suggestion = methods[key] ? methods[key].name + " kan hierbij passen. " : "";
  response.textContent = suggestion + modelChoice[key][1];
  response.hidden = false;
}

function renderPortfolio() {
  app.innerHTML = '<p class="eyebrow">Ergotherapie · Jaar 2</p><h1>Mijn portfolio</h1>' +
    '<p>Open een reflectie of ga verder met de planning en terugblik in je notebook.</p>' +
    '<div class="actions"><a class="button" href="#start">Nieuwe reflectie</a></div><section class="section">' +
    (entries.length ? entries.map(entry => {
      const answered = completedCount(entry);
      const total = methods[entry.method].steps.length;
      const feedback = (entry.answers.herziening || "").trim() ? " · Herziening vastgelegd" : "";
      return '<article class="entry"><h2>' + escapeHtml(titleOf(entry)) + '</h2><p class="muted">' +
        methods[entry.method].name + ' · ' + answered + ' van ' + total + ' modelstappen ingevuld' + feedback +
        '</p><div class="actions"><a class="button" href="#reflectie/' + entry.id + '/' + entry.step +
        '">Open reflectie</a><a class="button secondary" href="' + notebookHref(entry) +
        '">Open notebook</a><button class="secondary" data-pdf="' + entry.id +
        '">Download PDF</button><button class="secondary danger" data-delete="' + entry.id + '">Verwijder</button></div></article>';
    }).join("") : '<div class="panel">Je hebt nog geen reflecties.</div>') + '</section>';
}

function sectionsFor(entry) {
  return stepsFor(entry).slice(0, -1).map(([heading], index) => [
    heading,
    fieldsFor(entry, index).map(([key, label]) => [label, entry.answers[key] || ""])
  ]);
}

function checkDraft(entry) {
  const {answers, method} = entry;
  const model = methods[method];
  const analysisIndex = method === "starrt" ? 4 : 2;
  const nudges = [
    ["leerdoel", 0, "Verbind de ervaring aan een leerdoel of competentie."],
    ["leervraag", model.steps.length + 1, "Formuleer wat je over je eigen handelen wilt leren."],
    ["leeractie", model.steps.length + 1, "Schrijf op welk gedrag je gaat oefenen."],
    ["oefenmoment", model.steps.length + 1, "Beschrijf in welke praktijksituatie je wilt oefenen."],
    ["bewijs", model.steps.length + 1, "Bepaal vooraf waaraan je merkt of de actie helpt."]
  ];
  model.steps.forEach(([name], index) => {
    nudges.push(["stap" + index, index, "Vul de stap " + name + " aan."]);
  });
  const tips = nudges.filter(([key]) => !(answers[key] || "").trim());
  const analysis = (answers["stap" + analysisIndex] || "").trim();
  if (analysis && !/\b(omdat|doordat|waardoor|daarom|daardoor|aangezien|zodat)\b/i.test(analysis)) {
    tips.push(["", analysisIndex, "Lees je analyse terug. Leg je uit hoe je gedachte, gevoel of aanname je keuze beïnvloedde?"]);
  }
  const learningQuestion = (answers.leervraag || "").trim();
  if (learningQuestion && !/\?$/.test(learningQuestion)) {
    tips.push(["", model.steps.length + 1, "Kun je je leervraag formuleren als een vraag die je tijdens het oefenen kunt onderzoeken?"]);
  }

  const result = app.querySelector("#draft-check-result");
  result.innerHTML = tips.length ? "<ul>" + tips.map(([, step, message]) =>
    '<li>' + message + ' <button class="secondary" data-step="' + step + '">Open ' +
    stepsFor(entry)[step][0] + '</button></li>'
  ).join("") + "</ul>" : "<p>De gecontroleerde onderdelen zijn ingevuld. Lees je analyse terug en kijk of je concrete waarnemingen je uitleg ondersteunen.</p>";
  result.focus();
}

function renderEditor(entry, index) {
  const steps = stepsFor(entry);
  const review = index === steps.length - 1;
  const [heading, prompt, ...questions] = steps[index];
  if (!review && (heading === "Reflectie" || heading === "Bewustwording")) {
    questions.push("Welke waarneming ondersteunt je verklaring en wat zou je van gedachten doen veranderen?");
  }
  const source = entries.find(item => item.id === entry.source);
  const latestLog = source && latestNotebookLog(source);
  const guidance = writingHelp[entry.method][index];
  const example = guidance ? '<details><summary>Schrijfhulp en voorbeeld</summary><p>' + guidance[0] +
    '</p><p><strong>Fictief praktijkvoorbeeld</strong><br>' + guidance[1] + '</p></details>' : "";
  const checklist = '<details><summary>Controleer je reflectie vóór je exporteert</summary><ul>' +
    reviewChecks.map(check => '<li>' + check + '</li>').join("") + '</ul></details>';
  const draftCheck = '<section class="draft-check" aria-labelledby="draft-check-heading">' +
    '<h2 id="draft-check-heading">Check je concept</h2><p>Deze check signaleert lege onderdelen en geeft schrijfvragen bij je analyse en leervraag. Je tekst blijft in deze browser.</p>' +
    '<button data-check-draft>Check mijn reflectie</button><div id="draft-check-result" tabindex="-1" aria-live="polite"></div></section>';
  const isFeedback = index === methods[entry.method].steps.length;
  const isPlan = index === methods[entry.method].steps.length + 1;
  const planPrompt = isPlan ? '<div class="coach-plan"><strong>Coachvraag</strong><p>Maak je leervraag onderzoekbaar. Bijvoorbeeld: “Hoe kan ik denktijd geven terwijl ik beschikbaar blijf voor hulp?” Na je actieplan kun je in het notebook momenten plannen en bijhouden wat je leert.</p></div>' : "";
  const help = isFeedback ? '<p>Deel je concept en stel je vraag aan iemand die feedback kan geven. Kom terug met de reactie, werk je eerdere antwoorden bij en noteer hieronder welk inzicht je hebt aangescherpt. Beschrijf welke feedback daartoe leidde en eventueel welke theorie uit je opleiding je helpt om het te verklaren.</p>' : "";
  const notebookLink = '<a class="button' + (review ? ' secondary' : '') + '" href="' + notebookHref(entry) +
    '">' + (review ? 'Open mijn notebook' : 'Plan mijn ontwikkeling') + '</a>';
  const fields = review ? "" : fieldsFor(entry, index).map(([key, label]) =>
    '<div class="field"><label for="' + key + '">' + label + '</label><textarea id="' + key +
    '" data-answer="' + key + '">' + escapeHtml(entry.answers[key]) + '</textarea></div>'
  ).join("");
  app.innerHTML = '<a href="#portfolio">← Mijn portfolio</a><div class="workspace"><aside><ol class="steps" aria-label="Reflectiestappen">' +
    steps.map(([name], position) => '<li><button data-step="' + position + '"' +
      (position === index ? ' aria-current="step"' : '') + '>' + (position + 1) + '. ' + name + '</button></li>').join("") +
    '</ol></aside><section class="panel"><p class="eyebrow">' + methods[entry.method].name + ' · Stap ' + (index + 1) + ' van ' +
    steps.length + '</p><h1>' + heading + '</h1>' +
    (source ? '<details><summary>Leeractie uit je vorige reflectie</summary><p>' +
      escapeHtml(titleOf(source)) + '</p><pre>' + escapeHtml([source.answers.leervraag, source.answers.leeractie, (latestLog && latestLog.observation) || source.answers.uitkomst, (latestLog && latestLog.followUp) || source.answers.nieuweVraag].filter(value => value && value.trim()).join("\n\n") || "Vul je eerdere leeractie aan.") + '</pre></details>' : '') +
    (index === 0 || review ? '<div class="field"><label for="title">Titel van je reflectie</label><input id="title" maxlength="160" value="' +
      escapeHtml(entry.title) + '" placeholder="Bijvoorbeeld: een hulpvraag verhelderen"></div>' : '') +
    (index === 0 ? '<small>Beschrijf de situatie zonder namen of andere herkenbare cliëntgegevens.</small>' : '') +
    (review ? '<p>Lees je antwoorden terug. Gebruik de stappen om iets aan te vullen of te herzien.</p>' + draftCheck + checklist + '<div id="review">' +
      sectionsFor(entry).map(([name, values], position) => '<details><summary>' + name + '</summary>' +
        values.map(([label, answer]) => '<h3>' + label + '</h3><pre>' + escapeHtml(answer.trim() || "Nog in te vullen") + '</pre>').join("") +
        '<button class="secondary" data-step="' + position + '">Bewerk stap</button></details>').join("") +
      '</div>' : '<p>' + prompt + '</p>' + help + planPrompt + '<details class="coach-questions"' + (isPlan ? ' open' : '') + '><summary>Vragen om verder te denken</summary><ul>' +
      questions.map(question => '<li>' + question + '</li>').join("") + '</ul></details>' + example + fields) +
    '<small class="status" id="status" aria-live="polite">' +
    (storageIssue ? "Opslaan in deze browser is niet gelukt." : "Wijzigingen worden automatisch opgeslagen.") + '</small><div class="actions">' +
    (index > 0 ? '<button class="secondary" data-step="' + (index - 1) + '">Vorige stap</button>' : '') +
    (review ? '<button data-pdf="' + entry.id + '">Download PDF</button><button class="secondary" data-follow="' + entry.id +
      '">Start vervolgreflectie</button>' + notebookLink : isPlan ?
      notebookLink + '<button class="secondary" data-step="' + (index + 1) + '">Naar overzicht</button>' :
      '<button data-step="' + (index + 1) + '">Volgende stap</button>') +
    '</div></section></div>';
}

function current() {
  const [view, id, position] = location.hash.slice(1).split("/");
  const isNotebook = view === "notebook";
  const entry = entries.find(item => (isNotebook ? encodeURIComponent(item.id) : item.id) === id);
  if (!entry) return {};
  const index = Number(position);
  return {entry, isNotebook, index: Number.isInteger(index) && index >= 0 && index < stepsFor(entry).length ? index : 0};
}

function render() {
  const {entry, index, isNotebook} = current();
  const route = location.hash === "#portfolio" || entry ? "#portfolio" : "#start";
  document.querySelectorAll("nav a").forEach(link => {
    if (link.hash === route) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
  if (entry && isNotebook) {
    renderNotebook(entry);
  } else if (entry) {
    entry.step = index;
    save();
    remember(entry.id);
    renderEditor(entry, index);
  } else if (route === "#portfolio") {
    renderPortfolio();
  } else {
    renderStart();
  }
}

app.addEventListener("input", event => {
  const {entry} = current();
  if (!entry) return;
  if (event.target.id === "title") entry.title = event.target.value;
  else if (event.target.dataset.answer) entry.answers[event.target.dataset.answer] = event.target.value;
  else return;
  save();
  const status = document.querySelector("#status");
  const message = storageIssue ? "Opslaan in deze browser is niet gelukt." : "Opgeslagen in deze browser.";
  if (status.textContent !== message) status.textContent = message;
});

app.addEventListener("change", event => {
  if (event.target.id === "notebook-kind") {
    document.querySelector("#notebook-kind-hint").textContent = notebookPrompts[event.target.value];
  } else if (event.target.name === "strategy" && event.target.value === "cue" && event.target.checked) {
    app.querySelector(".notebook-cue").open = true;
  }
});

app.addEventListener("submit", event => {
  if (event.target.id === "notebook-plan" || "notebookLog" in event.target.dataset) {
    event.preventDefault();
    handleNotebookSubmit(current().entry, event.target);
    return;
  }
  if (event.target.id !== "practice-form") return;
  event.preventDefault();
  const answers = new FormData(event.target);
  let score = 0;
  event.target.querySelectorAll(".practice-feedback").forEach((feedback, index) => {
    const [, , options, correct, explanation] = quiz[index];
    const isCorrect = answers.get("vraag" + index) === String(correct);
    score += Number(isCorrect);
    feedback.textContent = (isCorrect ? "Klopt. " : "Deze vraag past het best bij " + options[correct] + ". ") + explanation;
    feedback.classList.toggle("try-again", !isCorrect);
    feedback.hidden = false;
  });
  document.querySelector("#practice-summary").textContent =
    score + " van " + quiz.length + " vragen goed. Lees de uitleg en probeer het opnieuw of ga verder.";
  document.querySelector("[data-start-writing]").hidden = false;
});

app.addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button) return;
  const data = button.dataset;
  if (Object.keys(data).some(key => key.startsWith("notebook"))) {
    handleNotebookClick(current().entry, data);
  } else if ("scrollOrientation" in data) {
    document.querySelector("#orientation-heading").focus();
  } else if ("startPractice" in data) {
    openLessonStage(1, "#practice-heading");
  } else if ("startWriting" in data) {
    openLessonStage(2, "#model-heading");
  } else if (data.video) {
    const player = document.createElement("iframe");
    player.className = "orientation-video";
    player.src = "https://www.youtube-nocookie.com/embed/" + data.video + "?autoplay=1";
    player.title = "Uitlegvideo over " + data.videoTitle;
    player.referrerPolicy = "strict-origin-when-cross-origin";
    player.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
    player.allowFullscreen = true;
    button.replaceWith(player);
    player.focus();
  } else if ("checkDraft" in data) {
    checkDraft(current().entry);
  } else if (data.choice) {
    chooseLens(data.choice);
  } else if (data.new && lessonStage === 2) {
    newEntry(data.new, previousEntry);
    previousEntry = "";
  } else if (data.step !== undefined) {
    go(current().entry.id, Number(data.step));
  } else if (data.pdf) {
    downloadPdf(entries.find(entry => entry.id === data.pdf));
  } else if (data.follow) {
    previousEntry = data.follow;
    location.hash = "start";
  } else if (data.delete) {
    const entry = entries.find(item => item.id === data.delete);
    if (entry && confirm("Wil je ‘" + titleOf(entry) + "’ definitief uit deze browser verwijderen?")) {
      entries = entries.filter(item => item.id !== data.delete);
      if (previousEntry === data.delete) previousEntry = "";
      if (readCookies().includes(cookieKey + "=" + data.delete)) remember("");
      save();
      render();
      focusHeading();
    }
  }
});

function focusHeading() {
  const heading = app.querySelector("h1");
  heading.tabIndex = -1;
  heading.focus();
  window.scrollTo(0, 0);
}

window.addEventListener("hashchange", () => {
  render();
  focusHeading();
});
render();

// PDF's ingebouwde Helvetica gebruikt Windows-1252 voor de tekencodering.
const pdfSpecial = "€\u0000‚ƒ„…†‡ˆ‰Š‹Œ\u0000Ž\u0000\u0000‘’“”•–—˜™š›œ\u0000žŸ";

function pdfText(value) {
  return Array.from(value.normalize("NFC"), char => {
    const code = char.charCodeAt(0);
    const special = pdfSpecial.indexOf(char);
    const byte = (code >= 32 && code <= 126) || (code >= 160 && code <= 255)
      ? code : special >= 0 && code !== 0 ? 128 + special : 63;
    return byte.toString(16).padStart(2, "0");
  }).join("");
}

function wrapText(value, size) {
  const context = document.createElement("canvas").getContext("2d");
  context.font = size + "px Arial";
  const lines = [];
  for (const paragraph of value.split(/\r?\n/)) {
    let line = "";
    for (const word of paragraph.split(/\s+/)) {
      const proposed = line ? line + " " + word : word;
      if (context.measureText(proposed).width <= 490) {
        line = proposed;
        continue;
      }
      if (line) lines.push(line);
      line = "";
      for (const char of word) {
        if (context.measureText(line + char).width > 490) {
          lines.push(line);
          line = "";
        }
        line += char;
      }
    }
    lines.push(line);
  }
  return lines;
}

function downloadPdf(entry, notebookOnly = false) {
  if (!entry) return;
  const pages = [[]];
  let height = 790;
  function paragraph(value, size, gap = 0, keepWithNext = false) {
    const lines = wrapText(value, size);
    if (keepWithNext && height - lines.length * (size + 5) - gap < 62) {
      pages.push([]);
      height = 790;
    }
    for (const line of lines) {
      if (height < 50) {
        pages.push([]);
        height = 790;
      }
      pages[pages.length - 1].push("BT /F1 " + size + " Tf 52 " + height + " Td <" + pdfText(line) + "> Tj ET");
      height -= size + 5;
    }
    height -= gap;
  }

  paragraph((notebookOnly ? "Notebook: " : "") + titleOf(entry), 22, 4);
  paragraph("Reflectiewerkplaats · Ergotherapie jaar 2 · " + methods[entry.method].name, 11, 6);
  paragraph("Aangemaakt op " + new Intl.DateTimeFormat("nl-NL", {dateStyle: "long"}).format(new Date(entry.created)), 11, 16);
  const source = entries.find(item => item.id === entry.source);
  if (source) paragraph("Vervolg op: " + titleOf(source), 11, 12);
  const sections = notebookOnly ? notebookPdfSection(entry) : sectionsFor(entry);
  for (const [heading, values] of sections) {
    paragraph(heading, 15, 3, true);
    for (const [label, answer] of values) {
      if (values.length > 1) paragraph(label, 11, 2, true);
      paragraph(answer.trim() || "Nog in te vullen", 11, 8);
    }
  }

  const objects = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Count " + pages.length + " /Kids [" + pages.map((_, i) => (4 + 2 * i) + " 0 R").join(" ") + "] >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>"
  ];
  pages.forEach((lines, index) => {
    const contents = 5 + 2 * index;
    const footer = "BT /F1 9 Tf 52 27 Td <" + pdfText("Reflectiewerkplaats · " + (index + 1) + " / " + pages.length) + "> Tj ET";
    const stream = [...lines, footer].join("\n") + "\n";
    objects.push("<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R >> >> /Contents " + contents + " 0 R >>");
    objects.push("<< /Length " + stream.length + " >>\nstream\n" + stream + "endstream");
  });
  let pdf = "%PDF-1.4\n";
  const offsets = [];
  objects.forEach((object, index) => {
    offsets.push(pdf.length);
    pdf += (index + 1) + " 0 obj\n" + object + "\nendobj\n";
  });
  const start = pdf.length;
  pdf += "xref\n0 " + (objects.length + 1) + "\n0000000000 65535 f \n";
  for (const offset of offsets) pdf += String(offset).padStart(10, "0") + " 00000 n \n";
  pdf += "trailer\n<< /Size " + (objects.length + 1) + " /Root 1 0 R >>\nstartxref\n" + start + "\n%%EOF\n";
  const url = URL.createObjectURL(new Blob([pdf], {type: "application/pdf"}));
  const link = document.createElement("a");
  link.href = url;
  link.download = (notebookOnly ? "notebook-" : "") + (entry.title.trim().replace(/[^a-zA-Z0-9À-ÖØ-öø-ÿ-]+/g, "-").replace(/^-|-$/g, "") || "reflectie") + ".pdf";
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 10000);
}
