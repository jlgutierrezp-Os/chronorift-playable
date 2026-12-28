(* CP-MOD360 — finite exact audit of the reduced residue wheel modulo 360.
   Uses Wolfram Language PrimeQ and PrimePi for an independent cross-check.
   This is a finite computation, not a proof of any infinite prime pattern. *)

ClearAll[CPMOD360WheelAudit];

CPMOD360WheelAudit[kMax_Integer?NonNegative] := Module[
  {modulus = 360, residues, counts, upper, wheelPrimeTotal, primePiCheck, report},

  residues = Select[Range[0, modulus - 1], CoprimeQ[#, modulus] &];

  counts = Association @ Table[
    ToString[r] -> Count[modulus Range[0, kMax] + r, _?PrimeQ],
    {r, residues}
  ];

  upper = modulus kMax + modulus - 1;
  wheelPrimeTotal = Total[Values[counts]];
  primePiCheck = PrimePi[upper] - PrimePi[5];

  report = <|
    "audit_id" -> "CP-MOD360-WHEEL-AUDIT",
    "modulus" -> modulus,
    "k_min" -> 0,
    "k_max_inclusive" -> kMax,
    "reduced_residue_count" -> Length[residues],
    "reduced_residues" -> residues,
    "prime_counts_by_residue" -> counts,
    "wheel_prime_total" -> wheelPrimeTotal,
    "PrimePi_crosscheck_primes_gt_5" -> primePiCheck,
    "crosscheck_passed" -> (wheelPrimeTotal == primePiCheck),
    "scope_note" -> "Exact finite enumeration; no inference about infinite residue-class prime counts."
  |>;

  If[TrueQ[report["crosscheck_passed"]],
    report,
    Failure["PrimeCountCrosscheckFailed", report]
  ]
];

(* Reproducible baseline used in CP-MOD360 documentation. *)
CPMOD360WheelAudit[1000]
