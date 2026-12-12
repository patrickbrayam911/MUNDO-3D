// QA do voo: rola até cada cena, transição e emenda, fotografa e confere os vídeos.
// uso: npm run qa -- <desktop|mobile> [pasta_saida] [url]
// Precisa do Google Chrome instalado (o playwright-core usa o Chrome do sistema).
import { mkdirSync } from 'node:fs';
import { chromium } from 'playwright-core';

const [mode = 'desktop', out = `qa/${mode}`, url = 'http://127.0.0.1:4173/MUNDO-3D/'] = process.argv.slice(2);
mkdirSync(out, { recursive: true });
const mobile = mode === 'mobile';

// Mesma conta do motor: scroll de cada segmento em alturas de tela (src/App.jsx).
const DIVE = [1.1, 1.25, 1.25, 1.25, 1.1], CONN = 1.35;
const segs = []; let off = 0;
DIVE.forEach((w, i) => {
  segs.push({ kind: 'cena', i, start: off, end: off + w }); off += w;
  if (i < DIVE.length - 1) { segs.push({ kind: 'trans', i, start: off, end: off + CONN }); off += CONN; }
});

const browser = await chromium.launch({ channel: 'chrome', headless: true });
const ctx = await browser.newContext(mobile
  ? { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true }
  : { viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();
const problems = [];
page.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') problems.push(`console.${m.type()}: ${m.text()}`); });
page.on('pageerror', e => problems.push(`pageerror: ${e.message}`));
page.on('requestfailed', r => problems.push(`requestfailed: ${r.url()} ${r.failure()?.errorText}`));
page.on('response', r => { if (r.status() >= 400) problems.push(`HTTP ${r.status()}: ${r.url()}`); });

await page.goto(url, { waitUntil: 'networkidle' });
const vh = await page.evaluate(() => window.innerHeight);
const shot = async (name, yvh) => {
  await page.evaluate(y => window.scrollTo(0, y), Math.round(yvh * vh));
  await page.waitForTimeout(1600);
  await page.screenshot({ path: `${out}/${name}.png` });
};

await shot('00-chegada', 0);
// Cada cena no meio (texto visível) e cada transição no meio.
for (const s of segs) await shot(`${s.kind}${s.i + 1}-meio`, (s.start + s.end) / 2);
// Emendas: logo antes e logo depois de cada troca de segmento.
for (let k = 1; k < segs.length; k++) {
  const b = segs[k].start;
  await shot(`emenda${k}-antes`, b - 0.03);
  await shot(`emenda${k}-depois`, b + 0.03);
}

const videos = await page.evaluate(() => [...document.querySelectorAll('video.sw-scene__video')].map(v => ({
  src: v.currentSrc.slice(0, 30), w: v.videoWidth, h: v.videoHeight, dur: +v.duration.toFixed(2),
  seekable: v.seekable.length ? +v.seekable.end(0).toFixed(2) : 0, ready: v.readyState,
})));

// Depois do voo: o conteúdo sobe por cima.
for (const id of ['sobre', 'contato']) {
  await page.evaluate(i => document.getElementById(i).scrollIntoView({ block: 'start' }), id);
  await page.waitForTimeout(700);
  await page.screenshot({ path: `${out}/pos-${id}.png` });
}
const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
// A demonstração não mostra preços.
const precos = await page.evaluate(() => (document.body.innerText.match(/R\$\s?\d/g) || []).length);
if (precos) problems.push(`preço na página: ${precos}`);
const wa = await page.evaluate(() => [...document.querySelectorAll('a[href*="wa.me"]')].map(a => ({ href: a.href.slice(0, 40), target: a.target, rel: a.rel })));

console.log(JSON.stringify({ mode, vh, totalVh: +off.toFixed(2), videos, overflow, whatsappLinks: wa.length,
  whatsappSemNovaAba: wa.filter(a => a.target !== '_blank' || !a.rel.includes('noopener')).length, problems }, null, 1));
await browser.close();
