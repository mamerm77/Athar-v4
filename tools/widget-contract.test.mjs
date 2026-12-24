import test from 'node:test';
import assert from 'node:assert/strict';
import { getWidgetState, CANONICAL_AYAH_REFS } from '../web/widget-contract.js';

test('Dubai standard day: next prayer, iqamah estimate offset, countdown, deterministic ayahOfDay', () => {
  const loc = { lat: 25.2048, lng: 55.2708, tz: 'Asia/Dubai' };
  const now = new Date('2026-06-15T06:00:00Z'); // 10:00 AM Dubai (between sunrise and dhuhr)
  const st = getWidgetState(now, loc, { method: 'Dubai', iqamahOffsets: { dhuhr: 18 } });

  assert.equal(st.locationSet, true);
  assert.equal(st.civilDate, '2026-06-15');
  assert.equal(st.prayers.length, 6);
  assert.ok(st.nextPrayer, 'expected nextPrayer');
  assert.equal(st.nextPrayer.id, 'dhuhr');
  assert.equal(st.nextPrayer.iqamahOffsetMin, 18);
  assert.equal(st.nextPrayer.iqamahIsEstimate, true);
  assert.ok(st.nextPrayer.countdownMs > 0);
  assert.equal(st.nextPrayer.iqamahAtMs, st.nextPrayer.atMs + 18 * 60000);
  assert.ok(st.ayahOfDay.s >= 1 && st.ayahOfDay.s <= 114);
  assert.ok(CANONICAL_AYAH_REFS.some(([s, v]) => s === st.ayahOfDay.s && v === st.ayahOfDay.v));

  // Pure determinism check
  const st2 = getWidgetState(now, loc, { method: 'Dubai', iqamahOffsets: { dhuhr: 18 } });
  assert.deepEqual(st2, st);
});

test('DST transitions: spring-forward (2026-03-08) and fall-back (2026-11-01) in America/New_York', () => {
  const nyc = { lat: 40.7128, lng: -74.006, tz: 'America/New_York' };
  const spring = getWidgetState('2026-03-08T15:00:00Z', nyc, { method: 'NorthAmerica' });
  const fall = getWidgetState('2026-11-01T15:00:00Z', nyc, { method: 'NorthAmerica' });

  assert.equal(spring.civilDate, '2026-03-08');
  assert.equal(fall.civilDate, '2026-11-01');
  for (const st of [spring, fall]) {
    assert.ok(st.prayers.every(p => Number.isFinite(p.atMs)), 'all prayer timestamps must be finite on DST day');
    for (let i = 1; i < st.prayers.length; i++) {
      assert.ok(st.prayers[i].atMs > st.prayers[i - 1].atMs, `prayers must be strictly ordered on ${st.civilDate}`);
    }
    assert.ok(st.nextPrayer && st.nextPrayer.countdownMs > 0);
  }
});

test('Timezone separation: Asia/Tokyo vs America/Los_Angeles at the same UTC instant', () => {
  const utc = '2026-05-10T22:00:00Z';
  const tokyo = getWidgetState(utc, { lat: 35.6762, lng: 139.6503, tz: 'Asia/Tokyo' });
  const la = getWidgetState(utc, { lat: 34.0522, lng: -118.2437, tz: 'America/Los_Angeles' });

  // At 22:00Z, Tokyo is already on 2026-05-11 while LA is still on 2026-05-10
  assert.equal(tokyo.civilDate, '2026-05-11');
  assert.equal(la.civilDate, '2026-05-10');
  assert.notEqual(tokyo.nextPrayer.atIso, la.nextPrayer.atIso);
});

test('Ramadan mode: UmmAlQura Isha interval expands from 90m to 120m + Hijri auto-detection', () => {
  const makkah = { lat: 21.3891, lng: 39.8579, tz: 'Asia/Riyadh' };
  const normal = getWidgetState('2026-02-25T12:00:00Z', makkah, { method: 'UmmAlQura', ramadan: false });
  const ram = getWidgetState('2026-02-25T12:00:00Z', makkah, { method: 'UmmAlQura', ramadan: true });
  const ishaN = normal.prayers.find(p => p.id === 'isha');
  const ishaR = ram.prayers.find(p => p.id === 'isha');
  const magR = ram.prayers.find(p => p.id === 'maghrib');

  assert.equal(normal.isRamadan, false);
  assert.equal(ram.isRamadan, true);
  assert.equal(Math.round((ishaR.atMs - magR.atMs) / 60000), 120);
  assert.equal(Math.round((ishaR.atMs - ishaN.atMs) / 60000), 30);

  // Hijri Ramadan auto-detection (mid-Ramadan 1447 ~ 2026-02-25)
  const auto = getWidgetState('2026-02-25T12:00:00Z', makkah, { method: 'UmmAlQura' });
  assert.equal(auto.isRamadan, true);
});

test('High-latitude summer solstice: Oslo & Tromsø use SeventhOfTheNight and return finite ordered times', () => {
  const oslo = getWidgetState('2026-06-21T10:00:00Z', { lat: 59.9139, lng: 10.7522, tz: 'Europe/Oslo' });
  const tromso = getWidgetState('2026-06-21T10:00:00Z', { lat: 69.6492, lng: 18.9553, tz: 'Europe/Oslo' });

  for (const st of [oslo, tromso]) {
    assert.equal(st.highLatitudeRule, 'SeventhOfTheNight');
    assert.equal(st.prayers.length, 6);
    assert.ok(st.prayers.every(p => Number.isFinite(p.atMs)));
    assert.ok(st.nextPrayer && Number.isFinite(st.nextPrayer.atMs));
  }
});

test('Unset location returns honest empty prayer state and valid ayahOfDay', () => {
  const st = getWidgetState('2026-06-15T10:00:00Z', null);
  assert.equal(st.locationSet, false);
  assert.deepEqual(st.prayers, []);
  assert.equal(st.nextPrayer, null);
  assert.equal(st.iqamah, null);
  assert.ok(st.ayahOfDay && st.ayahOfDay.s >= 1);
});

test('After Isha rolls nextPrayer over to next civil day Fajr', () => {
  const loc = { lat: 25.2048, lng: 55.2708, tz: 'Asia/Dubai' };
  const late = getWidgetState('2026-06-15T19:30:00Z', loc, { method: 'Dubai' }); // 23:30 Dubai
  assert.equal(late.nextPrayer.id, 'fajr');
  assert.ok(late.nextPrayer.atMs > Date.parse('2026-06-15T19:30:00Z'));
});
