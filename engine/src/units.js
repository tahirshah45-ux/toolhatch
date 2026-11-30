// ToolHatch engine: unit conversions. MIT License, see ../LICENSE.
// Factors are exact where an exact definition exists (NIST SP 811).
export const UNITS = {
  'kg-lb': { a: 'kg', b: 'lb', aName: 'kilograms', bName: 'pounds', factor: 1 / 0.45359237, exact: '1 lb = 0.45359237 kg (exact)' },
  'cm-in': { a: 'cm', b: 'in', aName: 'centimeters', bName: 'inches', factor: 1 / 2.54, exact: '1 in = 2.54 cm (exact)' },
  'mm-in': { a: 'mm', b: 'in', aName: 'millimeters', bName: 'inches', factor: 1 / 25.4, exact: '1 in = 25.4 mm (exact)' },
  'km-mi': { a: 'km', b: 'mi', aName: 'kilometers', bName: 'miles', factor: 1 / 1.609344, exact: '1 mi = 1.609344 km (exact)' },
  'ft-m': { a: 'ft', b: 'm', aName: 'feet', bName: 'meters', factor: 0.3048, exact: '1 ft = 0.3048 m (exact)' },
  'l-gal': { a: 'L', b: 'gal', aName: 'liters', bName: 'US gallons', factor: 1 / 3.785411784, exact: '1 US gal = 3.785411784 L (exact)' },
};

export function convertUnit(pair, value, direction = 'ab') {
  const u = UNITS[pair];
  if (!u) throw new Error('Unknown unit pair.');
  const v = Number(value);
  if (!Number.isFinite(v)) return NaN;
  return direction === 'ab' ? v * u.factor : v / u.factor;
}

/** Feet and inches from a length in inches, e.g. 70 in → { ft: 5, in: 10 }. */
export function feetInches(totalInches) {
  const ft = Math.floor(totalInches / 12);
  return { ft, in: totalInches - ft * 12 };
}

/** Pounds and ounces from pounds, e.g. 176.37 lb → { lb: 176, oz: 5.9 }. */
export function poundsOunces(lb) {
  const whole = Math.floor(lb);
  return { lb: whole, oz: (lb - whole) * 16 };
}
