export const PRIME_ENGINE_VERSION = "ivp-segmented-sieve-v0.1.0";
export const DEFAULT_SEGMENT_CANDIDATES = 32_768;
export const DEFAULT_MAX_BASE_PRIME = 10_000_000;
export const MAX_SEGMENT_CANDIDATES = 1_000_000;

function requireSafeInteger(value, name, minimum = 0) {
  if (!Number.isSafeInteger(value) || value < minimum) {
    throw new RangeError(name + " must be a safe integer >= " + minimum);
  }
}

function basePrimesUpTo(limit) {
  const composite = new Uint8Array(limit + 1);
  for (let p = 2; p * p <= limit; p += 1) {
    if (composite[p] !== 0) continue;
    for (let multiple = p * p; multiple <= limit; multiple += p) {
      composite[multiple] = 1;
    }
  }
  const primes = [];
  for (let value = 2; value <= limit; value += 1) {
    if (composite[value] === 0) primes.push(value);
  }
  return primes;
}

function gcd(a, b) {
  let x = a;
  let y = b;
  while (y !== 0) [x, y] = [y, x % y];
  return x;
}

/**
 * Enumerate primes in an inclusive integer interval using bounded segments.
 * v0.1 supports safe-integer Number arithmetic and a bounded base sieve only.
 * It deliberately does not claim BigInt/UInt64, first-N, persistence or 100M proof.
 */
export function* segmentedPrimeSegments(spec) {
  if (spec === null || typeof spec !== "object") {
    throw new TypeError("spec must be an object");
  }

  const {
    low,
    high,
    segmentCandidates = DEFAULT_SEGMENT_CANDIDATES,
    maxBasePrime = DEFAULT_MAX_BASE_PRIME,
  } = spec;

  requireSafeInteger(low, "low");
  requireSafeInteger(high, "high");
  if (high < low) throw new RangeError("high must be >= low");
  requireSafeInteger(segmentCandidates, "segmentCandidates", 1);
  if (segmentCandidates > MAX_SEGMENT_CANDIDATES) {
    throw new RangeError("segmentCandidates must be <= " + MAX_SEGMENT_CANDIDATES);
  }
  requireSafeInteger(maxBasePrime, "maxBasePrime", 2);
  if (maxBasePrime > DEFAULT_MAX_BASE_PRIME) {
    throw new RangeError("maxBasePrime must be <= " + DEFAULT_MAX_BASE_PRIME);
  }

  const baseLimit = Math.floor(Math.sqrt(high));
  if (baseLimit > maxBasePrime) {
    throw new RangeError(
      "base prime limit " + baseLimit + " exceeds configured maxBasePrime " + maxBasePrime,
    );
  }

  const basePrimes = basePrimesUpTo(baseLimit);
  const runId = [
    PRIME_ENGINE_VERSION,
    "interval",
    low,
    high,
    segmentCandidates,
    maxBasePrime,
  ].join(":");

  let segmentId = 0;
  for (let segmentLow = low; segmentLow <= high; segmentId += 1) {
    const segmentHigh = Math.min(high, segmentLow + segmentCandidates - 1);
    const composite = new Uint8Array(segmentHigh - segmentLow + 1);

    for (const prime of basePrimes) {
      const square = prime * prime;
      if (square > segmentHigh) break;
      const firstMultiple = Math.max(
        square,
        Math.ceil(segmentLow / prime) * prime,
      );
      for (let value = firstMultiple; value <= segmentHigh; value += prime) {
        composite[value - segmentLow] = 1;
      }
    }

    const primes = [];
    for (let value = segmentLow; value <= segmentHigh; value += 1) {
      if (value >= 2 && composite[value - segmentLow] === 0) primes.push(value);
    }

    const candidateCount = segmentHigh - segmentLow + 1;
    yield Object.freeze({
      algorithmVersion: PRIME_ENGINE_VERSION,
      runId,
      segmentKey: runId + ":segment:" + segmentId,
      segmentId,
      low: segmentLow,
      high: segmentHigh,
      candidateCount,
      primeCount: primes.length,
      primes: Object.freeze(primes),
    });

    segmentLow = segmentHigh + 1;
  }
}

/**
 * Project a segment's prime values to exact MOD360 coordinates.
 * This is a coordinate transform, not a primality test or proof.
 */
export function projectPrimeSegmentToMod360(segment) {
  if (segment === null || typeof segment !== "object" || !Array.isArray(segment.primes)) {
    throw new TypeError("segment must contain a primes array");
  }
  if (segment.primeCount !== undefined && segment.primeCount !== segment.primes.length) {
    throw new RangeError("primeCount does not match primes length");
  }

  const points = [];
  const specialPrimes = [];
  const residueCounts = new Map();
  let previous = -1;

  for (const value of segment.primes) {
    requireSafeInteger(value, "prime value", 2);
    if (Number.isSafeInteger(segment.low) && value < segment.low) {
      throw new RangeError("prime value below segment low");
    }
    if (Number.isSafeInteger(segment.high) && value > segment.high) {
      throw new RangeError("prime value above segment high");
    }
    if (value <= previous) throw new RangeError("prime values must be strictly ascending");
    previous = value;

    const bandIndex = Math.floor(value / 360);
    const residue = value % 360;
    const residueIsAdmissible = value <= 5 || gcd(residue, 360) === 1;
    if (value > 5 && !residueIsAdmissible) {
      throw new RangeError("MOD360 residue invariant failed for value > 5");
    }

    if (value <= 5) {
      specialPrimes.push(value);
    } else {
      residueCounts.set(residue, (residueCounts.get(residue) ?? 0) + 1);
    }

    points.push(Object.freeze({
      value,
      bandIndex,
      residue,
      phaseNumerator: residue,
      phaseDenominator: 360,
      specialPrime: value <= 5,
    }));
  }

  const sortedResidueCounts = Object.fromEntries(
    [...residueCounts.entries()].sort(([a], [b]) => a - b),
  );

  return Object.freeze({
    runId: segment.runId,
    segmentId: segment.segmentId,
    source: "segmented_sieve_segment",
    points: Object.freeze(points),
    specialPrimes: Object.freeze(specialPrimes),
    residueCounts: Object.freeze(sortedResidueCounts),
  });
}
