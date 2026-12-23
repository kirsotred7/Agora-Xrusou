// ─────────────────────────────────────────────────────────────
// ΟΛΑ τα στοιχεία της επιχείρησης βρίσκονται εδώ.
// Αλλάξτε τα σε αυτό το αρχείο και ενημερώνεται όλο το site.
// ─────────────────────────────────────────────────────────────

export const BUSINESS = {
  name: "Αγορά Χρυσού Χαλανδρίου",
  shortName: "Αγορά Χρυσού",
  area: "Χαλάνδρι",
  domain: "https://agoraxrysouchalandri.gr",
  street: "Κολοκοτρώνη 4",
  city: "Χαλάνδρι",
  postcode: "152 33",
  mobile: "693 758 9460",
  mobileIntl: "+306937589460",
  landline: "215 51 07 172",
  landlineIntl: "+302155107172",
  email: "agoraxrysoashmixalandriou10@gmail.com",
  bookingUrl: "https://calendar.app.google/S9iXoZkyAAgKv9os7",
  mapsUrl: "https://maps.app.goo.gl/q9KFKicDPHftnqP37",
  reviewsUrl: "https://maps.app.goo.gl/q9KFKicDPHftnqP37",
  mapEmbedUrl:
    "https://maps.google.com/maps?q=%CE%91%CE%B3%CE%BF%CF%81%CE%AC%20%CE%A7%CF%81%CF%85%CF%83%CF%8C-%CE%91%CF%83%CE%AE%CE%BC%CE%B9%20%CE%A7%CE%B1%CE%BB%CE%AC%CE%BD%CE%B4%CF%81%CE%B9%2C%20%CE%9A%CE%BF%CE%BB%CE%BF%CE%BA%CE%BF%CF%84%CF%81%CF%8E%CE%BD%CE%B7%204&ll=38.0229297,23.7997019&z=17&output=embed",
  // Ελέγξτε ότι το κινητό έχει Viber / WhatsApp. Αν όχι, βάλτε false.
  viber: false, // ο ιδιοκτήτης είπε (16/12/2026) ότι δεν έχουν ακόμα Viber
  whatsapp: false, // ο ιδιοκτήτης είπε (16/12/2026) ότι δεν έχουν WhatsApp
  // TODO: συμπληρώστε τα επίσημα στοιχεία (εμφανίζονται στο κάτω μέρος κάθε σελίδας).
  legalName: "",
  licence: "", // αριθμός άδειας λειτουργίας
  afm: "", // ΑΦΜ
};

// Ωράριο: 0 = Κυριακή ... 6 = Σάββατο. Κάθε μέρα έχει 0, 1 ή 2 διαστήματα.
export const HOURS: Record<number, [string, string][]> = {
  0: [],
  1: [["09:30", "15:00"]],
  2: [["09:30", "14:00"], ["17:30", "20:00"]],
  3: [["09:30", "15:00"]],
  4: [["09:30", "14:00"], ["17:30", "20:00"]],
  5: [["09:30", "14:00"], ["17:30", "20:00"]],
  6: [["09:30", "15:00"]],
};

// Έκτακτο ωράριο για συγκεκριμένες ημερομηνίες (π.χ. γιορτές).
// Ισχύει αντί για το κανονικό εκείνη τη μέρα. [] = κλειστά.
// Οι περασμένες ημερομηνίες αγνοούνται μόνες τους.
export const SPECIAL_HOURS: Record<string, [string, string][]> = {
  "2026-12-20": [["11:00", "16:00"]],
  "2026-12-27": [["11:00", "16:00"]],
};

// ─────────────────────────────────────────────────────────────
// ΤΙΜΕΣ ΑΓΟΡΑΣ
// Το site παίρνει τη διεθνή τιμή (spot) κάθε λεπτό και δείχνει
// "πληρώνουμε έως" = καθαρό μέταλλο × τιμή spot × ποσοστό παρακάτω.
// Βάλτε το ποσοστό που πραγματικά πληρώνει το κατάστημα.
// ─────────────────────────────────────────────────────────────
export const PAYOUT = {
  // 23/12/2026: ο ιδιοκτήτης ζήτησε οι τιμές αγοράς να πέσουν 3% (× 0,97)
  gold: 0.8245, // 82,45% της διεθνούς τιμής για χρυσό (πριν 85%)
  silver: 0.679, // 67,9% για ασήμι (πριν 70%)
  // Λίρα: πόσα ευρώ λιγότερα από την τιμή αγοράς της Τράπεζας της Ελλάδος.
  // Η τιμή της Τράπεζας είναι στο src/data/lira.json (τη φέρνει το scripts/update-lira.mjs).
  sovereignBelowBog: 25,
  // false = κρύβει το "πληρώνουμε έως" και δείχνει μόνο τη διεθνή τιμή
  showPayout: true,
};

export const AREAS = [
  "Χαλάνδρι",
  "Βριλήσσια",
  "Αγία Παρασκευή",
  "Χολαργός",
  "Ψυχικό",
  "Νέο Ψυχικό",
  "Μαρούσι",
  "Μελίσσια",
  "Πεντέλη",
  "Νέα Πεντέλη",
];

export const tel = (intl: string) => `tel:${intl}`;
export const whatsappLink = (text?: string) =>
  `https://wa.me/${BUSINESS.mobileIntl.replace("+", "")}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
export const viberLink = () => `viber://chat?number=${encodeURIComponent(BUSINESS.mobileIntl)}`;
