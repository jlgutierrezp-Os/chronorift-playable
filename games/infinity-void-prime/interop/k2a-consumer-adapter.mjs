export const K2A_CONSUMER_ADAPTER_VERSION = "chronorift-k2a-consumer-adapter-v0.1.0";

const CONSUMER_REPOSITORY = "jlgutierrezp-Os/chronorift-playable";
const PROVIDER_REPOSITORY = "jlgutierrezp-Os/aid-os-luu-atlas-kernel";
const PROVIDER_CONTRACT_ID = "K2A-FSM-001";
const PROVIDER_CONTRACT_VERSION = "0.1.0";
const ADAPTER_CONTRACT_ID = "CHRONORIFT-K2A-ADAPTER-001";
const ADAPTER_CONTRACT_VERSION = "0.1.0";
const ADAPTER_PATH = "games/infinity-void-prime/interop/k2a-consumer-adapter.mjs";

function requireObject(value, name) {
  if (value === null || typeof value !== "object" || Array.isArray(value)) {
    throw new TypeError(name + " must be an object");
  }
}

function requireText(value, name) {
  if (typeof value !== "string" || value.trim() === "") {
    throw new TypeError(name + " must be a non-empty string");
  }
}

function requireSha(value, name) {
  if (typeof value !== "string" || !/^[a-f0-9]{40}$/i.test(value)) {
    throw new TypeError(name + " must be a 40-character Git SHA");
  }
}

/**
 * Produce ChronoRift-owned evidence for the provider's
 * EVIDENCE_BOUND -> INTEGRATION_PENDING transition.
 *
 * This is a pure, read-only contract adapter. It does not create a digest,
 * idempotency key, receipt, ledger entry, game event, or runtime side effect.
 */
export function buildIntegrationPendingEvidence(input) {
  requireObject(input, "input");
  const { providerContract, primeEngineEvidence } = input;
  requireObject(providerContract, "providerContract");
  requireObject(primeEngineEvidence, "primeEngineEvidence");

  if (providerContract.id !== PROVIDER_CONTRACT_ID
      || providerContract.version !== PROVIDER_CONTRACT_VERSION
      || providerContract.repository_full_name !== PROVIDER_REPOSITORY
      || providerContract.path !== "spec/knowledge_application_state_machine_v0_1.yaml") {
    throw new TypeError("unsupported or misidentified provider contract");
  }
  requireSha(providerContract.commit_sha, "providerContract.commit_sha");
  requireSha(providerContract.blob_sha, "providerContract.blob_sha");

  if (primeEngineEvidence.repository_full_name !== CONSUMER_REPOSITORY
      || primeEngineEvidence.branch !== "cp044-prime-engine-segmented-mod360-v0-1"
      || primeEngineEvidence.implementation_path !== "games/infinity-void-prime/prime-engine.mjs"
      || primeEngineEvidence.test_path !== "games/infinity-void-prime/tests/prime-engine.test.mjs") {
    throw new TypeError("prime-engine evidence does not match the ChronoRift CP044 artifact");
  }
  requireSha(primeEngineEvidence.commit_sha, "primeEngineEvidence.commit_sha");
  requireSha(primeEngineEvidence.implementation_blob_sha, "primeEngineEvidence.implementation_blob_sha");
  requireSha(primeEngineEvidence.test_blob_sha, "primeEngineEvidence.test_blob_sha");
  requireText(primeEngineEvidence.local_test_result, "primeEngineEvidence.local_test_result");

  const workflow = primeEngineEvidence.workflow;
  requireObject(workflow, "primeEngineEvidence.workflow");
  if (!Number.isSafeInteger(workflow.run_id) || workflow.run_id <= 0
      || workflow.result !== "SUCCESS"
      || workflow.exact_head !== primeEngineEvidence.commit_sha) {
    throw new TypeError("workflow evidence must be successful and bound to the exact engine commit");
  }

  const providerRef = Object.freeze({
    id: providerContract.id,
    version: providerContract.version,
    repository_full_name: providerContract.repository_full_name,
    commit_sha: providerContract.commit_sha,
    path: providerContract.path,
    blob_sha: providerContract.blob_sha,
  });
  const adapterRef = Object.freeze({
    id: ADAPTER_CONTRACT_ID,
    version: ADAPTER_CONTRACT_VERSION,
    repository_full_name: CONSUMER_REPOSITORY,
    path: ADAPTER_PATH,
    adapter_version: K2A_CONSUMER_ADAPTER_VERSION,
  });

  return Object.freeze({
    consumer_owner: Object.freeze({
      repository_full_name: CONSUMER_REPOSITORY,
      authority: "consumer_repository",
    }),
    adapter_contract: adapterRef,
    compatibility_matrix: Object.freeze({
      compatible: true,
      provider_contract: providerRef,
      consumer_adapter: adapterRef,
      supported_transition: Object.freeze({
        from: "EVIDENCE_BOUND",
        to: "INTEGRATION_PENDING",
      }),
      state_mapping: Object.freeze({
        EVIDENCE_BOUND: "prime_engine_isolated_tested",
        INTEGRATION_PENDING: "consumer_adapter_contract_ready",
        INTEGRATED: "requires_separate_cross_repository_conformance_report",
      }),
      non_claims: Object.freeze([
        "gameplay_ui_integrated",
        "deployed",
        "playable_confirmed",
        "durable_checkpoint_resume",
        "100m_scale_validated",
      ]),
    }),
    integration_plan: Object.freeze({
      scope: "contract-level consumer evidence handoff only",
      evidence_sources: Object.freeze({
        prime_engine_commit: primeEngineEvidence.commit_sha,
        prime_engine_blob_sha: primeEngineEvidence.implementation_blob_sha,
        test_blob_sha: primeEngineEvidence.test_blob_sha,
        workflow_run_id: workflow.run_id,
        workflow_exact_head: workflow.exact_head,
      }),
      acceptance: Object.freeze([
        "provider contract identity and revision are pinned",
        "consumer implementation and test blobs are pinned",
        "workflow result is successful on the exact consumer commit",
        "consumer adapter output is accepted by the provider FSM",
      ]),
      exclusions: Object.freeze([
        "no gameplay or UI wiring",
        "no external effect dispatch",
        "no new idempotency key, digest profile or receipt ledger",
        "no deployment or runtime activation",
      ]),
    }),
  });
}
