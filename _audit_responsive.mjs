import { chromium } from '@playwright/test';
const base = 'http://127.0.0.1:4173';
const viewports = [
  { name: '360x800', width: 360, height: 800 },
  { name: '390x844', width: 390, height: 844 },
  { name: '430x932', width: 430, height: 932 },
  { name: '768x1024', width: 768, height: 1024 },
  { name: '1024x768', width: 1024, height: 768 },
  { name: '1280x800', width: 1280, height: 800 },
  { name: '1440x900', width: 1440, height: 900 },
  { name: '1920x1080', width: 1920, height: 1080 },
];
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
async function login(page, email, password) {
  await page.goto(base + '/');
  await page.evaluate(() => localStorage.clear());
  await page.goto(base + '/login');
  await page.getByLabel('Email address').fill(email);
  await page.getByLabel('Password').fill(password);
  await page.locator('button[type="submit"]', { hasText: 'Sign in' }).click();
  await page.waitForURL(/\/home/,{timeout:15000});
}
const routes = { public: ['/', '/about', '/how-it-works', '/login', '/signup', '/forgot-password'],
  app: ['/home','/explore','/ideas','/ideas/i-001','/create?type=post','/network','/messages','/notifications','/saved','/profile/me','/settings','/settings/appearance','/workspace','/projects'] };
const all = [];
const browser = await chromium.launch({ executablePath: '/nix/store/lpdrfl6n16q5zdf8acp4bni7yczzcx3h-idx-builtins/bin/chromium-browser', headless: true, args:['--no-sandbox','--disable-dev-shm-usage'] });
const context = await browser.newContext();
const page = await context.newPage();
for (const vp of viewports) { await page.setViewportSize(vp); for (const route of routes.public) { try { all.push(await auditPage(page, route, vp.name)); } catch(e){ all.push({route,vp:vp.name,error:String(e).slice(0,120)});} } }
await page.setViewportSize({ width: 1280, height: 800 });
await login(page,'ada@brainiac.ng','password123');
for (const vp of viewports) { await page.setViewportSize(vp); for (const route of routes.app) { try { all.push(await auditPage(page, route, vp.name)); } catch(e){ all.push({route,vp:vp.name,error:String(e).slice(0,120)});} } }
const problems = all.filter(r => r.error || r.overflow > 2 || (r.offenders && r.offenders.length));
console.log('TOTAL', all.length, 'PROBLEMS', problems.length);
for (const p of problems) console.log(JSON.stringify(p));
await browser.close();
