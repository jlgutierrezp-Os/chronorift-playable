# Wolfram audit tools

Wolfram is the independent computational/audit layer for CP-MOD360. It is not part of the browser runtime and does not crawl the web.

## Documentary graph audit

CP_MOD360_GRAPH_AUDIT.wl validates an already retrieved manifest:

- Input: JSON manifest with root_nodes, documents, and evidence-backed edges.
- Default gate: exactly 30 Tier-0 roots.
- Graph: directed DOCUMENT_LINK edges with verified=true and non-empty evidence_url only.
- Reachability: directed GraphDistance bounded at 3 edges.
- Deduplication identity: content_hash, then canonical_url/url, then stable ID.
- Output: A_roots, A_docs, A_depth and provisional attractor class.

Synthetic tests may set CPMOD360RequireThirtyRoots -> False. This option is for unit fixtures only, never for production corpus acceptance.

## MOD360 reduced-residue wheel audit

CP_MOD360_WHEEL_AUDIT.wl performs a finite exact enumeration:

- Computes all residues r with 0 ≤ r < 360 and gcd(r,360)=1.
- Counts primes among 360k+r, for 0 ≤ k ≤ K, using Wolfram PrimeQ.
- Cross-checks the sum against PrimePi[360 K+359]-PrimePi[5].
- Returns the residue set, counts per residue, total, and a Boolean cross-check result.

Baseline run with K=1000:

- Reduced residue classes: **96**.
- Prime values greater than 5 in the tested interval: **30,782**.
- Independent PrimePi cross-check: **30,782**.
- Cross-check: **passed**.

This finite result does not prove any infinite distribution claim, nor does it establish that every member of a reduced residue class is prime.

## Reproducibility and scope

Run the scripts in a Wolfram Language kernel. The wheel audit is self-contained and recomputes its result from the requested inclusive k-range. The graph audit is manifest-only; it does not perform web discovery or content retrieval.

A synthetic fixture has been evaluated for the graph audit; no real documentary corpus was loaded. Keep computational results, documentary evidence, and visualization hypotheses as separate evidence classes.
