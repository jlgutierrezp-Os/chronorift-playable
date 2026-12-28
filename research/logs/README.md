# Operational logs

Append-only records. Required fields: log_id, timestamp_utc, module_version, actor_role, input_artifact, input_hash, operation, changed_paths, validation_command, validation_result, checkpoint_id, rollback_ref. No sobrescritura de entradas históricas. No declarar ejecución sin evidencia verificable.


## Schema v1.0.0

New interoperable events must validate against `LOG_SCHEMA_v1.json`. Legacy CP-MOD360 log files remain immutable and are not rewritten. Consumers should branch on `schema_id` and `schema_version`, ignore unknown optional extension fields, and use migration adapters for future major versions.
