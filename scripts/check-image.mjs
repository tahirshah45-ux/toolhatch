import assert from 'node:assert/strict';
import * as I from '../engine/src/image.js';
const t = (name, fn) => { try { fn(); console.log('ok  ', name); } catch (e) { console.error('FAIL', name, '\n', e.message); process.exitCode = 1; } };
t('formatFromFile', () => {
  assert.equal(I.formatFromFile('a.JPEG', ''), 'jpg'); assert.equal(I.formatFromFile('x', 'image/webp'), 'webp');
  assert.equal(I.formatFromFile('IMG_1.HEIC', ''), 'heic'); assert.equal(I.formatFromFile('a.txt', 'text/plain'), '');
});
t('renameExt', () => { assert.equal(I.renameExt('photo.final.png', 'jpg'), 'photo.final.jpg'); assert.equal(I.renameExt('', 'png'), 'image.png'); });
t('targetSize percent/exact/max', () => {
  assert.deepEqual(I.targetSize({ width: 4000, height: 3000 }, { mode: 'percent', percent: 50 }), { width: 2000, height: 1500 });
  assert.deepEqual(I.targetSize({ width: 4000, height: 3000 }, { mode: 'exact', width: 800 }), { width: 800, height: 600 });
  assert.deepEqual(I.targetSize({ width: 4000, height: 3000 }, { mode: 'exact', width: 800, height: 800 }), { width: 800, height: 600 });
  assert.deepEqual(I.targetSize({ width: 4000, height: 3000 }, { mode: 'exact', width: 800, height: 800, keepAspect: false }), { width: 800, height: 800 });
  assert.deepEqual(I.targetSize({ width: 1000, height: 500 }, { mode: 'max', maxSide: 2000 }), { width: 1000, height: 500 });
  assert.throws(() => I.targetSize({ width: 10, height: 10 }, { mode: 'exact' }));
});
t('cropRect', () => {
  assert.deepEqual(I.cropRect({ width: 4000, height: 3000 }, { aspect: '1:1' }), { x: 500, y: 0, width: 3000, height: 3000 });
  assert.deepEqual(I.cropRect({ width: 1000, height: 1000 }, { aspect: '16:9', anchor: 'top' }), { x: 0, y: 0, width: 1000, height: 563 });
  assert.deepEqual(I.cropRect({ width: 1000, height: 1000 }, { aspect: '1:1', size: 50, anchor: 'bottom-right' }), { x: 500, y: 500, width: 500, height: 500 });
});
t('quality + savings', () => { assert.equal(I.clampQuality(80), 0.8); assert.equal(I.clampQuality(2), 0.02 < 0.05 ? 0.05 : 0.02); assert.equal(I.savings(1000, 250), 75); });
