// ---------- Prices the SERVER trusts (₹) ----------
export const PRICES: Record<string, number> = {
  "Kuttich Selvi": 200,
  "Kuttich Selviyin Kanavu": 200,
  "Muthu mama katruthantha ragasiyam": 250,
  "2027 Rose Calendar": 250,
  "2027 Yellow Calendar": 250,
  "2027 Blue Calendar": 250,
  "2027 Green Calendar": 250,
  "Selvi Badge": 50,
  "Kumaran Badge": 50,
  "Mani Badge": 50,
  "Ishu Badge": 50,
  "Sketch note, off white paper, 120 GSM , A5 size": 100,
};

// Which products are books
const BOOKS = [
  "Kuttich Selvi",
  "Kuttich Selviyin Kanavu",
  "Muthu mama katruthantha ragasiyam",
];

// Calendars and the sketch note share one delivery rule
const isCalendarType = (key: string) =>
  key.includes("Calendar") || key.startsWith("Sketch note");

// ---------- Delivery settings (₹): change these numbers any time ----------
const BOOK_FIRST = 70; // 1 book
const BOOK_EXTRA = 10; // each additional book
const CAL_FIRST = 50; // 1 calendar or sketch note
const CAL_EXTRA = 5; // each additional calendar or sketch note
const FREE_DELIVERY_ABOVE = 0; // 0 = never free. Example: 1000

// ---------- Matching cart labels to products ----------
export type Line = { label: string; qty: number };
const KEYS = Object.keys(PRICES).sort((a, b) => b.length - a.length);
export const findKey = (label: string) => KEYS.find((k) => label.startsWith(k));

// ---------- The delivery charge ----------
export function deliveryFor(lines: Line[], _pincode: string, subtotal: number): number {
  let books = 0;
  let calendarType = 0;

  for (const l of lines) {
    const key = findKey(l.label);
    if (!key) continue;
    if (BOOKS.includes(key)) books += l.qty;
    else if (isCalendarType(key)) calendarType += l.qty;
    // badges never add a delivery charge
  }

  if (FREE_DELIVERY_ABOVE > 0 && subtotal >= FREE_DELIVERY_ABOVE) return 0;

  // With books, the book charge covers everything else
  if (books > 0) return BOOK_FIRST + BOOK_EXTRA * (books - 1);
  // No books: calendars and sketch notes set the charge
  if (calendarType > 0) return CAL_FIRST + CAL_EXTRA * (calendarType - 1);
  // Only badges: free
  return 0;
}