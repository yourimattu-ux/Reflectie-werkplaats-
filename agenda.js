"use strict";

const notebookCalendarTitles = {
  practice: "Reflectiewerkplaats - Oefenen",
  review: "Reflectiewerkplaats - Terugkijken",
  transfer: "Reflectiewerkplaats - Toepassen in een andere situatie"
};

function notebookCalendarTimestamp(date) {
  return date.toISOString().replace(/[-:]|\.\d{3}/g, "");
}

function downloadNotebookCalendar(moment) {
  if (!moment || !Object.prototype.hasOwnProperty.call(notebookCalendarTitles, moment.kind) ||
      typeof moment.id !== "string" || !/^[a-zA-Z0-9_-]{1,48}$/.test(moment.id) ||
      typeof moment.date !== "string" || !/^[1-9]\d{3}-\d{2}-\d{2}$/.test(moment.date)) return false;

  const day = new Date(moment.date + "T00:00:00Z");
  if (!Number.isFinite(day.getTime()) || day.toISOString().slice(0, 10) !== moment.date) return false;

  let start;
  let end;
  if (moment.time == null || moment.time === "") {
    day.setUTCDate(day.getUTCDate() + 1);
    if (day.getUTCFullYear() > 9999) return false;
    start = "DTSTART;VALUE=DATE:" + moment.date.replace(/-/g, "");
    end = "DTEND;VALUE=DATE:" + notebookCalendarTimestamp(day).slice(0, 8);
  } else {
    if (typeof moment.time !== "string" || !/^([01]\d|2[0-3]):[0-5]\d$/.test(moment.time)) return false;
    const minutes = moment.duration == null ? 30 : Number(moment.duration);
    if (!Number.isInteger(minutes) || minutes < 1 || minutes > 1440) return false;
    const [year, month, dayOfMonth] = moment.date.split("-").map(Number);
    const [hour, minute] = moment.time.split(":").map(Number);
    const localStart = new Date(year, month - 1, dayOfMonth, hour, minute);
    // A skipped hour at the daylight saving transition is not a valid local appointment.
    if (localStart.getHours() !== hour || localStart.getMinutes() !== minute) return false;
    const localEnd = new Date(localStart.getTime() + minutes * 60 * 1000);
    if (localStart.getUTCFullYear() < 1000 || localEnd.getUTCFullYear() > 9999) return false;
    start = "DTSTART:" + notebookCalendarTimestamp(localStart);
    end = "DTEND:" + notebookCalendarTimestamp(localEnd);
  }

  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Reflectiewerkplaats//Notebook//NL",
    "CALSCALE:GREGORIAN",
    "BEGIN:VEVENT",
    "UID:" + moment.id + "@reflectiewerkplaats",
    "DTSTAMP:" + notebookCalendarTimestamp(new Date()),
    start,
    end,
    "SUMMARY:" + notebookCalendarTitles[moment.kind],
    "END:VEVENT",
    "END:VCALENDAR",
    ""
  ];
  const file = new Blob([lines.join("\r\n")], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(file);
  const link = document.createElement("a");
  link.href = url;
  link.download = "reflectiewerkplaats-" + moment.kind + "-" + moment.date + ".ics";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 10000);
  return true;
}
