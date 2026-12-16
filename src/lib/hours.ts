import { HOURS, SPECIAL_HOURS } from "@/config";

export const DAY_NAMES = ["Κυριακή", "Δευτέρα", "Τρίτη", "Τετάρτη", "Πέμπτη", "Παρασκευή", "Σάββατο"];
const DAY_ACC = ["την Κυριακή", "τη Δευτέρα", "την Τρίτη", "την Τετάρτη", "την Πέμπτη", "την Παρασκευή", "το Σάββατο"];

type Slots = [string, string][];

const toMin = (t: string) => {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
};

/** Ώρα και ημερομηνία Ελλάδας, ανεξάρτητα από τη ζώνη ώρας του επισκέπτη. */
export function athensNow() {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Athens",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date());
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
  const date = `${get("year")}-${get("month")}-${get("day")}`;
  return { day, date, minutes: Number(get("hour")) * 60 + Number(get("minute")) };
}

/** Ημερομηνία (YYYY-MM-DD) n μέρες μετά από τη δοσμένη. */
const addDays = (date: string, n: number) => {
  const d = new Date(`${date}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
};

/** Το ωράριο μιας συγκεκριμένης μέρας: έκτακτο αν υπάρχει, αλλιώς το κανονικό. */
export const slotsFor = (date: string, weekday: number): Slots => SPECIAL_HOURS[date] ?? HOURS[weekday];

/** Έκτακτες ημερομηνίες από σήμερα και μετά, για εμφάνιση κάτω από το ωράριο. */
export function upcomingSpecial() {
  const { date } = athensNow();
  return Object.entries(SPECIAL_HOURS)
    .filter(([d]) => d >= date)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([d, slots]) => {
      const dt = new Date(`${d}T12:00:00Z`);
      return { label: `${DAY_NAMES[dt.getUTCDay()]} ${dt.getUTCDate()}/${dt.getUTCMonth() + 1}`, slots };
    });
}

export const formatSlots = (slots: Slots) =>
  slots.length ? slots.map(([a, b]) => `${a}–${b}`).join(" και ") : "Κλειστά";

export function openStatus(): { open: boolean; text: string } {
  const { day, date, minutes } = athensNow();
  const today = slotsFor(date, day);
  for (const [a, b] of today) {
    if (minutes >= toMin(a) && minutes < toMin(b)) return { open: true, text: `Ανοιχτά τώρα, έως τις ${b}` };
  }
  for (const [a] of today) {
    if (toMin(a) > minutes) return { open: false, text: `Κλειστά τώρα, ανοίγουμε σήμερα στις ${a}` };
  }
  for (let i = 1; i <= 7; i++) {
    const d = (day + i) % 7;
    const slots = slotsFor(addDays(date, i), d);
    if (slots.length) {
      const when = i === 1 ? "αύριο" : DAY_ACC[d];
      return { open: false, text: `Κλειστά τώρα, ανοίγουμε ${when} στις ${slots[0][0]}` };
    }
  }
  return { open: false, text: "Κλειστά" };
}
