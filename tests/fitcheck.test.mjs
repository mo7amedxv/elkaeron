// Run with:  node --test      (from the repository root; Node 20 or newer, no install step)
// Tests the pure rule engine in assets/js/fitcheck.js (no browser, no dependencies).
import test from 'node:test';
import assert from 'node:assert/strict';
import { evaluate, readValues, PRESETS, RULES } from '../assets/js/fitcheck.js';

const run = (overrides = {}, base = PRESETS.fits) => evaluate(readValues({ ...base, ...overrides }).values);
const stateOf = (res, id) => res.checks.find((c) => c.id === id).state;

test('example "A build that fits" passes all seven checks', () => {
  const r = run();
  assert.equal(r.state, 'ok');
  assert.deepEqual(r.counts, { fits: 7, verify: 0, conflict: 0, skipped: 0, run: 7 });
});

test('example "Memory mismatch" conflicts only on memory type', () => {
  const r = run({}, PRESETS.memory);
  assert.equal(r.state, 'conflict');
  assert.equal(stateOf(r, 'memtype'), 'conflict');
  assert.equal(r.counts.conflict, 1);
  assert.equal(r.counts.fits, 6);
});

test('example "Tight graphics card" asks to verify, not conflict', () => {
  const r = run({}, PRESETS.tight);
  assert.equal(r.state, 'verify');
  assert.equal(stateOf(r, 'gpu'), 'verify');
});

test('example "Underpowered supply" conflicts on power', () => {
  const r = run({}, PRESETS.power);
  assert.equal(r.state, 'conflict');
  assert.equal(stateOf(r, 'power'), 'conflict');
});

test('socket mismatch is a conflict, same socket fits', () => {
  assert.equal(stateOf(run({ boardSocket: 'LGA1700' }), 'socket'), 'conflict');
  assert.equal(stateOf(run({ boardSocket: 'AM5' }), 'socket'), 'fits');
});

test('memory slots: modules may not exceed slots', () => {
  assert.equal(stateOf(run({ ramModules: '4', boardSlots: '2' }), 'slots'), 'conflict');
  assert.equal(stateOf(run({ ramModules: '2', boardSlots: '2' }), 'slots'), 'fits');
});

test('board size must not exceed the case', () => {
  assert.equal(stateOf(run({ boardForm: 'matx', caseForm: 'atx' }), 'form'), 'fits');
  assert.equal(stateOf(run({ boardForm: 'atx', caseForm: 'matx' }), 'form'), 'conflict');
  assert.equal(stateOf(run({ boardForm: 'itx', caseForm: 'itx' }), 'form'), 'fits');
});

test('graphics card length thresholds', () => {
  const at = (margin) => stateOf(run({ caseGpuMax: String(300 + margin), gpuLen: '300' }), 'gpu');
  assert.equal(at(RULES.gpuSpareOk), 'fits');
  assert.equal(at(RULES.gpuSpareOk - 1), 'verify');
  assert.equal(at(0), 'verify');
  assert.equal(at(-1), 'conflict');
});

test('cooler height thresholds', () => {
  const at = (margin) => stateOf(run({ caseCoolerMax: String(150 + margin), coolerHeight: '150' }), 'cooler');
  assert.equal(at(RULES.coolerSpareOk), 'fits');
  assert.equal(at(RULES.coolerSpareOk - 1), 'verify');
  assert.equal(at(0), 'verify');
  assert.equal(at(-1), 'conflict');
});

test('power thresholds: 1.4x fits, 1.1x verify, below conflict', () => {
  // draw = 100 + 225 + 75 = 400 W
  const at = (psu) => stateOf(run({ cpuWatts: '100', gpuWatts: '225', psuWatts: String(psu) }), 'power');
  assert.equal(RULES.otherWatts, 75);
  assert.equal(at(560), 'fits');     // exactly 1.40x
  assert.equal(at(559), 'verify');
  assert.equal(at(440), 'verify');   // exactly 1.10x
  assert.equal(at(439), 'conflict');
});

test('a system with no graphics card (0 W) is accepted', () => {
  const r = run({ gpuWatts: '0', gpuLen: '', caseGpuMax: '' });
  assert.equal(stateOf(r, 'power'), 'fits');
  assert.equal(stateOf(r, 'gpu'), 'skipped');
});

test('missing inputs are "skipped", never guessed', () => {
  const r = run({ cpuWatts: '' });
  assert.equal(stateOf(r, 'power'), 'skipped');
  assert.equal(r.counts.skipped, 1);
  assert.equal(r.state, 'ok'); // the checks that did run all passed, and the result says one was not run
});

test('optional cooler check is skipped when its inputs are blank', () => {
  assert.equal(stateOf(run({ coolerHeight: '' }), 'cooler'), 'skipped');
  assert.equal(stateOf(run({ caseCoolerMax: '' }), 'cooler'), 'skipped');
});

test('an empty form has nothing to check', () => {
  const r = evaluate(readValues({}).values);
  assert.equal(r.state, 'empty');
  assert.equal(r.counts.run, 0);
  assert.equal(r.counts.skipped, 7);
});

test('invalid numbers are flagged and treated as blank', () => {
  const { values, invalid } = readValues({ ...PRESETS.fits, gpuLen: '12.5', psuWatts: 'abc', cpuWatts: '-5', caseGpuMax: '9999' });
  assert.deepEqual(invalid.sort(), ['caseGpuMax', 'cpuWatts', 'gpuLen', 'psuWatts']);
  assert.ok(Number.isNaN(values.gpuLen) && Number.isNaN(values.psuWatts));
  const r = evaluate(values);
  assert.equal(stateOf(r, 'gpu'), 'skipped');
  assert.equal(stateOf(r, 'power'), 'skipped');
});

test('messages carry the numbers the rule used', () => {
  const r = run({}, PRESETS.fits);
  const power = r.checks.find((c) => c.id === 'power');
  assert.deepEqual([power.params.draw, power.params.psu, power.params.ratio], [445, 750, '1.69']);
  const gpu = r.checks.find((c) => c.id === 'gpu');
  assert.deepEqual([gpu.params.gpu, gpu.params.limit, gpu.params.margin], [305, 340, 35]);
});
