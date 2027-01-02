import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  buildIntegrationPendingEvidence,
  K2A_CONSUMER_ADAPTER_VERSION,
} from "../interop/k2a-consumer-adapter.mjs";

const fixture = JSON.parse(
  readFileSync(new URL("../interop/k2a-consumer-binding.v0.1.json", import.meta.url), "utf8"),
);

test("maps pinned Atlas K2A contract and CP044 evidence to consumer-owned pending evidence", () => {
  const result = buildIntegrationPendingEvidence(fixture.input);
  assert.deepEqual(result, fixture.expected_output);
  assert.equal(result.compatibility_matrix.compatible, true);
  assert.deepEqual(result.compatibility_matrix.supported_transition, fixture.expected_state_transition);
});

test("rejects a provider contract identity or version mismatch", () => {
  const input = structuredClone(fixture.input);
  input.providerContract.version = "9.9.9";
  assert.throws(() => buildIntegrationPendingEvidence(input), /unsupported or misidentified provider contract/);
});

test("rejects consumer workflow evidence not bound to the exact engine commit", () => {
  const input = structuredClone(fixture.input);
  input.primeEngineEvidence.workflow.exact_head = "0".repeat(40);
  assert.throws(() => buildIntegrationPendingEvidence(input), /successful and bound to the exact engine commit/);
});

test("rejects a non-successful workflow even when the source refs are valid", () => {
  const input = structuredClone(fixture.input);
  input.primeEngineEvidence.workflow.result = "FAILURE";
  assert.throws(() => buildIntegrationPendingEvidence(input), /successful and bound to the exact engine commit/);
});

test("adapter is deterministic and does not create an idempotency key, digest or receipt", () => {
  const first = buildIntegrationPendingEvidence(fixture.input);
  const second = buildIntegrationPendingEvidence(fixture.input);
  assert.deepEqual(first, second);
  assert.equal(K2A_CONSUMER_ADAPTER_VERSION, "chronorift-k2a-consumer-adapter-v0.1.0");
  assert.equal("request_digest" in first, false);
  assert.equal("receipt" in first, false);
  assert.equal("ledger" in first, false);
});
