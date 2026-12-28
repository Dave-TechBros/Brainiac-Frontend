import { chromium } from '@playwright/test';
const base = 'http://127.0.0.1:4173';
const vp = JSON.parse(process.argv[2]);
const routes = JSON.parse(process.argv[3]);
async function login(page, email, password) {
  await page.goto(base + '/');
  await page.evaluate(() => localStorage.clear());
  await page.goto(base + '/login');
  await page.getByLabel('Email address').fill(email);
  await page.getByLabel('Password').fill(password);
  await page.locator('button[type="submit"]', { hasText: 'Sign in' }).click();
  await page.waitForURL(/\/home/,{timeout:15000});
}
async function auditPage(page, route, vpName) {
  await page.goto(base + route, { waitUntil: 'domcontentloaded', timeout: 30000 });
  await page.waitForTimeout(800);
  return await page.evaluate(({route,vpName}) => {
    const el = document.documentElement;
    const overflow = el.scrollWidth - el.clientWidth;
    const offenders = [...document.querySelectorAll('body *')].flatMap((n) => {
      const r = n.getBoundingClientRect();
      if (r.width === 0 && r.height === 0) return [];
      if (r.right > el.clientWidth + 2 || r.left < -2) {
        const cls = (n.getAttribute('class') || '').toString().slice(0, 120);
        return [{ tag: n.tagName.toLowerCase(), cls, left: Math.round(r.left), right: Math.round(r.right), vw: el.clientWidth, width: Math.round(r.width), text:(n.textContent||'').trim().slice(0,30) }];
      }
      return [];
    }).slice(0, 5);
    return { route, vp: vpName, overflow, offenders };
  }, {route,vpName});
}
const browser = await chromium.launch({ executablePath: '/nix/store/lpdrfl6n16q5zdf8acp4bni7yczzcx3h-idx-builtins/bin/chromium-browser', headless: true, args:['--no-sandbox','--disable-dev-shm-usage'] });
const context = await browser.newContext({ viewport: vp });
const page = await context.newPage();
const results = [];
for (const route of routes.public || []) { try { results.push(await auditPage(page, route, vp.name)); } catch(e){ results.push({route,vp:vp.name,error:String(e).slice(0,120)});} }
if ((routes.app||[]).length) {
  await login(page,'ada@brainiac.ng','password123');
  for (const route of routes.app) { try { results.push(await auditPage(page, route, vp.name)); } catch(e){ results.push({route,vp:vp.name,error:String(e).slice(0,120)});} }
}
const problems = results.filter(r => r.error || r.overflow > 2 || (r.offenders && r.offenders.length));
console.log('VP', vp.name, 'TOTAL', results.length, 'PROBLEMS', problems.length);
for (const p of problems) console.log(JSON.stringify(p));
await browser.close();
