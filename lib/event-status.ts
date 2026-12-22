export const EVENT_STATUSES = new Set(["active", "sold_out", "closed", "cancelled", "past"]);
/** Tiquets per compra. Cada checkout reserva places 31 minuts: un sostre baix
 *  impedeix que poques peticions bloquegin un esdeveniment sencer. */
export const MAX_TICKETS_PER_ORDER = 10;
export function salesOpen(status: string | undefined, available: number): boolean {
  return status === "active" && available > 0;
}
export function eventStatusLabel(status: string): string {
  return ({ active: "Obert", sold_out: "Exhaurit", closed: "Inscripcions tancades", cancelled: "Cancel·lat", past: "Finalitzat" } as Record<string, string>)[status] ?? status;
}

const MESOS: Record<string, number> = {
  gener: 1, febrer: 2, marc: 3, abril: 4, maig: 5, juny: 6,
  juliol: 7, agost: 8, setembre: 9, octubre: 10, novembre: 11, desembre: 12,
};

/**
 * Llegeix la data d'un esdeveniment, que a la base de dades es text lliure
 * ("Diumenge, 27 de setembre de 2026"). Accepta tambe "27/09/2026" i
 * "2026-09-27". Torna "AAAA-MM-DD", o null si no s'hi reconeix cap data.
 */
export function parseEventDate(text: string | null | undefined): string | null {
  if (!text) return null;
  const clean = text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[’']/g, " ");
  let y: number, m: number, d: number;
  let match = clean.match(/\b(\d{4})-(\d{1,2})-(\d{1,2})\b/);
  if (match) {
    [y, m, d] = [Number(match[1]), Number(match[2]), Number(match[3])];
  } else if ((match = clean.match(/\b(\d{1,2})[/.-](\d{1,2})[/.-](\d{4})\b/))) {
    [d, m, y] = [Number(match[1]), Number(match[2]), Number(match[3])];
  } else if ((match = clean.match(/\b(\d{1,2})\s+(?:de\s+|d\s+)?([a-z]+)\s+(?:de\s+)?(\d{4})\b/)) && MESOS[match[2]]) {
    [d, m, y] = [Number(match[1]), MESOS[match[2]], Number(match[3])];
  } else {
    return null;
  }
  const iso = `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
  const check = new Date(`${iso}T00:00:00Z`);
  return !Number.isNaN(check.valueOf()) && check.toISOString().slice(0, 10) === iso ? iso : null;
}

/** Avui a Juneda (Europe/Madrid), en format AAAA-MM-DD. */
export function todayInMadrid(now: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Madrid", year: "numeric", month: "2-digit", day: "2-digit" }).format(now);
}

/**
 * Un esdeveniment es passat a partir de l'endema del seu dia (hora de Madrid).
 * Si la data no es pot llegir, no es considera passat: es millor que continui
 * visible que no pas amagar-lo per error.
 */
export function eventIsPast(date: string | null | undefined, now: Date = new Date()): boolean {
  const day = parseEventDate(date);
  return day !== null && day < todayInMadrid(now);
}
