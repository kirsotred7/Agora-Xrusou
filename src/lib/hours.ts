import { HOURS } from "@/config";

export const DAY_NAMES = ["Κυριακή", "Δευτέρα", "Τρίτη", "Τετάρτη", "Πέμπτη", "Παρασκευή", "Σάββατο"];

const toMin = (t: string) => {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
};

/** Ώρα Ελλάδας, ανεξάρτητα από τη ζώνη ώρας του επισκέπτη. */
export function athensNow() {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Athens",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(new Date());
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
  return { day, minutes: Number(get("hour")) * 60 + Number(get("minute")) };
}

export const formatSlots = (slots: [string, string][]) =>
  slots.length ? slots.map(([a, b]) => `${a}–${b}`).join(" και ") : "Κλειστά";

export function openStatus(): { open: boolean; text: string } {
  const { day, minutes } = athensNow();
  for (const [a, b] of HOURS[day]) {
    if (minutes >= toMin(a) && minutes < toMin(b)) return { open: true, text: `Ανοιχτά τώρα, έως τις ${b}` };
  }
  // επόμενο άνοιγμα
  for (const [a] of HOURS[day]) {
    if (toMin(a) > minutes) return { open: false, text: `Κλειστά τώρα, ανοίγουμε σήμερα στις ${a}` };
  }
  for (let i = 1; i <= 7; i++) {
    const d = (day + i) % 7;
    if (HOURS[d].length) {
      const when = i === 1 ? "αύριο" : `την ${DAY_NAMES[d]}`;
      return { open: false, text: `Κλειστά τώρα, ανοίγουμε ${when} στις ${HOURS[d][0][0]}` };
    }
  }
  return { open: false, text: "Κλειστά" };
}
