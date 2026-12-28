# CP-MOD360 — scalable prime engine plan

Status: **PROPOSED / NOT IMPLEMENTED**. This document defines the next isolated engineering increment. It does not claim that the current HTML can process 100 million values.

## 1. Decision boundary

The phrase “100 million” must resolve to one of two different workloads:

- **Integer interval:** enumerate primes in a specified inclusive interval [L,R].
- **First-N primes:** enumerate the first N primes, where N=100,000,000.

These are not interchangeable. The run contract must include exactly one mode and the corresponding bound/count.

## 2. Typed run contract

```ts
type UInt64 = bigint;

type PrimeRunSpec =
  | {
      mode: "interval";
      low: UInt64;
      high: UInt64;
      wheelModulus: 360;
      segmentCandidates: number;
      outputFormat: "csv" | "jsonl";
    }
  | {
      mode: "first_n_primes";
      count: UInt64;
      wheelModulus: 360;
      segmentCandidates: number;
      outputFormat: "csv" | "jsonl";
    };

type SegmentRecord = {
  runId: string;
  segmentId: UInt64;
  low: UInt64;
  high: UInt64;
  candidateCount: UInt64;
  primeCount: UInt64;
  residueCounts: Record<string, UInt64>;
  contentHash: string;
  status: "completed" | "failed";
};
```

The browser Number type is exact only through 2^53-1. Use BigInt or a 64-bit WASM/native engine for wider integer ranges. Do not silently coerce 64-bit values into Number.

## 3. Proposed pipeline

1. **Normalize:** validate the run mode, bounds, segment size, output format, and arithmetic domain.
2. **Base sieve:** generate all required base primes up to floor(sqrt(R)) for interval mode.
3. **Wheel prefilter:** represent only residues r with gcd(r,360)=1; handle 2, 3, and 5 separately.
4. **Segment:** process bounded consecutive intervals; do not allocate a full-range boolean array.
5. **Mark:** for each base prime p, begin at max(p², ceil(L/p)·p), then mark its multiples in the current segment.
6. **Enumerate:** emit unmarked candidates in ascending order; derive r=N mod 360 and k=floor(N/360).
7. **Aggregate:** compute per-residue counts, prime gaps, twin/cousin/sexy pairs, and user-defined family traces as separate derived outputs.
8. **Persist:** write deterministic chunks, a manifest, per-segment hashes, and a resumable checkpoint.
9. **Verify:** compare interval counts against an independent PrimePi result where available; use PrimeQ on selected boundary/random samples and known test vectors.
10. **Merge:** combine completed segments in segmentId order and verify the final count/hash before publishing.

## 4. Idempotency and recovery

Stable segment identity:

`segmentKey = hash(runSpecCanonical || segmentId || algorithmVersion)`

- Re-running a completed segment with the same key must produce the same output hash.
- A segment is committed only after its output chunk and metadata are both durable.
- Resume skips only segments with status=completed and a verified hash.
- Failed segments are retried independently; completed segments are not recomputed unless the algorithm version changes.
- A run-level manifest records input specification, algorithm version, source commit, toolchain, timestamps, segment table, checksums, and validation results.
- Rollback returns to the last manifest whose segment hashes and total counts passed validation.

## 5. Runtime architecture

Recommended separation:

- **UI:** configuration, progress, filters, charts, cancellation, and checkpoint selection.
- **Worker/WASM engine:** segmented sieve and per-segment computation; no UI-thread blocking.
- **Storage adapter:** chunked IndexedDB or downloadable files for local browser runs; object storage/release artifacts for durable large outputs.
- **Analysis layer:** reads completed chunks and builds MOD360 visualizations; it does not own the prime-generation algorithm.
- **Wolfram audit layer:** independent count checks, residue analysis, and mathematical validation.

Do not put 100 million values into one in-memory JavaScript array or one Git commit. Keep the visualizer as a consumer of compact summaries and bounded chunks.

## 6. Performance and validation gates

| Gate | Acceptance condition |
|---|---|
| G0 — correctness | Known small intervals match exact reference counts and explicit test vectors |
| G1 — segment determinism | Same run specification produces identical segment hashes |
| G2 — MOD360 | Every prime greater than 5 appears in a reduced residue class; no class membership is treated as primality proof |
| G3 — resumability | Interrupt/restart skips only verified completed segments |
| G4 — memory | Peak memory is bounded by segment size plus base-prime state and output buffers |
| G5 — scale | 100M target is completed and independently count-checked on the target runtime |
| G6 — visualization | UI renders summaries and samples without loading the full result set |

## 7. Technology evidence

- [CP-Algorithms — segmented sieve](https://cp-algorithms.com/algebra/sieve-of-eratosthenes.html#segmented-sieve) describes blockwise sieving using base primes up to sqrt(R).
- [primesieve algorithm documentation](https://github.com/kimwalisch/primesieve/blob/master/doc/ALGORITHMS.md) describes segmented Eratosthenes with wheel factorization and bucket sieving for improved cache efficiency at large ranges.
- [primesieve project](https://github.com/kimwalisch/primesieve) documents a mature multi-threaded implementation and its supported numeric range.

These are design references, not claims that this repository already integrates primesieve.

## 8. Current implementation boundary

The current MOD360 HTML is a visualization prototype. It generates a local prime list up to 260,000, allows a bounded display, and imports user-selected files using in-memory parsing and sparse primality checks. It does not implement the pipeline above, a worker engine, resumable chunks, or 100M validation.

**Next engineering increment:** implement and test the segmented engine as an isolated module; integrate only after G0–G5 pass. Preserve the existing HTML as the user-facing visualization until a replacement passes a separate review.
