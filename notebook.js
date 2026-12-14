"use strict";

const notebookKinds = {
  practice: "Oefenmoment",
  review: "Terugblik",
  transfer: "Transfermoment"
};
const notebookStrategies = {
  calendar: ["Tijdblok", "Reserveer tijd voor één haalbare stap."],
  cue: ["Als-dan-plan", "Koppel je stap aan een herkenbaar signaal in de praktijk."],
  flexible: ["Flexibel plannen", "Leg je stap alvast vast en kies later een passend moment."]
};

const notebookPrompts = {
  practice: "Kies één handeling die je zelf kunt oefenen en bepaal waar je op let.",
  review: "Kies wanneer je je observaties terugleest. Je kunt eventueel een medestudent vragen om mee te denken.",
  transfer: "Kies een andere situatie. Wat blijft bruikbaar en wat vraagt om een aangepaste aanpak?"
};

function notebookSources() {
  return '<details class="section"><summary>Waarom deze planningsstrategieën?</summary>' +
    '<p>Een tijdblok zet tijd apart. Een als-dan-plan koppelt gedrag aan een herkenbare aanleiding. Als je planning nog onzeker is, kun je een stap alvast vastleggen en later een datum kiezen. Een plan B helpt je op weg als het eerste moment vervalt.</p>' +
    '<p>Onderzoek naar als-dan-plannen en het bijhouden van voortgang laat gemiddeld gunstige effecten zien op het uitvoeren van doelen. In deze werkplaats kies je zelf welke vorm bij je past en bespreek je desgewenst je volgende stap met een peer.</p>' +
    '<ul><li><a href="https://doi.org/10.1080/10463283.2024.2334563">Sheeran et al. · Meta-analyse van als-dan-plannen</a></li>' +
    '<li><a href="https://doi.org/10.1037/bul0000025">Harkin et al. · Meta-analyse over voortgang bijhouden</a></li>' +
    '<li><a href="https://doi.org/10.1002/ejsp.258">Sniehotta et al. · Actieplanning en omgaan met hindernissen</a></li>' +
    '<li><a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5408091/">Panadero · Overzicht van zelfregulerend leren</a></li>' +
    '<li><a href="https://doi.org/10.1080/02602938.2018.1463354">Carless en Boud · Feedback vertalen naar actie</a></li>' +
    '<li><a href="https://doi.org/10.1111/jpr.12380">Okada · Autonomie in het hoger onderwijs</a></li></ul></details>';
}

function notebookHref(entry) {
  return "#notebook/" + encodeURIComponent(entry.id);
}

function notebookMoments(entry) {
  return Array.isArray(entry.notebook) ? entry.notebook : [];
}

function latestNotebookLog(entry) {
  return notebookMoments(entry).filter(moment => moment.observation || moment.followUp)
    .sort((first, second) => (second.loggedAt || "").localeCompare(first.loggedAt || ""))[0];
}

function notebookField(name, label, value, options = "") {
  return '<label for="notebook-' + name + '">' + label + '</label><textarea id="notebook-' + name +
    '" name="' + name + '"' + options + '>' + escapeHtml(value) + '</textarea>';
}

function formatNotebookDate(date) {
  return new Intl.DateTimeFormat("nl-NL", {day: "numeric", month: "long", year: "numeric"}).format(date);
}

function notebookDateLabel(moment) {
  if (!moment.date) return "Datum nog open";
  const date = new Date(moment.date + "T12:00:00");
  if (Number.isNaN(date.getTime())) return "Datum nog open";
  return formatNotebookDate(date) + (moment.time ? " · " + moment.time : "");
}

function notebookMomentForm(moment, next) {
  const values = moment || {action: next};
  const isEdit = Boolean(moment);
  return '<form id="notebook-plan" class="notebook-form panel" data-moment-id="' +
    escapeHtml(values.id) + '" aria-labelledby="plan-form-heading"><h2 id="plan-form-heading" tabindex="-1">' +
    (isEdit ? "Moment aanpassen" : "Plan een volgend moment") + '</h2>' +
    '<p>Kies wat je wilt doen. Je kunt later een datum toevoegen of je plan aanpassen.</p>' +
    '<div class="field"><label for="notebook-kind">Wat wil je plannen?</label><select id="notebook-kind" name="kind">' +
    Object.entries(notebookKinds).map(([key, label]) => '<option value="' + key + '"' +
      (values.kind === key ? ' selected' : '') + '>' + label + '</option>').join("") + '</select><small id="notebook-kind-hint">' + notebookPrompts[values.kind || "practice"] + '</small></div>' +
    '<fieldset class="notebook-strategies"><legend>Hoe wil je dit plannen?</legend><div class="notebook-choices">' +
    Object.entries(notebookStrategies).map(([key, [label, detail]]) => '<label><input type="radio" name="strategy" value="' + key +
      '"' + ((values.strategy || "flexible") === key ? " checked" : "") + '><span><strong>' +
      label + '</strong><small>' + detail + '</small></span></label>').join("") +
    '</div></fieldset><div class="field">' +
    notebookField("action", "Mijn volgende stap", values.action,
      ' required maxlength="2000" placeholder="Bijvoorbeeld: ik wacht even na mijn vraag en let op wat de cliënt zelf inbrengt."') +
    '</div><details class="notebook-cue"' + (values.cue || values.obstacle || values.strategy === "cue" ? ' open' : '') + '><summary>Geef jezelf een signaal of een plan B</summary>' +
    '<div class="field">' + notebookField("cue", "Als dit gebeurt, dan start ik… (optioneel)", values.cue,
      ' maxlength="1000" placeholder="Als ik merk dat ik meteen uitleg wil geven, dan wacht ik eerst op een reactie."') +
    '</div><div class="field">' + notebookField("obstacle", "Als het tegenzit, dan… (optioneel)", values.obstacle,
      ' maxlength="1000" placeholder="Als de stagedag uitloopt, dan oefen ik dit in het eerstvolgende gesprek."') +
    '</div></details><div class="notebook-dates field">' +
    '<div><label for="notebook-date">Datum (optioneel)</label><input id="notebook-date" type="date" name="date" value="' + escapeHtml(values.date) + '"></div>' +
    '<div><label for="notebook-time">Tijd (optioneel)</label><input id="notebook-time" type="time" name="time" value="' + escapeHtml(values.time) + '"></div>' +
    '<div><label for="notebook-duration">Minuten (optioneel)</label><input id="notebook-duration" type="number" min="1" max="480" name="duration" value="' +
    escapeHtml(values.duration) + '"></div></div><small>Met een starttijd en zonder duur duurt het agenda-item 30 minuten. Een datum zonder starttijd wordt een dagitem.</small>' +
    '<div class="actions"><button type="submit">' + (isEdit ? 'Wijzigingen opslaan' : 'Moment toevoegen') + '</button>' +
    (isEdit ? '<button class="secondary" type="button" data-notebook-cancel>Annuleren</button>' : '') + '</div>' +
    '<p class="status" id="notebook-form-status" role="status"></p></form>';
}

function notebookMomentCard(moment) {
  const id = escapeHtml(moment.id);
  const title = notebookKinds[moment.kind] || "Leermoment";
  const hasLog = Boolean(moment.observation || moment.followUp);
  const updatedDate = moment.loggedAt && formatNotebookDate(new Date(moment.loggedAt));
  return '<li class="notebook-moment panel" id="moment-' + id + '"><p class="eyebrow">' + escapeHtml(notebookDateLabel(moment)) +
    (notebookStrategies[moment.strategy] ? ' · ' + notebookStrategies[moment.strategy][0] : '') + '</p>' +
    '<h3 tabindex="-1">' + title + '</h3><pre>' + escapeHtml(moment.action) + '</pre>' +
    (moment.cue ? '<p><strong>Als-dan-plan</strong></p><pre>' + escapeHtml(moment.cue) + '</pre>' : '') +
    (moment.obstacle ? '<p><strong>Plan B</strong></p><pre>' + escapeHtml(moment.obstacle) + '</pre>' : '') +
    '<div class="actions">' + (moment.date ? '<button class="secondary" data-notebook-calendar="' + id + '">Download agendabestand</button>' : '') +
    '<button class="secondary" data-notebook-edit="' + id + '">Moment aanpassen</button>' +
    '<button class="secondary danger" data-notebook-delete="' + id + '">Verwijder moment</button></div>' +
    '<details class="notebook-log"' + (hasLog ? ' open' : '') + '><summary>Noteer wat je leert</summary>' +
    '<form class="notebook-log-form" data-notebook-log="' + id + '">' +
    (hasLog && updatedDate ? '<p class="muted">Laatst bijgewerkt op ' + escapeHtml(updatedDate) + '.</p>' : '') +
    '<label for="observation-' + id + '">Wat gebeurde er en wat zegt dat over je leervraag?</label>' +
    '<textarea id="observation-' + id + '" name="observation" maxlength="4000">' + escapeHtml(moment.observation) + '</textarea>' +
    '<label for="follow-' + id + '">Wat wil je behouden of bijstellen?</label>' +
    '<textarea id="follow-' + id + '" name="followUp" maxlength="2000">' + escapeHtml(moment.followUp) + '</textarea>' +
    '<div class="actions"><button type="submit">Bewaar mijn terugblik</button>' +
    (moment.followUp ? '<button class="secondary" type="button" data-notebook-next="' + id + '">Plan een vervolgstap</button>' : '') +
    '</div></form></details></li>';
}

function renderNotebook(entry, {edit, next, message = ""} = {}) {
  const {answers} = entry;
  const step = methods[entry.method].steps.length;
  const reflectionHref = "#reflectie/" + encodeURIComponent(entry.id) + "/";
  const peerReady = Boolean((answers.reactie || "").trim() && (answers.herziening || "").trim());
  const moments = notebookMoments(entry).slice().sort((first, second) =>
    (first.date || "9999").localeCompare(second.date || "9999") || (first.time || "").localeCompare(second.time || ""));
  const context = [
    ["Mijn leervraag", answers.leervraag],
    ["Mijn oefenactie", answers.leeractie],
    [entry.method === "starrt" ? "Mijn transfer" : "Mijn gekozen alternatief", answers["stap" + (step - 1)]],
    ["Waaraan merk ik vooruitgang?", answers.bewijs],
    ["Mijn aanpassing na peerfeedback", answers.herziening]
  ].filter(([, value]) => value && value.trim());

  app.innerHTML = '<div class="notebook"><a href="#portfolio">← Mijn portfolio</a>' +
    '<div class="notebook-heading"><p class="eyebrow">Van feedback naar uitvoering</p><h1>Mijn notebook</h1>' +
    '<p>' + escapeHtml(titleOf(entry)) + '</p><p>Plan een kleine stap, probeer die uit en leg vast wat je ervan leert. Gebruik geen herkenbare cliëntgegevens.</p>' +
    '<div class="actions"><a href="' + reflectionHref + (step + 1) + '">Naar mijn actieplan</a>' +
    '<a href="' + reflectionHref + (step + 2) + '">Naar overzicht en PDF</a></div></div>' +
    (peerReady ? '' : '<p class="notebook-notice">Heb je al feedback van een medestudent? <a href="' + reflectionHref + step +
      '">Noteer de feedback en je aanpassingen</a> voordat je je definitieve planning maakt. Je kunt hier alvast een stap voorbereiden.</p>') +
    '<details class="notebook-context"><summary>Bekijk mijn leervraag, actieplan en transfer</summary>' +
    (context.length ? context.map(([label, value]) => '<p><strong>' + label + '</strong></p><pre>' + escapeHtml(value) + '</pre>').join("") :
      '<p>Je kunt deze informatie aanvullen in je reflectie en actieplan.</p>') + '</details>' +
    notebookMomentForm(edit, next) +
    '<section class="section" aria-labelledby="moments-heading"><h2 id="moments-heading" tabindex="-1">Mijn leermomenten</h2>' +
    (moments.length ? '<button class="secondary" data-notebook-pdf>Download notebook als PDF</button>' : '') +
    '<p id="notebook-status" role="status" tabindex="-1">' + escapeHtml(message || (storageIssue ? "Opslaan in deze browser is niet gelukt." : "")) + '</p>' +
    '<p>Een agendabestand bevat alleen het soort moment en de gekozen datum en tijd. Importeer het in je eigen agenda. Verplaats of verwijder het daar als je je planning wijzigt.</p>' +
    (moments.length ? '<ol class="notebook-timeline">' + moments.map(notebookMomentCard).join("") + '</ol>' :
      '<p>Je hebt nog geen leermomenten gepland.</p>') + '</section>' + notebookSources() + '</div>';
}

function notebookResult(entry, message, momentId) {
  save();
  renderNotebook(entry, {message: storageIssue ? "Opslaan in deze browser is niet gelukt. Je wijzigingen staan nog in dit tabblad." : message});
  const moment = momentId && document.getElementById("moment-" + momentId);
  (moment ? moment.querySelector("h3") : document.querySelector("#notebook-status")).focus();
}

function handleNotebookSubmit(entry, form) {
  const values = new FormData(form);
  if (form.id === "notebook-plan") {
    const action = values.get("action").trim();
    const date = values.get("date");
    const time = values.get("time");
    const duration = values.get("duration");
    if (!action || (time && !date) || (duration && !time)) {
      const status = form.querySelector("#notebook-form-status");
      status.textContent = !action ? "Schrijf eerst op wat je volgende stap is." :
        !date ? "Kies een datum als je een tijd invult." : "Kies een starttijd als je een duur invult.";
      return;
    }
    const moments = notebookMoments(entry);
    const existing = moments.find(item => item.id === form.dataset.momentId);
    const moment = existing || {id: newEntryId()};
    Object.assign(moment, {
      kind: values.get("kind"), strategy: values.get("strategy"), action,
      cue: values.get("cue").trim(), obstacle: values.get("obstacle").trim(), date, time, duration
    });
    if (!existing) moments.push(moment);
    entry.notebook = moments;
    notebookResult(entry, existing ? "Moment aangepast." : "Moment toegevoegd.", moment.id);
  } else {
    const moment = notebookMoments(entry).find(item => item.id === form.dataset.notebookLog);
    if (!moment) return;
    moment.observation = values.get("observation").trim();
    moment.followUp = values.get("followUp").trim();
    moment.loggedAt = new Date().toISOString();
    notebookResult(entry, "Terugblik bijgewerkt.", moment.id);
  }
}

function handleNotebookClick(entry, data) {
  const moments = notebookMoments(entry);
  if ("notebookPdf" in data) {
    downloadPdf(entry, true);
    return;
  }
  if ("notebookCancel" in data) {
    renderNotebook(entry);
    document.querySelector("#plan-form-heading").focus();
    return;
  }
  const id = data.notebookEdit || data.notebookCalendar || data.notebookNext || data.notebookDelete;
  const moment = moments.find(item => item.id === id);
  if (!moment) return;
  if (data.notebookCalendar) {
    const status = document.querySelector("#notebook-status");
    status.textContent = downloadNotebookCalendar({...moment, duration: moment.duration || undefined}) ?
      "Agendabestand gemaakt. Open het bestand in je agenda." : "Dit agendabestand kon niet worden gemaakt. Controleer de datum en tijd.";
  } else if (data.notebookDelete) {
    if (confirm("Wil je dit leermoment en de bijbehorende terugblik verwijderen?")) {
      entry.notebook = moments.filter(item => item.id !== id);
      notebookResult(entry, "Moment verwijderd.");
    }
  } else {
    renderNotebook(entry, {edit: data.notebookEdit ? moment : null, next: data.notebookNext ? moment.followUp : ""});
    document.querySelector("#plan-form-heading").focus();
  }
}

function notebookPdfSection(entry) {
  return notebookMoments(entry).map(moment => [
    (notebookKinds[moment.kind] || "Leermoment") + " · " + notebookDateLabel(moment),
    [
      ["Volgende stap", moment.action],
      ["Planningskeuze", notebookStrategies[moment.strategy] && notebookStrategies[moment.strategy][0]],
      ["Als-dan-plan", moment.cue],
      ["Plan B", moment.obstacle],
      ["Terugblik", moment.observation],
      ["Vervolg", moment.followUp]
    ].filter(([, value]) => value)
  ]);
}
