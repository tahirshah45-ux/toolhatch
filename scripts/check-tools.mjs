// Engine checks. Run: npm run check:tools
import assert from 'node:assert/strict';
import * as E from '../engine/src/index.js';

const t = (name, fn) => { try { fn(); console.log('ok  ', name); } catch (e) { console.error('FAIL', name, '\n', e.message); process.exitCode = 1; } };

t('countText', () => {
  const r = E.countText('Hello world. This is ToolHatch!\n\nSecond para.');
  assert.equal(r.words, 7); assert.equal(r.sentences, 3); assert.equal(r.paragraphs, 2);
  assert.equal(E.countText('').words, 0);
});
t('convertCase', () => {
  assert.equal(E.convertCase('the lord of the rings', 'title'), 'The Lord of the Rings');
  assert.equal(E.convertCase('HELLO WORLD. how are you', 'sentence'), 'Hello world. How are you');
  assert.equal(E.convertCase('user first name', 'camel'), 'userFirstName');
  assert.equal(E.convertCase('userFirstName', 'snake'), 'user_first_name');
  assert.equal(E.convertCase('User First Name', 'kebab'), 'user-first-name');
});
t('cleanText', () => {
  assert.equal(E.cleanText('a  b\nc\n\n\nd', { spaces: true, joinLines: true, emptyLines: true, trim: true }), 'a b c\nd');
});
t('base64 utf8 round trip', () => {
  const s = 'ToolHatch اردو 😀';
  assert.equal(E.base64Decode(E.base64Encode(s)), s);
  assert.equal(E.base64Encode('hi'), 'aGk=');
  assert.equal(E.base64Decode('aGk'), 'hi');
  assert.throws(() => E.base64Decode('***'));
});
t('url encode', () => {
  assert.equal(E.urlEncode('a b&c'), 'a%20b%26c');
  assert.equal(E.urlDecode('a%20b%26c'), 'a b&c');
  assert.throws(() => E.urlDecode('100%'));
});
t('jwt', () => {
  const h = E.base64Encode(JSON.stringify({ alg: 'HS256' })).replace(/=+$/, '');
  const p = E.base64Encode(JSON.stringify({ sub: '1', exp: 1 })).replace(/=+$/, '');
  const r = E.decodeJwt(`${h}.${p}.sig`);
  assert.equal(r.header.alg, 'HS256'); assert.equal(r.status, 'Expired');
});
t('json', () => {
  assert.equal(E.formatJson('{"a":1}', 2).output, '{\n  "a": 1\n}');
  assert.equal(E.formatJson('{"a": 1}', 0).output, '{"a":1}');
  const bad = E.formatJson('{"a":1,}');
  assert.equal(bad.ok, false); assert.match(bad.error, /Invalid JSON/);
});
t('slugify', () => {
  assert.equal(E.slugify('Crème Brûlée & The Best Recipe!'), 'creme-brulee-and-the-best-recipe');
  assert.equal(E.slugify('The Best Recipe for You', { removeStopWords: true }), 'best-recipe');
});
t('meta tags escape', () => {
  const out = E.buildMetaTags({ title: 'A "quoted" <title>', description: 'd', url: 'https://x.com/' });
  assert.match(out, /&quot;quoted&quot; &lt;title&gt;/);
});
t('robots', () => {
  const r = E.buildRobotsTxt({ disallow: ['admin', '/tmp'], sitemap: 'https://x.com/sitemap.xml', aiPolicy: 'block' });
  assert.match(r, /Disallow: \/admin/); assert.match(r, /User-agent: GPTBot/); assert.match(r, /Sitemap: https:\/\/x.com\/sitemap.xml/);
});
t('utm', () => {
  assert.equal(E.buildUtmUrl('https://x.com/p?a=1', { utm_source: 'fb', utm_medium: 'social', utm_campaign: 'nov sale' }),
    'https://x.com/p?a=1&utm_source=fb&utm_medium=social&utm_campaign=nov+sale');
  assert.throws(() => E.buildUtmUrl('x.com', {}));
});
t('keyword density', () => {
  const r = E.keywordDensity('free tools free tools and more free tools', { n: 2 });
  assert.equal(r.rows[0].term, 'free tools'); assert.equal(r.rows[0].count, 3);
});
t('password', () => {
  const r = E.generatePassword({ length: 24 });
  assert.equal(r.password.length, 24);
  assert.match(r.password, /[a-z]/); assert.match(r.password, /[A-Z]/); assert.match(r.password, /\d/);
  assert.throws(() => E.generatePassword({ lower: false, upper: false, digits: false, symbols: false }));
  const a = E.generatePassword({ length: 200, avoidAmbiguous: true }).password;
  assert.equal(a.length, 128); assert.doesNotMatch(a, /[Il1O0o]/);
});
t('qr payload', () => {
  assert.equal(E.buildQrPayload('wifi', { ssid: 'My;Net', password: 'p:w', security: 'WPA' }), String.raw`WIFI:T:WPA;S:My\;Net;P:p\:w;;`);
  assert.equal(E.buildQrPayload('email', { email: 'a@b.com', subject: 'Hi there' }), 'mailto:a@b.com?subject=Hi%20there');
});
t('temperature', () => { assert.equal(E.cToF(100), 212); assert.equal(E.round(E.fToC(98.6), 1), 37); });
t('percent', () => {
  assert.equal(E.percentOf(20, 150), 30); assert.equal(E.whatPercent(30, 150), 20); assert.equal(E.percentChange(50, 75), 50);
});
t('margin', () => {
  const m = E.marginFromCostPrice(50, 100); assert.equal(m.margin, 50); assert.equal(m.markup, 100);
  assert.equal(E.round(E.priceForMargin(60, 40)), 100);
});
t('pay', () => { const p = E.convertPay(52000, 'year'); assert.equal(p.hour, 25); assert.equal(p.week, 1000); });
