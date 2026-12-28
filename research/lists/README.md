# Numeric lists

Place versioned numeric datasets here as UTF-8 `.csv`, `.json`, or `.txt` files. Keep one dataset per file and include a stable dataset ID, provenance, generation method, integer domain, inclusive bounds, ordering, duplicate policy, and checksum in a sidecar JSON manifest.

Recommended CSV layouts:

- `value` for a simple numeric list;
- `dataset_id,ordinal,value,origin,turn,prime_status,factorization` for derived MOD360 rows.

Do not commit generated lists of tens of millions of rows to Git. Store reproducible generators, compact summaries, and checksums in this repository; publish large immutable data shards as GitHub Releases or another versioned artifact store, then load them by URL. The browser should stream/chunk parse where possible and never render every row into the DOM.
