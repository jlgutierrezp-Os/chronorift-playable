# Wolfram audit tools

The Wolfram Language script in this folder validates and audits an already retrieved manifest. It does not perform Tier-3 web discovery or infer documentary edges.

- Input: JSON manifest with root_nodes, documents, and evidence-backed edges.
- Default gate: exactly 30 Tier-0 roots.
- Graph: directed DOCUMENT_LINK edges with verified=true and non-empty evidence_url only.
- Reachability: directed GraphDistance bounded at 3 edges.
- Deduplication identity: content_hash, then canonical_url/url, then stable ID.
- Output: A_roots, A_docs, A_depth and provisional attractor class.

Synthetic tests may set CPMOD360RequireThirtyRoots -> False. This option is for unit fixtures only, never for production corpus acceptance.
