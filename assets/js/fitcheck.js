/* elKaeron fit check
   --------------------------------------------------------------------------
   Everything here runs in the browser on numbers the visitor types in. There is no parts
   database, no network request and no storage. Every rule and threshold is in RULES and
   evaluate() below, and is explained on method.html.
   -------------------------------------------------------------------------- */
import { t, registerEn, onLangChange } from './i18n.js';

/* ---------- Rules (documented in method.html#checks) ---------- */
export const RULES = {
  gpuSpareOk: 10,      // mm of spare length at or above which a card "fits"
  coolerSpareOk: 5,    // mm of spare height at or above which a cooler "fits"
  otherWatts: 75,      // allowance for board, memory, drives and fans
  psuRatioOk: 1.4,     // supply rating / estimated draw at or above which power "fits"
  psuRatioVerify: 1.1, // at or above this but below psuRatioOk -> "verify"; below -> "conflict"
};
const FORM_RANK = { itx: 1, matx: 2, atx: 3 };
const FORM_NAME = { itx: 'Mini-ITX', matx: 'Micro-ATX', atx: 'ATX' };

/* numeric fields: [min, max] accepted; anything else is flagged and treated as empty */
const RANGE = {
  cpuWatts: [1, 600], gpuWatts: [0, 900], psuWatts: [100, 2000],
  gpuLen: [50, 500], caseGpuMax: [50, 600], caseCoolerMax: [50, 250], coolerHeight: [20, 250],
};
const SELECTS = ['cpuSocket', 'boardSocket', 'boardMem', 'boardForm', 'boardSlots', 'ramType', 'ramModules', 'caseForm'];

/* example builds (illustrative numbers, not real products) */
const BASE = {
  cpuSocket: 'AM5', cpuWatts: '120', boardSocket: 'AM5', boardMem: 'DDR5', boardForm: 'atx', boardSlots: '4',
  ramType: 'DDR5', ramModules: '2', caseForm: 'atx', caseGpuMax: '340', caseCoolerMax: '170',
  gpuLen: '305', gpuWatts: '250', psuWatts: '750', coolerHeight: '158',
};
export const PRESETS = {
  fits: { ...BASE },
  memory: { ...BASE, cpuSocket: 'LGA1700', boardSocket: 'LGA1700', boardMem: 'DDR4', ramType: 'DDR5' },
  tight: { ...BASE, gpuLen: '336' },
  power: { ...BASE, psuWatts: '450' },
};

/* ---------- English strings (Arabic lives in ar.js) ---------- */
registerEn({
  'fc.name.socket': 'Socket',
  'fc.name.memtype': 'Memory type',
  'fc.name.slots': 'Memory slots',
  'fc.name.form': 'Board size',
  'fc.name.gpu': 'Graphics card length',
  'fc.name.cooler': 'CPU cooler height',
  'fc.name.power': 'Power headroom',
  'fc.state.fits': 'Fits',
  'fc.state.verify': 'Verify',
  'fc.state.conflict': 'Conflict',
  'fc.state.skipped': 'Not checked',
  'fc.msg.socket.fits': 'The CPU and the board both use {socket}.',
  'fc.msg.socket.conflict': 'The CPU is made for {cpu} but the board has {board}. The chip will not seat in that board.',
  'fc.msg.socket.skipped': 'Choose a socket for both the CPU and the board.',
  'fc.msg.memtype.fits': '{type} memory in a board that takes {type}.',
  'fc.msg.memtype.conflict': 'The board takes {board} but the memory is {ram}. The notch sits in a different place, so the modules will not go into the slots.',
  'fc.msg.memtype.skipped': 'Choose a memory type for the board and for the modules.',
  'fc.msg.slots.fits': 'Modules: {n}. Board slots: {slots}.',
  'fc.msg.slots.conflict': 'Modules: {n}. Board slots: {slots}. The board cannot hold that many.',
  'fc.msg.slots.skipped': 'Choose how many modules you plan to install and how many slots the board has.',
  'fc.msg.form.fits': 'The board is {board}, and the case takes boards up to {case}.',
  'fc.msg.form.conflict': 'The board is {board}, but the largest board this case takes is {case}.',
  'fc.msg.form.skipped': 'Choose the board size and the largest size the case takes.',
  'fc.msg.gpu.fits': 'The card is {gpu} mm and the case allows {limit} mm, leaving {margin} mm to spare.',
  'fc.msg.gpu.verify': 'Only {margin} mm to spare ({gpu} mm card, {limit} mm limit). Front fans or a radiator can take that space, so check the case maker\u2019s notes.',
  'fc.msg.gpu.conflict': 'The card is {over} mm longer than the {limit} mm the case allows.',
  'fc.msg.gpu.skipped': 'Enter the card length and the case limit to check this.',
  'fc.msg.cooler.fits': 'The cooler is {h} mm tall and the case allows {limit} mm, leaving {margin} mm to spare.',
  'fc.msg.cooler.verify': 'Only {margin} mm to spare ({h} mm cooler, {limit} mm limit). Check that the side panel still closes.',
  'fc.msg.cooler.conflict': 'The cooler is {over} mm taller than the {limit} mm the case allows.',
  'fc.msg.cooler.skipped': 'Optional. Enter the cooler height and the case limit to check this.',
  'fc.msg.power.fits': 'Estimated draw is about {draw} W ({cpu} W CPU + {gpu} W graphics + {other} W for everything else). The {psu} W supply has {ratio}\u00d7 that.',
  'fc.msg.power.verify': 'Estimated draw is about {draw} W and the supply is {psu} W ({ratio}\u00d7). It should run, but there is little room for load spikes or an ageing supply.',
  'fc.msg.power.conflict': 'Estimated draw is about {draw} W and the supply is {psu} W ({ratio}\u00d7). That is too little room to rely on. The graphics card maker\u2019s recommended supply size is a better guide.',
  'fc.msg.power.skipped': 'Enter CPU power, graphics card power (0 if there is none) and the supply rating.',
  'fc.verdict.ok': 'Passes the checks we ran',
  'fc.verdict.verify': 'Fits on paper, with points to verify',
  'fc.verdict.conflict': 'Does not fit as entered',
  'fc.verdict.empty': 'Nothing to check yet',
  'fc.verdict.sub': 'Run:\u00A0{run}\u00A0\u00b7 Fit:\u00A0{fits}\u00A0\u00b7 To verify:\u00A0{verify}\u00A0\u00b7 Conflicts:\u00A0{conflict}\u00A0\u00b7 Not run:\u00A0{skipped}',
  'fc.verdict.sub.empty': 'Choose an example above, or fill in the fields.',
  'fc.err.range': 'Enter a whole number from {min} to {max}.',
  'fc.copy.ok': 'Copied to the clipboard.',
  'fc.copy.fail': 'Could not copy. Select the result text and copy it by hand.',
  'fc.copy.title': 'elKaeron fit check',
  'fc.copy.result': 'Result',
  'fc.copy.notchecked': 'Not checked',
  'fc.copy.foot': 'Based on numbers entered by hand. A pass is not a guarantee.',
  'fc.exlabel': 'Showing an example: {name}. Change any value to check your own parts.',
  'fc.bar.example': 'Example',
  'fc.copy.example': 'Example numbers, not a real build: {name}',
});

/* ---------- Pure rule engine ---------- */
function num(v, name) {
  if (v === '' || v == null) return { value: NaN, bad: false };
  const n = Number(v);
  const [min, max] = RANGE[name];
  const ok = Number.isInteger(n) && n >= min && n <= max;
  return { value: ok ? n : NaN, bad: !ok };
}

export function readValues(raw) {
  const v = {};
  const bad = [];
  SELECTS.forEach((k) => { v[k] = raw[k] || ''; });
  Object.keys(RANGE).forEach((k) => {
    const r = num(raw[k], k);
    v[k] = r.value;
    if (r.bad) bad.push(k);
  });
  return { values: v, invalid: bad };
}

const ok = (n) => Number.isFinite(n);

export function evaluate(v) {
  const checks = [];
  const add = (id, state, params) => checks.push({ id, state, key: `fc.msg.${id}.${state}`, params: params || {} });

  // 1 socket
  if (v.cpuSocket && v.boardSocket) {
    v.cpuSocket === v.boardSocket
      ? add('socket', 'fits', { socket: v.cpuSocket })
      : add('socket', 'conflict', { cpu: v.cpuSocket, board: v.boardSocket });
  } else add('socket', 'skipped');

  // 2 memory type
  if (v.boardMem && v.ramType) {
    v.boardMem === v.ramType
      ? add('memtype', 'fits', { type: v.ramType })
      : add('memtype', 'conflict', { board: v.boardMem, ram: v.ramType });
  } else add('memtype', 'skipped');

  // 3 memory slots
  if (v.ramModules && v.boardSlots) {
    const n = Number(v.ramModules), slots = Number(v.boardSlots);
    add('slots', n <= slots ? 'fits' : 'conflict', { n, slots });
  } else add('slots', 'skipped');

  // 4 board size in case
  if (v.boardForm && v.caseForm) {
    const params = { board: FORM_NAME[v.boardForm], case: FORM_NAME[v.caseForm] };
    add('form', FORM_RANK[v.boardForm] <= FORM_RANK[v.caseForm] ? 'fits' : 'conflict', params);
  } else add('form', 'skipped');

  // 5 graphics card length
  if (ok(v.gpuLen) && ok(v.caseGpuMax)) {
    const margin = v.caseGpuMax - v.gpuLen;
    const state = margin < 0 ? 'conflict' : margin < RULES.gpuSpareOk ? 'verify' : 'fits';
    add('gpu', state, { gpu: v.gpuLen, limit: v.caseGpuMax, margin, over: -margin });
  } else add('gpu', 'skipped');

  // 6 cooler height (optional)
  if (ok(v.coolerHeight) && ok(v.caseCoolerMax)) {
    const margin = v.caseCoolerMax - v.coolerHeight;
    const state = margin < 0 ? 'conflict' : margin < RULES.coolerSpareOk ? 'verify' : 'fits';
    add('cooler', state, { h: v.coolerHeight, limit: v.caseCoolerMax, margin, over: -margin });
  } else add('cooler', 'skipped');

  // 7 power headroom
  if (ok(v.cpuWatts) && ok(v.gpuWatts) && ok(v.psuWatts)) {
    const draw = v.cpuWatts + v.gpuWatts + RULES.otherWatts;
    const ratio = v.psuWatts / draw;
    const state = ratio >= RULES.psuRatioOk ? 'fits' : ratio >= RULES.psuRatioVerify ? 'verify' : 'conflict';
    add('power', state, { draw, cpu: v.cpuWatts, gpu: v.gpuWatts, other: RULES.otherWatts, psu: v.psuWatts, ratio: ratio.toFixed(2) });
  } else add('power', 'skipped');

  const count = (s) => checks.filter((c) => c.state === s).length;
  const counts = { fits: count('fits'), verify: count('verify'), conflict: count('conflict'), skipped: count('skipped') };
  counts.run = counts.fits + counts.verify + counts.conflict;
  const state = counts.run === 0 ? 'empty' : counts.conflict ? 'conflict' : counts.verify ? 'verify' : 'ok';
  return { checks, counts, state };
}

/* ---------- DOM binding ---------- */
const ICON = { fits: 'i-check-circle', verify: 'i-alert', conflict: 'i-x-square', skipped: 'i-dash-circle' };
const BAR_ICON = { ok: 'i-check-circle', verify: 'i-alert', conflict: 'i-x-square', empty: 'i-dash-circle' };

export function mount(root) {
  const form = root.querySelector('#fc-form');
  const verdict = root.querySelector('#fc-verdict');
  const list = root.querySelector('#fc-checks');
  const live = root.querySelector('#fc-live');
  const bar = root.querySelector('#fc-bar');
  const copyBtn = root.querySelector('#fc-copy');
  const copyStatus = root.querySelector('#fc-copy-status');
  const exNote = root.querySelector('#fc-example');
  const presetBtns = [...root.querySelectorAll('[data-preset]')];
  let last = null;
  let liveTimer = null;

  const fields = [...SELECTS, ...Object.keys(RANGE)].reduce((o, k) => { o[k] = form.elements[k]; return o; }, {});

  // accept Arabic-Indic and Persian digits, so typing numbers on an Arabic keyboard works
  const asciiDigits = (v) => v.replace(/[\u0660-\u0669\u06F0-\u06F9]/g, (d) => String(d.charCodeAt(0) & 15));
  const raw = () => Object.fromEntries(Object.entries(fields).map(([k, el]) => [k, asciiDigits(el.value.trim())]));
  const setPressed = (name) => presetBtns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.preset === name)));

  const activeExample = () => presetBtns.find((b) => b.getAttribute('aria-pressed') === 'true')?.textContent.trim() || '';

  function applyPreset(name, announce = true) {
    Object.entries(PRESETS[name]).forEach(([k, val]) => { fields[k].value = val; });
    setPressed(name);
    render(announce);
  }

  // announce=false on first paint and on language change: a verdict spoken before the reader has touched anything is noise
  function render(announce = true) {
    const { values, invalid } = readValues(raw());
    Object.keys(RANGE).forEach((k) => {
      const el = fields[k];
      const err = form.querySelector(`#err-${k}`);
      const bad = invalid.includes(k);
      el.setAttribute('aria-invalid', bad ? 'true' : 'false');
      if (err) err.textContent = bad ? t('fc.err.range', { min: RANGE[k][0], max: RANGE[k][1] }) : '';
    });
    const res = evaluate(values);
    last = res;

    verdict.dataset.state = res.state;
    verdict.querySelector('.verdict-title').textContent = t(`fc.verdict.${res.state}`);
    verdict.querySelector('.verdict-sub').textContent = res.state === 'empty'
      ? t('fc.verdict.sub.empty')
      : t('fc.verdict.sub', res.counts);

    // compact result bar shown on narrow screens, where the full result sits far below the fields
    bar.dataset.state = res.state;
    const example = activeExample();
    exNote.hidden = !example;
    if (example) exNote.querySelector('span').textContent = t('fc.exlabel', { name: example });
    bar.querySelector('.rb-text').textContent = (example ? `${t('fc.bar.example')}: ` : '') + t(`fc.verdict.${res.state}`);
    bar.querySelector('use').setAttribute('href', `#${BAR_ICON[res.state]}`);

    list.replaceChildren(...res.checks.map((c) => {
      const li = document.createElement('li');
      li.className = 'check';
      li.dataset.state = c.state;
      li.innerHTML =
        `<svg class="icon" aria-hidden="true"><use href="#${ICON[c.state]}"/></svg>` +
        `<div><h4><span class="name"></span> <span class="state"></span></h4><p></p></div>`;
      li.querySelector('.name').textContent = t(`fc.name.${c.id}`);
      li.querySelector('.state').textContent = t(`fc.state.${c.state}`);
      li.querySelector('p').textContent = t(c.key, c.params);
      return li;
    }));

    clearTimeout(liveTimer);
    if (!announce) return;
    liveTimer = setTimeout(() => {
      live.textContent = res.state === 'empty'
        ? t('fc.verdict.empty')
        : `${t(`fc.verdict.${res.state}`)}. ${t('fc.verdict.sub', res.counts)}`;
    }, 700);
  }

  function summaryText() {
    const lines = [];
    const date = new Date().toISOString().slice(0, 10);
    lines.push(`${t('fc.copy.title')}, ${date}`);
    const example = activeExample();
    if (example) lines.push(t('fc.copy.example', { name: example }));
    lines.push(`${t('fc.copy.result')}: ${t(`fc.verdict.${last.state}`)}`);
    if (last.state !== 'empty') lines.push(t('fc.verdict.sub', last.counts));
    lines.push('');
    last.checks.forEach((c) => lines.push(`- ${t(`fc.name.${c.id}`)} (${t(`fc.state.${c.state}`)}): ${t(c.key, c.params)}`));
    const nc = [...root.querySelectorAll('.notchecked li')].map((li) => li.textContent.trim());
    if (nc.length) { lines.push(''); lines.push(`${t('fc.copy.notchecked')}:`); nc.forEach((s) => lines.push(`- ${s}`)); }
    lines.push('');
    lines.push(t('fc.copy.foot'));
    lines.push('https://mo7amedxv.github.io/elkaeron-v2/');
    return lines.join('\n');
  }

  async function copyText(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) { await navigator.clipboard.writeText(text); return true; }
    } catch (e) { /* fall through */ }
    try {
      const ta = document.createElement('textarea');
      ta.value = text; ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;opacity:0;inset-block-start:0';
      document.body.appendChild(ta); ta.select();
      const done = document.execCommand('copy');
      ta.remove();
      return done;
    } catch (e) { return false; }
  }

  form.addEventListener('input', (e) => { if (e.target.matches('input')) { setPressed(''); render(); } });
  form.addEventListener('change', (e) => { if (e.target.matches('select')) setPressed(''); render(); });
  form.addEventListener('submit', (e) => e.preventDefault());
  presetBtns.forEach((b) => b.addEventListener('click', () => applyPreset(b.dataset.preset)));
  root.querySelector('#fc-clear').addEventListener('click', () => {
    Object.values(fields).forEach((el) => { el.value = ''; });
    setPressed('');
    render();
    fields.cpuSocket.focus();
  });
  copyBtn.addEventListener('click', async () => {
    const done = await copyText(summaryText());
    copyStatus.textContent = done ? t('fc.copy.ok') : t('fc.copy.fail');
    setTimeout(() => { copyStatus.textContent = ''; }, 4000);
  });
  onLangChange(() => render(false));

  // Narrow screens: the full result sits below a long form. Show a compact verdict bar only while the form
  // is on screen and the full result is not, so it never covers either.
  const resultPanel = root.querySelector('.bench-result');
  if ('IntersectionObserver' in window && bar && resultPanel) {
    const seen = new Map([[form, false], [resultPanel, false]]);
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => seen.set(e.target, e.isIntersecting));
      bar.hidden = !(seen.get(form) && !seen.get(resultPanel));
    }, { rootMargin: '0px 0px -72px 0px' });
    io.observe(form);
    io.observe(resultPanel);
  }

  applyPreset('fits', false);
  return { evaluate, render };
}
