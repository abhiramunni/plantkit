/* PlantKit QA — headless jsdom, no external resources.
   Ground truth (hand-verified 30 Nov 2026, PlantKit.NOW='2026-11-30'):
   - Seeded plants (6): Goldie Money Plant 7d last 23 Nov -> due 30 Nov (today);
     Saanp Snake 14d last 20 Nov -> due 4 Dec; Lily Peace Lily 5d last 27 Nov -> due 2 Dec;
     Tulsi 2d last 29 Nov -> due 1 Dec; Vera Aloe 14d last 18 Nov -> due 2 Dec;
     Spidey Spider 7d last 28 Nov -> due 5 Dec.
   - Thirsty today: 1 (Goldie). Due tomorrow: Tulsi. Due in 2 days: Lily, Vera.
   - Seed log: 23 Nov Goldie, 26 Nov Tulsi, 27 Nov Lily, 27 Nov Tulsi, 28 Nov Spidey, 29 Nov Tulsi
     -> 5 waterings in last 7 days (23 Nov is outside the 7-day window); streak 4 (26,27,28,29 consecutive, last log yesterday).
   - Watering Goldie today -> lastWatered 30 Nov, next 7 Dec, streak 5, week 6, thirsty 0, log 7 entries.
   - Library: 12 plants. Pet-safe: Spider, Areca, Tulsi = 3. Low light: Snake, Peace Lily, ZZ = 3.
     Easiest: Money, Snake, Spider, Tulsi, Aloe, ZZ, Jade = 7. Loves sun: Tulsi, Aloe, Jade = 3.
   - Log strip: 7 days, wet days 26,27,28,29 Nov = 4 wet cells.
   - Guides: 6. Symptoms: 6. Light directions: 4.
*/
const fs = require('fs');
const { JSDOM, VirtualConsole } = require('/home/hatch/workspace/publish/washkit/node_modules/jsdom');

const html = fs.readFileSync(__dirname + '/index.html', 'utf8');
const errors = [];
const vc = new VirtualConsole();
vc.on('jsdomError', e => errors.push('jsdomError: ' + (e.detail && e.detail.stack ? e.detail.stack.split('\n')[0] : e.message)));
vc.on('error', e => errors.push('console.error: ' + e));

const dom = new JSDOM(html, {
  url: 'https://example.com/',
  runScripts: 'dangerously',
  virtualConsole: vc,
  beforeParse(window) {
    window.confirm = () => true;
    if (window.Element && window.Element.prototype) {
      window.Element.prototype.scrollIntoView = function () {};
    }
  }
});
const { window } = dom;
const { document } = window;
window.PlantKit.NOW = '2026-11-30';
window.PlantKit.renderAll();

function runTests() {
let pass = 0, fail = 0;
function t(name, cond, extra) {
  if (cond) { pass++; }
  else { fail++; console.log('FAIL: ' + name + (extra !== undefined ? ' :: ' + extra : '')); }
}
function txt(sel) { const el = document.querySelector(sel); return el ? el.textContent.trim() : null; }
function $(sel) { return document.querySelector(sel); }
function $$(sel) { return Array.from(document.querySelectorAll(sel)); }

/* ---- static content ---- */
t('title mentions PlantKit', document.title.includes('PlantKit'));
t('hero headline present', !!txt('.hero h1') && txt('.hero h1').includes('green thumb'));
t('hero img is data URI', $('.hero img') && $('.hero img').getAttribute('src').startsWith('data:image/webp;base64,'));
t('flat-lay img is data URI', $$('img').length === 2 && $$('img')[1].getAttribute('src').startsWith('data:image/webp;base64,'));
t('no pictographic emoji in html', !/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(html), 'emoji/dingbat found');
t('no literal undefined in rendered text', !document.body.textContent.includes('undefined'));
t('esc() regex exact once, no corrupted variant', (html.split('replace(/[&<>"]/g').length - 1) === 1 && !html.includes("replace(/[&<>\"/g"));
t('intro exists with skip', !!$('#intro') && !!$('#skipIntro'));
t('coach exists', !!$('#coach') && !!$('#coachNext'));
t('drawer exists', !!$('#drawer') && !!$('#drawerClose'));
t('toast exists', !!$('#toast'));

/* ---- seeded stats ---- */
t('stat plants = 6', txt('#statPlants') === '6', txt('#statPlants'));
t('stat thirsty = 1', txt('#statThirsty') === '1', txt('#statThirsty'));
t('stat streak = 4', txt('#statStreak') === '4', txt('#statStreak'));
t('stat week = 5', txt('#statWeek') === '5', txt('#statWeek'));

/* ---- today ---- */
t('today list has 1 row (Goldie)', $$('#todayList .todayRow').length === 1, $$('#todayList .todayRow').length);
t('today row names Goldie', txt('#todayList .todayRow') && txt('#todayList .todayRow').includes('Goldie'));
t('today empty note hidden', $('#todayEmpty').style.display === 'none');

/* ---- shelf ---- */
t('shelf has 6 plant cards', $$('#shelfGrid .plantCard').length === 6, $$('#shelfGrid .plantCard').length);
t('shelf has add card', !!$('#addCardBtn'));
t('Goldie card shows Water today pill', $$('#shelfGrid .plantCard')[0].textContent.includes('Water today') || document.body.textContent.includes('Water today'));
t('Saanp card shows due Dec 4', Array.from($$('#shelfGrid .plantCard')).some(c => c.textContent.includes('Saanp') && c.textContent.includes('4 Dec')), 'Saanp/Dec4 not found');
t('Lily card shows due Dec 2', Array.from($$('#shelfGrid .plantCard')).some(c => c.textContent.includes('Lily') && c.textContent.includes('2 Dec')));

/* ---- library ---- */
t('library has 12 cards', $$('#libGrid .libCard').length === 12, $$('#libGrid .libCard').length);
var LIBRARY_TYPES = ['Money Plant','Snake Plant','Spider Plant','Peace Lily','Areca Palm','Tulsi','Aloe Vera','ZZ Plant','Rubber Plant','Fiddle-Leaf Fig','Monstera','Jade Plant'];
t('library has all 12 types', LIBRARY_TYPES.every(ty => document.body.textContent.includes(ty)));
t('filter pet-safe shows 3', (function(){ $$('#libChips .chip').find(c => c.getAttribute('data-f')==='pet').click(); return $$('#libGrid .libCard').length === 3; })(), $$('#libGrid .libCard').length);
t('filter low light shows 3', (function(){ $$('#libChips .chip').find(c => c.getAttribute('data-f')==='low').click(); return $$('#libGrid .libCard').length === 3; })(), $$('#libGrid .libCard').length);
t('filter easiest shows 7', (function(){ $$('#libChips .chip').find(c => c.getAttribute('data-f')==='easy').click(); return $$('#libGrid .libCard').length === 7; })(), $$('#libGrid .libCard').length);
t('filter sun shows 3', (function(){ $$('#libChips .chip').find(c => c.getAttribute('data-f')==='sun').click(); return $$('#libGrid .libCard').length === 3; })(), $$('#libGrid .libCard').length);
t('filter all restores 12', (function(){ $$('#libChips .chip').find(c => c.getAttribute('data-f')==='all').click(); return $$('#libGrid .libCard').length === 12; })(), $$('#libGrid .libCard').length);

/* ---- doctor & light ---- */
t('6 symptom buttons', $$('#symGrid .symBtn').length === 6, $$('#symGrid .symBtn').length);
t('yellow leaves -> overwatering', (function(){ $$('#symGrid .symBtn').find(b => b.getAttribute('data-sym')==='yellow').click(); return txt('#docResult').includes('overwatering'); })(), txt('#docResult'));
t('drooping -> thirsty or drowning', (function(){ $$('#symGrid .symBtn').find(b => b.getAttribute('data-sym')==='droop').click(); return txt('#docResult').includes('thirsty'); })());
t('4 light buttons', $$('#lightGrid .lightBtn').length === 4, $$('#lightGrid .lightBtn').length);
t('south window lists Tulsi', (function(){ $$('#lightGrid .lightBtn').find(b => b.getAttribute('data-light')==='south').click(); return txt('#lightResult').includes('Tulsi'); })(), txt('#lightResult'));
t('north window lists ZZ Plant', (function(){ $$('#lightGrid .lightBtn').find(b => b.getAttribute('data-light')==='north').click(); return txt('#lightResult').includes('ZZ Plant'); })());

/* ---- log strip ---- */
t('log strip has 7 days', $$('#logStrip .logDay').length === 7, $$('#logStrip .logDay').length);
t('log strip has 4 wet days', $$('#logStrip .logDay.wet').length === 4, $$('#logStrip .logDay.wet').length);
t('log list shows 6 recent entries', $$('#logList .logRow').length === 6, $$('#logList .logRow').length);

/* ---- guides ---- */
t('6 guides', $$('#guideList .guide').length === 6, $$('#guideList .guide').length);
t('guide accordion opens', (function(){ const b = $$('#guideList .guide > button')[0]; b.click(); return $$('#guideList .guide')[0].classList.contains('open'); })());

/* ---- drawer ---- */
t('drawer opens for Goldie', (function(){ $$('#shelfGrid .plantCard').find(c => c.textContent.includes('Goldie')).click(); return $('#drawer').classList.contains('show') && txt('#drawerBody').includes('Money Plant'); })(), txt('#drawerBody'));
t('drawer shows next watering 30 Nov', txt('#drawerBody').includes('Mon, 30 Nov'), txt('#drawerBody'));

/* ---- watering action ---- */
t('watering Goldie updates state', (function(){
  window.PlantKit.waterPlant('p1');
  const st = window.PlantKit.getState();
  const g = st.plants.find(p => p.id === 'p1');
  return g.lastWatered === '2026-11-30' && st.log.length === 7;
})());
t('after watering: thirsty 0', txt('#statThirsty') === '0', txt('#statThirsty'));
t('after watering: streak 5', txt('#statStreak') === '5', txt('#statStreak'));
t('after watering: week 6', txt('#statWeek') === '6', txt('#statWeek'));
t('after watering: today list empty, note shown', $$('#todayList .todayRow').length === 0 && $('#todayEmpty').style.display !== 'none');

/* ---- add plant ---- */
t('add plant via form works', (function(){
  $('#fName').value = 'Test Fern';
  $('#fType').value = 'ZZ Plant';
  $('#fType').dispatchEvent(new window.Event('change'));
  $('#fLast').value = '2026-11-28';
  $('#addPlantBtn').click();
  return window.PlantKit.getState().plants.length === 7 && $$('#shelfGrid .plantCard').length === 7;
})(), window.PlantKit.getState().plants.length);
t('added plant interval defaults to library (14)', (function(){ const p = window.PlantKit.getState().plants.find(x => x.name === 'Test Fern'); return p && p.interval === 14; })());

/* ---- copy summary does not throw ---- */
t('copy summary click does not throw', (function(){ try { $('#copySummary').click(); return true; } catch (e) { return false; } })());

/* ---- remove samples (last: destructive) ---- */
t('remove samples clears seeded 6, keeps added 1', (function(){
  $('#removeSamples').click();
  const st = window.PlantKit.getState();
  return st.plants.length === 1 && st.plants[0].name === 'Test Fern';
})(), window.PlantKit.getState().plants.length);
t('after remove samples stats show 1 plant', txt('#statPlants') === '1', txt('#statPlants'));

console.log('\nPlantKit QA: ' + pass + ' passed, ' + fail + ' failed');
if (errors.length) { console.log('UNCAUGHT JS ERRORS (' + errors.length + '):'); errors.forEach(e => console.log('  ' + e)); }
else { console.log('Zero uncaught JS errors.'); }
process.exit(fail || errors.length ? 1 : 0);
}
setTimeout(runTests, 300);
