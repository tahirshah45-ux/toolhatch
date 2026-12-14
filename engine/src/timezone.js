// Time zone conversion with the browser's own time zone database (Intl), so daylight
// saving rules come from the device and nothing is downloaded or sent anywhere.

const pad = (n) => String(n).padStart(2, '0');
const fmtCache = new Map();
function parts(zone, ms) {
  let f = fmtCache.get(zone);
  if (!f) {
    f = new Intl.DateTimeFormat('en-US', { timeZone: zone, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit', weekday: 'short' });
    fmtCache.set(zone, f);
  }
  const o = {};
  for (const p of f.formatToParts(new Date(ms))) o[p.type] = p.value;
  return { y: +o.year, m: +o.month, d: +o.day, h: +o.hour % 24, mi: +o.minute, s: +o.second, weekday: o.weekday };
}

export function isValidZone(zone) {
  try { new Intl.DateTimeFormat('en-US', { timeZone: zone }); return true; } catch { return false; }
}

/** Minutes ahead of UTC for a zone at an instant (for example 300 for Asia/Karachi). */
export function offsetMinutes(zone, ms) {
  const p = parts(zone, ms);
  const asUtc = Date.UTC(p.y, p.m - 1, p.d, p.h, p.mi, p.s);
  return Math.round((asUtc - Math.floor(ms / 1000) * 1000) / 60000);
}

export function offsetLabel(min) {
  const sign = min < 0 ? '-' : '+', a = Math.abs(min);
  return `UTC${sign}${pad(Math.floor(a / 60))}:${pad(a % 60)}`;
}

/**
 * The instant for a wall-clock date and time in a zone.
 * gap: the time does not exist that day (clocks jumped forward); the result moves it forward by the jump.
 * ambiguous: the time happens twice (clocks went back); the result is the first one.
 */
export function zonedToUtc(date, time, zone) {
  const dm = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(date));
  const tm = /^(\d{1,2}):(\d{2})$/.exec(String(time));
  if (!dm || !tm) throw new Error('Enter a date and a time.');
  if (!isValidZone(zone)) throw new Error(`Unknown time zone: ${zone}`);
  const [y, mo, d, h, mi] = [+dm[1], +dm[2], +dm[3], +tm[1], +tm[2]];
  if (h > 23 || mi > 59) throw new Error('Enter a time from 00:00 to 23:59.');
  const wall = Date.UTC(y, mo - 1, d, h, mi);
  const check = new Date(wall);
  if (check.getUTCMonth() !== mo - 1 || check.getUTCDate() !== d) throw new Error('That date does not exist.');
  // Try the offsets in force a day either side; keep the ones that give back this wall time.
  const offsets = [...new Set([offsetMinutes(zone, wall - 864e5), offsetMinutes(zone, wall), offsetMinutes(zone, wall + 864e5)])];
  const hits = offsets.map((o) => wall - o * 60000).filter((ms) => Date.UTC(...wallOf(zone, ms)) === wall);
  if (hits.length) {
    hits.sort((a, b) => a - b);
    return { ms: hits[0], gap: false, ambiguous: new Set(hits).size > 1 };
  }
  // Nonexistent time: use the offset from before the jump, which lands after it.
  const before = offsetMinutes(zone, wall - 864e5 / 2);
  return { ms: wall - before * 60000, gap: true, ambiguous: false };
}
function wallOf(zone, ms) { const p = parts(zone, ms); return [p.y, p.m - 1, p.d, p.h, p.mi]; }

/** Wall-clock view of an instant in a zone. dayShift is the calendar-day difference from the reference date. */
export function inZone(ms, zone, refDate) {
  const p = parts(zone, ms);
  const date = `${p.y}-${pad(p.m)}-${pad(p.d)}`;
  let dayShift = 0;
  if (refDate) dayShift = Math.round((Date.UTC(p.y, p.m - 1, p.d) - Date.UTC(...refDate.split('-').map((v, i) => (i === 1 ? +v - 1 : +v)))) / 864e5);
  const off = offsetMinutes(zone, ms);
  return { date, time: `${pad(p.h)}:${pad(p.mi)}`, weekday: p.weekday, offset: off, offsetLabel: offsetLabel(off), dayShift };
}

/** Convert a wall-clock time in one zone to several others. */
export function convertTime(date, time, fromZone, toZones) {
  const r = zonedToUtc(date, time, fromZone);
  const from = inZone(r.ms, fromZone, date);
  return {
    ...r, from,
    results: toZones.map((z) => ({ zone: z, ...inZone(r.ms, z, from.date), diffMinutes: inZone(r.ms, z).offset - from.offset })),
  };
}

export function listZones() {
  try { if (typeof Intl.supportedValuesOf === 'function') return Intl.supportedValuesOf('timeZone'); } catch {}
  return ['UTC', 'America/Los_Angeles', 'America/Denver', 'America/Chicago', 'America/New_York', 'Europe/London', 'Europe/Paris', 'Asia/Dubai', 'Asia/Karachi', 'Asia/Kolkata', 'Asia/Singapore', 'Asia/Tokyo', 'Australia/Sydney'];
}
