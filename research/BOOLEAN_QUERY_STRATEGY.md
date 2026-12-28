# Catalogue-derived Boolean search — CP-MOD360

## Purpose

Provide a constrained alternative to open-ended web search. Queries are derived from the 30-record prime-number-theory catalogue at `research/references/prime_number_theory_references.csv`. The browser opens Google or Bing; it does not scrape, retrieve, or certify results.

## Current browser algorithm

Given user input (s):

1. Normalize to lowercase.
2. Split on whitespace, commas, or semicolons into tokens (T=(t_1,ldots,t_n)).
3. Require every token to occur in at least one serialized catalogue record. If any token is unsupported, reject the query.
4. Select matching records (M={r mid exists tin T: t subseteq r}). A record matches when it contains at least one token.
5. Extract and deduplicate hostnames (D) from the URLs of records in (M).
6. Generate the Boolean query:

```text
(site:d1 OR site:d2 OR ... OR site:dn)
(t1 AND t2 AND ... AND tn)
(prime OR primes OR primality OR sieve OR theorem)
-login -homepage -category -tag
```

7. Open the generated query in the selected search engine. The operator must inspect each result and record its URL, retrieval status, content identity/hash, evidence, and review status.

## Example

Input terms:

```text
segmented sieve
```

Logical form:

```text
(site:<catalogue-derived-hosts>)
(segmented AND sieve)
(prime OR primes OR primality OR sieve OR theorem)
-login -homepage -category -tag
```

The actual host list is generated at runtime from the matching CSV records; it must not be hard-coded from memory.

## Semantics and limits

- The token gate is an authorization/provenance constraint, not a relevance guarantee.
- Because record matching uses OR across tokens, the selected host set can be broader than the final AND expression.
- The query is exploratory. Search-engine results are unverified until the document is retrieved, its identity is checked, and its content is reviewed.
- A keyword overlap is not a documentary edge. Only a directly observed, verified hyperlink with evidence may become `DOCUMENT_LINK`.
- Do not treat result counts, snippets, titles, or graph proximity as mathematical evidence.
- The alternative search does not bypass the separate 30-root and authorized-domain gate for the restricted documentary search.

## Suggested research progression

1. Search a narrow term pair such as `segmented sieve`.
2. Inspect only results from the generated host set.
3. Reject homepages, category pages, search result pages, duplicates, inaccessible records, and non-substantive pages.
4. Retrieve the document and store canonical URL, title, resource type, date/version, content hash, and exact evidence.
5. Add a typed document node only after retrieval.
6. Add edges only for verified hyperlinks; label conceptual relationships separately.
7. Run the Wolfram graph audit after the manifest is updated.

## Idempotency

Canonicalize URLs, deduplicate by content hash (fallback: canonical URL, then stable ID), preserve reference IDs, and append log events rather than overwriting prior research history.
