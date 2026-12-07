import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculatePlanPrice,
  captureCredits,
  classifyEluntraCommand,
  computeEyeOffset,
  deleteSlide,
  duplicateSlide,
  estimatePdfCompression,
  formatFileSize,
  getAvailableCredits,
  releaseCredits,
  reorderSlides,
  reserveCredits,
  validateLeadForm,
} from './eluntraLogic';
import type { CreditLedgerState, SlideItem } from '../types/eluntra';

test('formatFileSize formats bytes, KB, and MB cleanly', () => {
  assert.equal(formatFileSize(512), '512 B');
  assert.equal(formatFileSize(1536), '1.5 KB');
  assert.equal(formatFileSize(18_400_000), '17.5 MB');
  assert.equal(formatFileSize(-10), '0 B');
});

test('calculatePlanPrice applies 20% annual discount and preserves free/custom plans', () => {
  assert.deepEqual(calculatePlanPrice(0, 'annual'), {
    displayMonthly: 0,
    annualTotal: 0,
    yearlySavings: 0,
  });
  assert.deepEqual(calculatePlanPrice(null, 'annual'), {
    displayMonthly: null,
    annualTotal: null,
    yearlySavings: 0,
  });
  const proAnnual = calculatePlanPrice(29, 'annual');
  assert.equal(proAnnual.displayMonthly, 23);
  assert.equal(proAnnual.annualTotal, 276);
  assert.equal(proAnnual.yearlySavings, 72);
});

test('estimatePdfCompression computes expected reduction percentages per preset', () => {
  const original = 18_400_000;
  const compact = estimatePdfCompression(original, 'compact');
  const balanced = estimatePdfCompression(original, 'balanced');
  const archive = estimatePdfCompression(original, 'archive');

  assert.ok(compact.processedBytes < balanced.processedBytes);
  assert.ok(balanced.processedBytes < archive.processedBytes);
  assert.equal(compact.reductionPercent, 90.6);
  assert.equal(compact.originalBytes - compact.processedBytes, compact.savedBytes);
});

test('classifyEluntraCommand distinguishes deterministic file ops from AI workflows', () => {
  const pdfPlan = classifyEluntraCommand('Compress this PDF below 2 MB');
  assert.equal(pdfPlan.targetModule, 'pdf');
  assert.equal(pdfPlan.requiresAi, false);
  assert.equal(pdfPlan.estimatedCredits, 0);

  const deckPlan = classifyEluntraCommand('Convert this Word document into 15 slides');
  assert.equal(deckPlan.targetModule, 'present');
  assert.equal(deckPlan.requiresAi, true);
  assert.ok(deckPlan.estimatedCredits > 0);

  const designPlan = classifyEluntraCommand('Create a corporate presentation cover with our navy and gold logo');
  assert.equal(designPlan.targetModule, 'design');
  assert.equal(designPlan.requiresAi, true);

  const videoPlan = classifyEluntraCommand('Convert demo video to GIF and mute audio');
  assert.equal(videoPlan.targetModule, 'video');
  assert.equal(videoPlan.requiresAi, false);
  assert.equal(videoPlan.estimatedCredits, 0);
});

test('credit ledger enforces idempotency on reserve, capture, and release', () => {
  const initial: CreditLedgerState = {
    allowance: 100,
    used: 10,
    reserved: 0,
    entries: [],
  };

  assert.equal(getAvailableCredits(initial), 90);

  const r1 = reserveCredits(initial, 12, 'Reserve deck generation', 'res-key-1', 'job-1');
  assert.equal(r1.ok, true);
  assert.equal(r1.state.reserved, 12);
  assert.equal(getAvailableCredits(r1.state), 78);

  // Duplicate idempotency key must not double-reserve
  const rDup = reserveCredits(r1.state, 12, 'Reserve deck generation', 'res-key-1', 'job-1');
  assert.equal(rDup.ok, true);
  assert.equal(rDup.state.reserved, 12);

  // Capture moves reserved -> used
  const captured = captureCredits(r1.state, 12, 'Capture deck generation', 'cap-key-1', 'job-1');
  assert.equal(captured.reserved, 0);
  assert.equal(captured.used, 22);

  // Duplicate capture must not double-charge
  const capturedDup = captureCredits(captured, 12, 'Capture deck generation', 'cap-key-1', 'job-1');
  assert.equal(capturedDup.used, 22);

  // Reserve & release on failure restores available credits
  const r2 = reserveCredits(captured, 20, 'Reserve design', 'res-key-2', 'job-2');
  const released = releaseCredits(r2.state, 20, 'Release failed job', 'rel-key-2', 'job-2');
  assert.equal(released.reserved, 0);
  assert.equal(getAvailableCredits(released), 78);

  // Over-budget reservation fails cleanly
  const over = reserveCredits(released, 200, 'Too large', 'res-key-3');
  assert.equal(over.ok, false);
});

test('slide helpers reorder, duplicate, and protect last remaining slide', () => {
  const slides: SlideItem[] = [
    { id: 's1', kicker: '01', title: 'Intro', keyMessage: 'M1', layout: 'title', bullets: ['A'], speakerNotes: 'N1' },
    { id: 's2', kicker: '02', title: 'Metrics', keyMessage: 'M2', layout: 'metric', bullets: ['B'], speakerNotes: 'N2' },
  ];

  const reordered = reorderSlides(slides, 0, 1);
  assert.deepEqual(reordered.map((s) => s.id), ['s2', 's1']);

  const duplicated = duplicateSlide(slides, 0, 's3');
  assert.equal(duplicated.length, 3);
  assert.equal(duplicated[1].title, 'Intro (Copy)');

  const deletedOne = deleteSlide(slides, 1);
  assert.equal(deletedOne.length, 1);
  const cannotDeleteLast = deleteSlide(deletedOne, 0);
  assert.equal(cannotDeleteLast.length, 1);
});

test('validateLeadForm catches missing or malformed fields and passes valid input', () => {
  const invalid = validateLeadForm({
    fullName: '',
    email: 'not-an-email',
    organisation: 'A',
    moduleInterest: 'Eluntra Present',
    teamSize: '11-50',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.fullName);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.organisation);

  const valid = validateLeadForm({
    fullName: 'Amara Okafor',
    email: 'amara@meridiangroup.com',
    organisation: 'Meridian Advisory',
    moduleInterest: 'Eluntra Present',
    teamSize: '51-250',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('computeEyeOffset tracks cursor direction and clamps within maxRadius', () => {
  assert.deepEqual(computeEyeOffset(100, 100, 100, 100, 3), { x: 0, y: 0 });

  const right = computeEyeOffset(500, 100, 100, 100, 3);
  assert.equal(right.x, 3);
  assert.equal(right.y, 0);

  const bottomLeft = computeEyeOffset(0, 600, 300, 100, 3.2);
  assert.ok(bottomLeft.x < 0);
  assert.ok(bottomLeft.y > 0);
  assert.ok(Math.hypot(bottomLeft.x, bottomLeft.y) <= 3.25);
});
