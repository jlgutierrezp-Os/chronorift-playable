import test from "node:test";
import assert from "node:assert/strict";
import {
  DEFAULT_SEGMENT_CANDIDATES,
  PRIME_ENGINE_VERSION,
  projectPrimeSegmentToMod360,
  segmentedPrimeSegments,
} from "../prime-engine.mjs";

function collect(spec) {
  return [...segmentedPrimeSegments(spec)];
}

function trialPrime(n) {
  if (n < 2) return false;
  if (n === 2) return true;
  if (n % 2 === 0) return false;
  for (let divisor = 3; divisor * divisor <= n; divisor += 2) {
    if (n % divisor === 0) return false;
  }
  return true;
}

function gcd(a, b) {
  while (b !== 0) [a, b] = [b, a % b];
  return a;
}

test("enumerates the known prime set across seven-candidate segments", () => {
  const segments = collect({ low: 0, high: 30, segmentCandidates: 7 });
  assert.deepEqual(segments.flatMap((segment) => segment.primes), [
    2, 3, 5, 7, 11, 13, 17, 19, 23, 29,
  ]);
  assert.deepEqual(segments.map(({ low, high }) => [low, high]), [
    [0, 6], [7, 13], [14, 20], [21, 27], [28, 30],
  ]);
  assert.equal(segments.reduce((sum, segment) => sum + segment.primeCount, 0), 10);
});

test("handles singleton, perfect-square and segment-boundary intervals", () => {
  assert.deepEqual(collect({ low: 49, high: 49, segmentCandidates: 1 })[0].primes, []);
  assert.deepEqual(collect({ low: 48, high: 50, segmentCandidates: 3 })[0].primes, []);
  assert.deepEqual(collect({ low: 47, high: 53, segmentCandidates: 2 }).flatMap((s) => s.primes), [47, 53]);
  assert.deepEqual(collect({ low: 6, high: 8, segmentCandidates: 1 }).flatMap((s) => s.primes), [7]);
});

test("is invariant under segment size for the same interval", () => {
  const expected = collect({ low: 0, high: 20_000, segmentCandidates: 20_001 }).flatMap((s) => s.primes);
  for (const segmentCandidates of [1, 7, 64, 997, DEFAULT_SEGMENT_CANDIDATES]) {
    const actual = collect({ low: 0, high: 20_000, segmentCandidates }).flatMap((s) => s.primes);
    assert.deepEqual(actual, expected);
  }
});

test("matches an independent trial-division oracle on a finite domain", () => {
  const expected = [];
  for (let n = 0; n <= 5_000; n += 1) if (trialPrime(n)) expected.push(n);
  const actual = collect({ low: 0, high: 5_000, segmentCandidates: 113 }).flatMap((s) => s.primes);
  assert.deepEqual(actual, expected);
});

test("matches the known prime-count reference pi(1,000,000) = 78,498", () => {
  const segments = collect({ low: 0, high: 1_000_000, segmentCandidates: 32_768 });
  assert.equal(segments.reduce((sum, segment) => sum + segment.primeCount, 0), 78_498);
  assert.equal(segments.length, 31);
});

test("segment identities are deterministic and version-sensitive", () => {
  const a = collect({ low: 10, high: 50, segmentCandidates: 9 });
  const b = collect({ low: 10, high: 50, segmentCandidates: 9 });
  assert.equal(a[0].algorithmVersion, PRIME_ENGINE_VERSION);
  assert.deepEqual(a.map((s) => s.segmentKey), b.map((s) => s.segmentKey));
  assert.notEqual(a[0].runId, collect({ low: 10, high: 50, segmentCandidates: 10 })[0].runId);
});

test("rejects invalid bounds, unsafe integers and unbounded resource requests", () => {
  assert.throws(() => collect({ low: -1, high: 10 }), RangeError);
  assert.throws(() => collect({ low: 10, high: 9 }), RangeError);
  assert.throws(() => collect({ low: 0, high: Number.MAX_SAFE_INTEGER + 1 }), RangeError);
  assert.throws(() => collect({ low: 0, high: 100, segmentCandidates: 0 }), RangeError);
  assert.throws(() => collect({ low: 0, high: 100, segmentCandidates: 1_000_001 }), RangeError);
  assert.throws(() => collect({ low: 0, high: 100, maxBasePrime: 10_000_001 }), RangeError);
  assert.throws(() => collect({ low: 0, high: 100_000_000_000_000, maxBasePrime: 100 }), RangeError);
});

test("projects prime segment values into exact MOD360 coordinates", () => {
  const segment = collect({ low: 2, high: 370, segmentCandidates: 500 })[0];
  const projected = projectPrimeSegmentToMod360(segment);
  assert.deepEqual(projected.specialPrimes, [2, 3, 5]);
  const seven = projected.points.find((point) => point.value === 7);
  assert.deepEqual(seven, {
    value: 7,
    bandIndex: 0,
    residue: 7,
    phaseNumerator: 7,
    phaseDenominator: 360,
    specialPrime: false,
  });
  const threeSixtySeven = projected.points.find((point) => point.value === 367);
  assert.equal(threeSixtySeven.bandIndex, 1);
  assert.equal(threeSixtySeven.residue, 7);
  for (const point of projected.points) {
    if (point.value > 5) assert.equal(gcd(point.residue, 360), 1);
  }
});

test("projection rejects inconsistent, unsorted and non-admissible purported prime output", () => {
  assert.throws(() => projectPrimeSegmentToMod360({ primeCount: 2, primes: [2] }), RangeError);
  assert.throws(() => projectPrimeSegmentToMod360({ primes: [7, 5] }), RangeError);
  assert.throws(() => projectPrimeSegmentToMod360({ primes: [2, 3, 5, 9] }), RangeError);
  assert.throws(() => projectPrimeSegmentToMod360({ low: 8, high: 10, primes: [7] }), RangeError);
});
