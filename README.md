# ChronoRift Playable

Public static GitHub Pages runtime for ChronoRift playable builds.

## Security boundary

This repository is a disposable public layer for iPhone testing and safe game iteration.

- Static HTML/CSS/JS only.
- No secrets.
- No dependencies.
- No package manager.
- No GitHub Actions in the initial runtime path.
- No cross-repo access.
- No modification of ancestor/private repositories.

## Play test

After GitHub Pages is enabled from `main` / root, open:

```text
https://jlgutierrezp-os.github.io/chronorift-playable/
```

Current status terms:

```yaml
code_complete: true
public_repo: true
runnable_by_user: pending_human_test
playable_confirmed: false
```

## Controls

- Joystick: move.
- Touch map: aim/select.
- Rift A/B: place linked rifts.
- Time: create a future echo.
- Lens: show temporal trace.
- Field: attract block.
- Clear: remove one echo.
- ⚠: SelfDebug report list.

## CP-MOD360 Research interface

Open the Research control in the playable UI for the isolated document/data module.

- SVG node/document graph, filterable and sortable document table, pivot-style grouped summaries, attractor metrics.
- Load numeric lists and manifests from local JSON/CSV/TXT or public GitHub raw/blob URLs.
- Explore, References, and Settings sections; constrained boolean-search query builder.
- Contract, manifest, schema, logs, reviews, user comments, versions, and tool registries live under research/.

The manifest intentionally starts empty: no root nodes or documents are fabricated. Import the authorized 30-root universe and allowed domains before Tier-3 web search. The 11-document minimum and 13-document target apply to the initial project corpus, not per root. The browser query builder opens Google/Bing; it does not scrape or certify results.

Public site: https://jlgutierrezp-os.github.io/chronorift-playable/


## CP-MOD360 Research resources

- [Searchable prime-number theory reference catalogue (30 records)](research/references/prime_number_theory_references.csv)
- [Reference catalogue contract](research/references/README.md)
- [Numeric lists directory](research/lists/README.md)
- [Interoperable event-log schema v1](research/logs/LOG_SCHEMA_v1.json)
- [Research log history](research/logs/)

The Research panel reads the CSV catalogue as linked reference nodes, supports title/topic search and reference-derived Boolean web queries, and permits explicit local file/folder selection or public GitHub URL import. Dotted graph edges are keyword-match candidates, not verified documentary evidence. Solid edges remain restricted to reviewed `DOCUMENT_LINK` records.
