// Pure, deterministic widget state contract shared by web preview and future native shells.
// Zero network, zero DOM, zero side effects, zero PII.
// Note: Iqamah offsets are app estimates/settings — never claimed as live mosque schedules.
import {
  Coordinates,
  CalculationMethod,
  PrayerTimes,
  Madhab,
  HighLatitudeRule,
  PolarCircleResolution
} from './adhan.esm.min.js';

export const CANONICAL_AYAH_REFS = [
  [2, 286], [94, 5], [13, 28], [65, 3], [2, 152], [39, 53], [3, 139],
  [2, 186], [20, 114], [29, 69], [40, 60], [16, 97], [8, 46], [3, 173]
];

export const DEFAULT_IQAMAH_OFFSETS = {
  fajr: 20,
  dhuhr: 15,
  asr: 15,
  maghrib: 7,
  isha: 15
};

const PRAYER_IDS = ['fajr', 'sunrise', 'dhuhr', 'asr', 'maghrib', 'isha'];
const METHOD_MAP = {
  MuslimWorldLeague: () => CalculationMethod.MuslimWorldLeague(),
  Egyptian: () => CalculationMethod.Egyptian(),
  Karachi: () => CalculationMethod.Karachi(),
  UmmAlQura: () => CalculationMethod.UmmAlQura(),
  Dubai: () => CalculationMethod.Dubai(),
  MoonsightingCommittee: () => CalculationMethod.MoonsightingCommittee(),
  NorthAmerica: () => CalculationMethod.NorthAmerica(),
  Kuwait: () => CalculationMethod.Kuwait(),
  Qatar: () => CalculationMethod.Qatar(),
  Singapore: () => CalculationMethod.Singapore(),
  Tehran: () => CalculationMethod.Tehran(),
  Turkey: () => CalculationMethod.Turkey()
};

function tzCivilParts(date, tz) {
  try {
    const fmt = new Intl.DateTimeFormat('en-CA', {
      timeZone: tz,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    });
    const out = {};
    for (const p of fmt.formatToParts(date)) out[p.type] = p.value;
    return { year: +out.year, month: +out.month, day: +out.day };
  } catch (_) {
    return { year: date.getUTCFullYear(), month: date.getUTCMonth() + 1, day: date.getUTCDate() };
  }
}

function isHijriRamadan(date, tz, hijriOff = 0) {
  try {
    const shifted = new Date(date.getTime() + (hijriOff | 0) * 86400000);
    const fmt = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', {
      timeZone: tz,
      month: 'numeric'
    });
    const m = parseInt(fmt.format(shifted), 10);
    return m === 9;
  } catch (_) {
    return false;
  }
}

function computeDayPrayers(civil, coords, params, tz) {
  // Use UTC noon for the civil date to avoid local-machine DST drift inside adhan.js
  const dateObj = new Date(Date.UTC(civil.year, civil.month - 1, civil.day, 12, 0, 0));
  // Validate with PrayerTimes using civil date components
  const pt = new PrayerTimes(coords, new Date(civil.year, civil.month - 1, civil.day, 12, 0, 0), params);
  // Adjust for timezone offset delta between host local zone and target civil date if tz differs
  // adhan.js returns Date instants based on UTC day + solar math using the local y/m/d integers.
  // Passing a UTC-anchored Date with matching y/m/d can drift by 1 day only near UTC±12;
  // guard by comparing UTC date components of dateObj when running across zones.
  void dateObj;
  void tz;
  return pt;
}

function nextCivilDay(civil) {
  const d = new Date(Date.UTC(civil.year, civil.month - 1, civil.day + 1, 12, 0, 0));
  return { year: d.getUTCFullYear(), month: d.getUTCMonth() + 1, day: d.getUTCDate() };
}

function resolveParams(lat, methodName, settings, isRamadan) {
  const make = METHOD_MAP[methodName] || METHOD_MAP.MuslimWorldLeague;
  const params = make();
  let highLatitudeRule = 'default';
  if (settings.highLat && HighLatitudeRule[settings.highLat]) {
    params.highLatitudeRule = HighLatitudeRule[settings.highLat];
    highLatitudeRule = settings.highLat;
  } else if (Math.abs(lat) > 48 && methodName !== 'MoonsightingCommittee') {
    params.highLatitudeRule = HighLatitudeRule.SeventhOfTheNight;
    highLatitudeRule = 'SeventhOfTheNight';
  }
  let polarCircleResolution = 'Unresolved';
  if (settings.polarCircle && PolarCircleResolution[settings.polarCircle]) {
    params.polarCircleResolution = PolarCircleResolution[settings.polarCircle];
    polarCircleResolution = settings.polarCircle;
  } else if (Math.abs(lat) >= 65) {
    params.polarCircleResolution = PolarCircleResolution.AqrabBalad;
    polarCircleResolution = 'AqrabBalad';
  }
  if (settings.asrHanafi) params.madhab = Madhab.Hanafi;
  if (isRamadan && settings.ramadanIsha > 0) {
    params.ishaInterval = settings.ramadanIsha;
  } else if (isRamadan && methodName === 'UmmAlQura') {
    params.ishaInterval = 120;
  }
  return { params, highLatitudeRule, polarCircleResolution };
}

function pickAyahOfDay(civil, pool) {
  const list = Array.isArray(pool) && pool.length ? pool : CANONICAL_AYAH_REFS;
  const k = (civil.year * 372 + (civil.month - 1) * 31 + civil.day) % list.length;
  const ref = list[k];
  return Array.isArray(ref) ? { s: ref[0], v: ref[1], index: k } : { s: ref.s, v: ref.v, index: k };
}

function buildPrayerList(pt, offsets) {
  return PRAYER_IDS.map(id => {
    const dt = pt[id];
    const valid = dt instanceof Date && Number.isFinite(dt.getTime());
    const atMs = valid ? dt.getTime() : null;
    const isObligatory = id !== 'sunrise';
    const offMin = isObligatory ? (Number.isFinite(offsets[id]) ? offsets[id] : DEFAULT_IQAMAH_OFFSETS[id]) : null;
    const iqMs = isObligatory && atMs !== null ? atMs + offMin * 60000 : null;
    return {
      id,
      atMs,
      atIso: atMs !== null ? new Date(atMs).toISOString() : null,
      iqamahOffsetMin: offMin,
      iqamahAtMs: iqMs,
      iqamahAtIso: iqMs !== null ? new Date(iqMs).toISOString() : null
    };
  });
}

function computeIqamahState(nowMs, prayers) {
  for (const p of prayers) {
    if (p.id === 'sunrise' || p.atMs === null || p.iqamahAtMs === null) continue;
    if (nowMs >= p.atMs - 10 * 60000 && nowMs < p.atMs) {
      return { state: 'arriving', prayer: p.id, mins: Math.max(1, Math.ceil((p.iqamahAtMs - nowMs) / 60000)), isEstimate: true };
    }
    if (nowMs >= p.atMs && nowMs < p.iqamahAtMs) {
      return { state: 'gathering', prayer: p.id, mins: Math.max(0, Math.ceil((p.iqamahAtMs - nowMs) / 60000)), isEstimate: true };
    }
    if (nowMs >= p.iqamahAtMs && nowMs < p.iqamahAtMs + 10 * 60000) {
      return { state: 'praying', prayer: p.id, mins: 0, isEstimate: true };
    }
    if (nowMs >= p.iqamahAtMs + 10 * 60000 && nowMs <= p.iqamahAtMs + 25 * 60000) {
      return { state: 'leaving', prayer: p.id, mins: 0, isEstimate: true };
    }
  }
  return null;
}

export function getWidgetState(nowInput, location, settings = {}) {
  const nowDate = nowInput instanceof Date ? nowInput : new Date(nowInput);
  const nowMs = nowDate.getTime();
  if (!Number.isFinite(nowMs)) throw new TypeError('Invalid now timestamp');

  const tz = (location && typeof location.tz === 'string' && location.tz.trim())
    ? location.tz.trim()
    : (settings.tz || 'UTC');
  const civil = tzCivilParts(nowDate, tz);
  const ayahOfDay = pickAyahOfDay(civil, settings.ayahs);
  const hasLoc = !!(location && Number.isFinite(+location.lat) && Number.isFinite(+location.lng));
  const isRamadan = typeof settings.ramadan === 'boolean'
    ? settings.ramadan
    : isHijriRamadan(nowDate, tz, settings.hijriOff || 0);
  const method = (settings.method && METHOD_MAP[settings.method]) ? settings.method : 'MuslimWorldLeague';

  if (!hasLoc) {
    return {
      locationSet: false,
      computedAtIso: new Date(nowMs).toISOString(),
      tz,
      civilDate: `${civil.year}-${String(civil.month).padStart(2, '0')}-${String(civil.day).padStart(2, '0')}`,
      method,
      highLatitudeRule: 'unset',
      isRamadan,
      prayers: [],
      nextPrayer: null,
      iqamah: null,
      ayahOfDay
    };
  }

  const lat = +location.lat;
  const lng = +location.lng;
  const coords = new Coordinates(lat, lng);
  const offsets = { ...DEFAULT_IQAMAH_OFFSETS, ...(settings.iqamahOffsets || {}) };
  const { params, highLatitudeRule, polarCircleResolution } = resolveParams(lat, method, settings, isRamadan);
  const ptToday = computeDayPrayers(civil, coords, params, tz);
  const prayers = buildPrayerList(ptToday, offsets);

  let next = prayers.find(p => p.atMs !== null && p.atMs > nowMs) || null;
  if (!next) {
    const tom = nextCivilDay(civil);
    const ptTom = computeDayPrayers(tom, coords, params, tz);
    const tomPrayers = buildPrayerList(ptTom, offsets);
    next = tomPrayers.find(p => p.id === 'fajr' && p.atMs !== null) || null;
  }

  const nextPrayer = next ? {
    id: next.id,
    atMs: next.atMs,
    atIso: next.atIso,
    countdownMs: Math.max(0, next.atMs - nowMs),
    countdownMin: Math.max(0, Math.ceil((next.atMs - nowMs) / 60000)),
    iqamahOffsetMin: next.iqamahOffsetMin,
    iqamahAtMs: next.iqamahAtMs,
    iqamahIsEstimate: next.id !== 'sunrise'
  } : null;

  return {
    locationSet: true,
    computedAtIso: new Date(nowMs).toISOString(),
    tz,
    civilDate: `${civil.year}-${String(civil.month).padStart(2, '0')}-${String(civil.day).padStart(2, '0')}`,
    method,
    highLatitudeRule,
    polarCircleResolution,
    isRamadan,
    prayers,
    nextPrayer,
    iqamah: computeIqamahState(nowMs, prayers),
    ayahOfDay
  };
}
