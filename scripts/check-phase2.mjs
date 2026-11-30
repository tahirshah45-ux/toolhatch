import assert from 'node:assert/strict';
import * as U from '../engine/src/units.js';
import * as C from '../engine/src/color.js';
import * as D from '../engine/src/dates.js';
const t = (name, fn) => { try { fn(); console.log('ok  ', name); } catch (e) { console.error('FAIL', name, '\n', e.message); process.exitCode = 1; } };
const near = (a, b, e = 1e-6) => assert.ok(Math.abs(a - b) < e, `${a} != ${b}`);
t('units', () => {
  near(U.convertUnit('kg-lb', 1), 2.2046226218); near(U.convertUnit('kg-lb', 150, 'ba'), 68.0388555);
  near(U.convertUnit('cm-in', 2.54), 1); near(U.convertUnit('mm-in', 1, 'ba'), 25.4);
  near(U.convertUnit('km-mi', 10), 6.2137119224); near(U.convertUnit('ft-m', 10), 3.048);
  near(U.convertUnit('l-gal', 1, 'ba'), 3.785411784);
  assert.deepEqual(U.feetInches(70), { ft: 5, in: 10 });
});
t('color convert', () => {
  assert.deepEqual(C.parseHex('#fff'), { r: 255, g: 255, b: 255, a: 1 });
  assert.equal(C.rgbToHex({ r: 43, g: 79, b: 224 }), '#2B4FE0');
  assert.deepEqual(C.rgbToHsl({ r: 255, g: 0, b: 0 }), { h: 0, s: 100, l: 50 });
  assert.deepEqual(C.hslToRgb({ h: 120, s: 100, l: 50 }), { r: 0, g: 255, b: 0 });
  assert.deepEqual(C.parseColor('rgb(43, 79, 224)'), { r: 43, g: 79, b: 224 });
  assert.equal(C.rgbToHex(C.parseColor('hsl(0, 100%, 50%)')), '#FF0000');
  assert.throws(() => C.parseColor('#12'));
});
t('contrast', () => {
  near(C.contrastRatio({ r: 0, g: 0, b: 0 }, { r: 255, g: 255, b: 255 }), 21, 1e-9);
  near(C.contrastRatio(C.parseColor('#767676'), C.parseColor('#ffffff')), 4.54, 0.01);
  assert.equal(C.wcagResults(4.6).normalAA, true); assert.equal(C.wcagResults(4.6).normalAAA, false);
});
t('harmony + dominant', () => {
  assert.equal(C.harmony('#FF0000', 'complementary')[2], '#00FFFF');
  assert.equal(C.harmony('#2B4FE0', 'monochrome').length, 5);
  const px = new Uint8ClampedArray(4 * 100);
  for (let i = 0; i < 100; i++) { const red = i < 70; px.set(red ? [250, 10, 10, 255] : [10, 10, 250, 255], i * 4); }
  const d = C.dominantColors(px, 2, 1);
  assert.equal(d.length, 2); assert.equal(d[0].hex, '#FA0A0A'); near(d[0].share, 0.7, 0.05);
});
t('dates', () => {
  const a = D.age(D.parseDate('1990-08-15'), D.parseDate('2026-12-01'));
  assert.deepEqual([a.years, a.months, a.days], [36, 3, 16]);
  assert.equal(D.daysBetween(D.parseDate('2026-01-01'), D.parseDate('2026-12-31')), 364);
  assert.equal(D.daysBetween(D.parseDate('2024-02-28'), D.parseDate('2024-03-01')), 2);
  assert.equal(D.weekdaysBetween(D.parseDate('2026-11-30'), D.parseDate('2026-12-06'), true), 5);
  assert.throws(() => D.parseDate('2026-02-30'));
  assert.equal(D.age(D.parseDate('2000-02-29'), D.parseDate('2027-02-27')).daysToBirthday, 2); // Mar 1 in common year
});
t('loan + discount', () => {
  const l = D.loanPayment(200000, 6, 360); near(l.payment, 1199.10, 0.01);
  near(D.loanPayment(1200, 0, 12).payment, 100);
  const rows = D.amortizationByYear(10000, 5, 24); assert.equal(rows.length, 2); near(rows[1].balance, 0, 1e-6);
  const dc = D.discount(100, 20, 10, 8); near(dc.sale, 72); near(dc.effectivePct, 28); near(dc.total, 77.76);
});
