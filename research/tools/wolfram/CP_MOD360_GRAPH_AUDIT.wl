(* CP-MOD360-RESEARCH-01 — deterministic graph audit; no web crawling. *)
ClearAll[CPMOD360DocumentIdentity, CPMOD360Audit, CPMOD360AuditFile, CPMOD360RequireThirtyRoots];

Options[CPMOD360Audit] = {CPMOD360RequireThirtyRoots -> True};

CPMOD360DocumentIdentity[d_Association] := Module[
  {h, u, id},
  h = Lookup[d, "content_hash", ""];
  u = Lookup[d, "canonical_url", Lookup[d, "url", ""]];
  id = ToString[Lookup[d, "id", ""]];
  Which[
    StringQ[h] && StringLength[h] > 0, "sha256:" <> ToLowerCase[h],
    StringQ[u] && StringLength[u] > 0,
      "url:" <> StringReplace[StringTrim[u], RegularExpression["#.*$"] -> ""],
    True, "id:" <> id
  ]
];

CPMOD360Audit[manifest_Association, OptionsPattern[]] := Module[
  {roots, docs, edges, rootIDs, docIDs, allIDs, edgePairs, verifiedEdges,
   graph, distance, reachability, docByID, metrics, rootDistances,
   reachedRoots, depths, incomingDocIDs, independentDocs, aRoots, aDocs,
   aDepth, classification, status, adjacency, walk, pathDepths},

  roots = Lookup[manifest, "root_nodes", {}];
  docs = Lookup[manifest, "documents", {}];
  edges = Lookup[manifest, "edges", {}];

  If[!ListQ[roots] || !ListQ[docs] || !ListQ[edges],
    Return[Failure["InvalidManifest", <|"Reason" -> "root_nodes, documents and edges must be lists"|>]]
  ];

  rootIDs = Lookup[#, "id", Missing["ID"]] & /@ roots;
  docIDs = Lookup[#, "id", Missing["ID"]] & /@ docs;
  allIDs = Join[rootIDs, docIDs];

  If[MemberQ[allIDs, _Missing] || !DuplicateFreeQ[allIDs],
    Return[Failure["InvalidIDs", <|"Reason" -> "IDs must exist and be unique"|>]]
  ];

  If[TrueQ[OptionValue[CPMOD360RequireThirtyRoots]] && Length[rootIDs] =!= 30,
    Return[Failure["RootCount", <|"Expected" -> 30, "Actual" -> Length[rootIDs]|>]]
  ];

  If[!And @@ (Lookup[#, "tier", -1] === 0 & /@ roots),
    Return[Failure["RootTier", <|"Reason" -> "Every root must have tier 0"|>]]
  ];

  If[!And @@ (IntegerQ[Lookup[#, "tier", -1]] && 1 <= Lookup[#, "tier", -1] <= 3 &&
       Lookup[#, "type", ""] === "document" & /@ docs),
    Return[Failure["DocumentTier", <|"Reason" -> "Documents require type=document and tier 1..3"|>]]
  ];

  verifiedEdges = Select[
    edges,
    AssociationQ[#] &&
      TrueQ[Lookup[#, "verified", False]] &&
      Lookup[#, "relation_type", ""] === "DOCUMENT_LINK" &&
      StringQ[Lookup[#, "evidence_url", ""]] &&
      StringLength[Lookup[#, "evidence_url", ""]] > 0 &
  ];

  edgePairs = ({Lookup[#, "from", Missing["From"]], Lookup[#, "to", Missing["To"]]} &) /@ verifiedEdges;

  If[!And @@ (MemberQ[allIDs, #] & /@ Flatten[edgePairs]),
    Return[Failure["EdgeEndpoint", <|"Reason" -> "Every verified edge endpoint must exist in the manifest"|>]]
  ];

  graph = Graph[allIDs, DirectedEdge @@@ edgePairs];
  adjacency = Association @ Table[r -> DeleteDuplicates[Lookup[Select[verifiedEdges, Lookup[#, "from", ""] === r &], "to"]], {r, allIDs}];
  distance[r_, d_] := Quiet @ Check[GraphDistance[graph, r, d], Infinity];
  docByID = AssociationThread[docIDs, docs];

  reachability = Association @ Table[
    r -> Association @ Table[d -> distance[r, d], {d, docIDs}],
    {r, rootIDs}
  ];

  metrics = Table[
    rootDistances = distance[#, target] & /@ rootIDs;
    reachedRoots = Pick[rootIDs, (# <= 3 &) /@ rootDistances];
    depths = Select[rootDistances, # <= 3 &];
    walk[u_, depth_, seen_] := Which[
      u === target, {depth}, depth >= 3, {},
      True, Flatten[walk[#, depth + 1, Append[seen, #]] & /@
        Select[Lookup[adjacency, u, {}], !MemberQ[seen, #] &]]
    ];
    pathDepths = Select[Flatten[walk[#, 0, {#}] & /@ rootIDs], IntegerQ[#] && 0 <= # <= 3 &];
    incomingDocIDs = DeleteDuplicates @ Cases[
      verifiedEdges,
      e_Association /; Lookup[e, "to", ""] === target &&
        MemberQ[docIDs, Lookup[e, "from", ""]] :> Lookup[e, "from"]
    ];
    independentDocs = DeleteDuplicates[CPMOD360DocumentIdentity[docByID[#]] & /@ incomingDocIDs];
    aRoots = Length[reachedRoots];
    aDocs = Length[independentDocs];
    aDepth = If[pathDepths === {}, 0, Max[pathDepths]];
    status = Lookup[docByID[target], "verification_status", "UNVERIFIED"];
    classification = Which[
      aRoots >= 3 && aDocs >= 2 &&
        status === "CONTENT_REVIEWED" &&
        TrueQ[Lookup[docByID[target], "identity_verified", False]] &&
        TrueQ[Lookup[docByID[target], "evidence_reviewed", False]],
        "Strong documentary attractor",
      aRoots >= 3 && aDocs >= 2, "Attractor candidate",
      aRoots >= 2, "Common source",
      True, "Unverified convergence"
    ];
    <|
      "id" -> target,
      "A_roots" -> aRoots,
      "A_docs" -> aDocs,
      "A_depth" -> aDepth,
      "root_ids" -> reachedRoots,
      "independent_incoming_documents" -> independentDocs,
      "classification" -> classification
    |>,
    {target, docIDs}
  ];

  <|
    "contract" -> "CP-MOD360-RESEARCH-01",
    "max_tier" -> 3,
    "root_count" -> Length[rootIDs],
    "document_count" -> Length[docIDs],
    "verified_document_edge_count" -> Length[verifiedEdges],
    "reachability" -> reachability,
    "attractors" -> metrics,
    "execution_scope" -> "manifest-only; no web search or content retrieval performed"
  |>
];

CPMOD360AuditFile[input_String, output_String, opts : OptionsPattern[CPMOD360Audit]] :=
 Module[{manifest, report},
  manifest = Import[input, "RawJSON"];
  report = CPMOD360Audit[manifest, opts];
  If[FailureQ[report], Return[report]];
  Export[output, report, "JSON"];
  report
];
