# CHRONO_LOCAL_FIRST_DATA_AND_RECOVERY_CONTRACT_V1

- Status: meso-level architecture contract candidate
- Version: 1.0.0-draft
- Checkpoint: CHRONO_LOCAL_FIRST_CP01
- Storage technology: not selected

## 1. Purpose

Define the platform-neutral local-first data boundary for project authoring, world/experience composition, resource management, player identity, progression, and session recovery.

Local-first is a product property: core supported workflows remain useful without a network connection. It is not a synonym for a particular database or for automatic synchronization.

## 2. Data domains and ownership

| Domain | Owner | Examples | Default persistence |
|---|---|---|---|
| Project source | Project Foundation | project manifest, world references, experience profiles | Durable local project store |
| Resource source | Resource Registry | resource manifests, versions, dependencies, rights | Durable local project/resource store |
| Derived artifacts | Build/validation system | previews, caches, compiled assets, reports | Regenerable cache/evidence |
| Player global profile | Identity subsystem | display identity, global achievements, preferences | Local profile store |
| Experience progression | Experience subsystem | local unlocks, skill, equipment, discoveries | Per-experience save |
| Session state | Session Manager | position, transient objects, active objective | Snapshot/checkpoint |
| Event history | Event/History subsystem | selected significant domain events | Bounded local history |
| Credentials/secrets | External OS credential store only if later required | service tokens | Never in project files or Git |

Project source and player saves are separate data classes. An experience package cannot silently rewrite player identity. A player reset cannot delete the project source.

## 3. Storage port (platform-neutral interface)

A storage adapter MUST provide the following logical operations:

- `read(key, expected_schema_version)`
- `write(key, value, schema_version)`
- `atomic_replace(key, value, schema_version)`
- `list(prefix)`
- `delete(key, expected_version)`
- `snapshot(scope, checkpoint_id)`
- `restore(checkpoint_id)`
- `export(scope, format_version)`
- `import(package, validation_policy)`
- `verify_integrity(scope)`
- `migrate(key, from_version, to_version)`

These are port-level operations, not a requirement to implement a distributed database. The adapter must report typed failures for quota exceeded, permission denied, unavailable storage, corrupt data, unsupported version, migration failure, and integrity mismatch.

## 4. Platform adapters

### 4.1 Browser runtime

Candidate mechanisms:
- IndexedDB for structured records and transactions;
- OPFS where file-like access is useful and supported;
- Cache API for regenerable static assets only;
- user-mediated export/download for durable portable backup.

Constraints:
- browser storage is origin-scoped;
- quotas vary by browser/device;
- best-effort storage may be evicted;
- persistence requests are not a substitute for user backup;
- private browsing, user settings, device pressure, and browser policies can affect persistence;
- no assumption that a browser tab has general filesystem access.

Therefore, browser local storage alone is not sufficient as the only long-term recovery mechanism for valuable projects. Provide visible export/backup and integrity verification. Measure target Safari/iOS behavior.

### 4.2 Native desktop/mobile

Candidate mechanisms:
- project directory and versioned files;
- SQLite for transactional/indexed state when justified;
- OS document picker/export for user-owned backups;
- platform-protected credential storage only if a later approved feature requires credentials.

No native storage implementation is selected here.

## 5. Save partitioning

Recommended save structure:

```text
ChronoProject/
  project.manifest.json
  worlds/
  experiences/
  resources/
  contracts/
  validation/
  checkpoints/
  exports/

PlayerData/
  identity/
  global-achievements/
  experience-saves/
    <experience-id>/
  session-snapshots/
```

A browser adapter may map this logical structure to IndexedDB/OPFS records instead of literal directories. A native adapter may use actual files and directories.

## 6. Atomicity and durability

- A save operation must not leave a partially written canonical file/record.
- Use write-to-temporary + atomic replace where supported, or a transaction with equivalent guarantees.
- Keep at least one last-known-good snapshot for mutable critical state.
- Record schema version, data version, and integrity digest for exported packages.
- Do not delete the prior version until the replacement has passed verification.
- Recovery must be idempotent and report whether it restored, migrated, or rejected data.

## 7. Migration contract

A migration is a pure, versioned transformation where feasible:

`Migrate(data_vN) -> data_vN+1 + migration_report`

Requirements:
- preserve the original source until the migrated copy validates;
- provide deterministic input/output fixtures;
- reject unknown future schema versions without destructive fallback;
- log every migration step;
- support rollback to the prior snapshot;
- never infer missing player-owned data from unrelated sources.

## 8. Conflict handling

There is no synchronization requirement in the initial local-first release.

If multi-device or collaboration is added later:
- conflict policy is defined per data domain;
- project graph/resource manifest conflicts require explicit merge or branch resolution;
- additive achievements may use monotonic merge only when semantics are proven;
- session snapshots are not merged blindly;
- last-write-wins is prohibited as a universal policy;
- sync is an optional adapter and must not become a hidden runtime dependency.

CRDTs are a possible future technique, not a default architectural requirement.

## 9. Export/import package

A portable export should include:
- project manifest;
- referenced experience/world/resource manifests;
- required assets and dependency closure;
- schema versions;
- content hashes;
- license/rights declarations;
- source provenance;
- validation report;
- optional player save only when explicitly selected by the user.

Import flow:
1. read package as untrusted data;
2. verify archive limits and path safety;
3. verify hashes;
4. validate schemas and version compatibility;
5. resolve dependencies from local trusted registry;
6. display rights and compatibility findings;
7. stage to a temporary location;
8. require explicit user confirmation before promotion into the local project registry.

No imported package may execute scripts, commands, plug-ins, or network requests.

## 10. Recovery objectives

Define and measure per platform:
- maximum acceptable data-loss window (RPO);
- maximum acceptable recovery time (RTO);
- snapshot frequency;
- export frequency guidance;
- storage quota headroom;
- recovery behavior after abrupt termination;
- behavior after browser data eviction or app reinstall.

Exact numeric targets remain open until device and workload benchmarks exist.

## 11. Required validation

- offline create/edit/play/save;
- reload/reopen with no network;
- abrupt termination during write;
- quota exceeded;
- storage unavailable;
- corrupted snapshot;
- invalid checksum;
- unsupported future schema;
- migration success and failure;
- export/import round trip;
- backup restore;
- duplicate event/recovery idempotency;
- iOS Safari eviction/persistence tests;
- local project remains usable when optional remote services are unavailable.

## 12. Research references

- Android offline-first architecture: https://developer.android.com/topic/architecture/data-layer/offline-first
- MDN IndexedDB: https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API
- MDN storage quotas and eviction: https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria
- WebKit storage policy: https://webkit.org/blog/14403/updates-to-storage-policy/
- SQLite WAL trade-offs: https://sqlite.org/wal.html

