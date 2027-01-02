# CP-MOD360 — segmented prime engine v0.1

**State:** candidate implementation on a feature branch; not merged, not wired to the current game UI.  
**Source repository:** chronorift-playable / Infinity Void Prime.  
**Algorithm:** segmented Sieve of Eratosthenes, inclusive interval mode only.  
**Engine version:** ivp-segmented-sieve-v0.1.0.

## 1. Why this increment

The existing scalable-prime-engine plan explicitly separates prime generation from the MOD360 visualization layer and calls for a bounded segmented engine before UI integration. The current playable HTML remains an independent historical/gameplay artifact. This increment adds a pure module and finite tests without editing that HTML or replacing the current trial-division helper.

## 2. Typed contract

~~~typescript
type PrimeIntervalSpec = {
  low: number;                 // inclusive, safe integer >= 0
  high: number;                // inclusive, safe integer >= low
  segmentCandidates?: number;  // default 32768, maximum 1,000,000
  maxBasePrime?: number;       // default 10,000,000
};

type PrimeSegment = {
  algorithmVersion: string;
  runId: string;               // deterministic locator, not a cryptographic digest
  segmentKey: string;          // deterministic local locator, not a durable receipt
  segmentId: number;
  low: number;
  high: number;
  candidateCount: number;
  primeCount: number;
  primes: readonly number[];
};

type Mod360Point = {
  value: number;
  bandIndex: number;           // floor(value / 360)
  residue: number;             // value mod 360
  phaseNumerator: number;      // residue
  phaseDenominator: 360;
  specialPrime: boolean;       // true for 2, 3, 5
};
~~~

The API is a generator: it yields one bounded segment at a time. Callers that collect every segment into one array defeat the memory-bound design.

## 3. Preconditions and explicit bounds

- Only interval mode [low, high] is implemented. first-N mode is not implemented.
- Inputs must be non-negative safe-integer JavaScript Numbers; no silent coercion.
- Default maximum base-prime bound is 10,000,000, so the default maximum high bound is 10^14.
- segmentCandidates is in [1, 1,000,000], default 32,768.
- The base sieve is generated through floor(sqrt(high)); requests exceeding maxBasePrime fail closed.
- No BigInt/UInt64 arithmetic, Worker/WASM, IndexedDB, durable checkpoint, resume, cancellation protocol or 100M scale claim is included.

## 4. Algorithm and invariants

For each segment [a,b]:

1. Allocate a Uint8Array of exactly b-a+1 candidate flags.
2. For each base prime p in ascending order, stop when p² > b.
3. Mark from max(p², ceil(a/p)·p) through b in steps of p.
4. Emit unmarked integers n >= 2 in ascending order.
5. Freeze the segment and prime array before yielding.

Invariants:

- Every emitted value lies inside its inclusive segment.
- Segment ranges are contiguous, non-overlapping and ordered.
- Concatenating segment outputs equals the output for the same interval under any permitted segment size.
- Same interval, segment size, maxBasePrime and engine version produce the same runId, segment boundaries, segmentKey values and prime values.
- Segment locators are not hashes and do not prove output integrity. A persistence adapter must bind exact source commit, normalized run spec, output bytes and SHA-256 before durable resume.
- Prime classification comes from the sieve output. MOD360 residue admissibility is only a necessary property for primes greater than 5, not a primality proof.

## 5. MOD360 projection

For each prime value n supplied by a segment:

- bandIndex = floor(n / 360)
- residue = n mod 360
- phase = residue / 360, represented exactly as the rational pair (phaseNumerator, phaseDenominator) = (residue, 360)
- 2, 3 and 5 are tracked as special primes.
- For n > 5, gcd(residue, 360) must equal 1.

The projection does not infer primality from a residue class and does not select a torus/cylinder mesh. Rendering remains a replaceable consumer-side adapter.

## 6. Complexity and resource model

For interval length N and base bound B=floor(sqrt(high)):

- Base-prime construction: O(B log log B) time and O(B) bytes for the composite bitmap, plus the base-prime list.
- Segment marking: O(N log log high) time in the classical bound.
- Working memory: O(B + segmentCandidates) plus one segment's output list.
- The generator does not retain prior segments after the caller releases them.

No measured peak-memory profile is claimed. No 100M acceptance gate is claimed.

## 7. Local evidence

Local runtime: Node.js v22.16.0.  
Test command: node --test games/infinity-void-prime/tests/prime-engine.test.mjs  
Result: 9/9 PASS.

Coverage:
- known prime list [0,30];
- singleton, perfect-square and segment-boundary intervals;
- segment-size invariance;
- independent trial-division oracle on [0,5000];
- known prime count pi(1,000,000)=78,498 over 31 segments;
- deterministic, version-sensitive segment locators;
- invalid bounds and resource caps;
- MOD360 rational projection and residue invariant;
- projection rejects inconsistent/unsorted output.

These are finite local tests, not a proof of universal correctness or target-device performance. GitHub Actions for the new branch and browser/device integration remain pending.

## 8. Next gates

| Gate | Status |
|---|---|
| G0 finite mathematical correctness | PASS locally |
| G1 segment determinism | PASS locally |
| G2 MOD360 residue invariant | PASS locally |
| G3 durable checkpoint/restart | NOT IMPLEMENTED |
| G4 measured memory bound | NOT RUN |
| G5 100M target + independent count audit | NOT RUN |
| G6 integration with game/UI and real-device validation | NOT RUN |

## 9. Source and reuse policy

The algorithm is an independent implementation from the mathematical description of the Sieve of Eratosthenes and segmented sieving; no external source code is copied. Reference: https://cp-algorithms.com/algebra/sieve-of-eratosthenes.html

The repository's root-level software license was not verified in this checkpoint. No license file or dependency is added. Keep this module isolated until the repository owner resolves any project-wide licensing policy.
