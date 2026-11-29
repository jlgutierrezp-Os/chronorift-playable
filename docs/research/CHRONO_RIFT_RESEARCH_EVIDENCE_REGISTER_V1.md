# CHRONO_RIFT_RESEARCH_EVIDENCE_REGISTER_V1

- Status: curated initial register; living document
- Research snapshot: 2026-11-29
- Scope: architecture, requirements, quality, local-first, game runtime, interoperability, security, provenance, motivation

## 1. Evidence policy

Prioritize:
1. international standards bodies and specifications;
2. official engine/platform documentation;
3. primary peer-reviewed research;
4. maintained reference implementations and test suites;
5. recognized security/industry guidance;
6. secondary analysis only for discovery and triangulation.

For every technology decision, record the exact version, supported targets, license, maintenance state, platform caveats, performance evidence, and migration cost.

Do not claim an ISO certification, security certification, peer-review status, or doctoral credential from using these references.

## 2. Architecture and requirements

| Source | Why it matters | Use |
|---|---|---|
| ISO/IEC/IEEE 42010:2022 — https://www.iso.org/standard/74393.html | Architecture description, stakeholders, viewpoints, model kinds | Macro architecture and architecture review |
| ISO/IEC/IEEE 12207:2026 — https://www.iso.org/standard/90219.html | Current software life-cycle process framework | Development, operation, maintenance, retirement |
| ISO/IEC/IEEE 29148:2018 — https://www.iso.org/standard/72089.html | Requirements engineering and information items; reviewed in 2024 | Requirement quality and traceability |
| ISO/IEC 25010:2023 — https://www.iso.org/standard/78176.html | Nine product quality characteristics | Quality attributes and evaluation |
| arc42 ADR guidance — https://docs.arc42.org/section-9/ | Decision rationale and consequences | Decision log |
| JSON Schema 2020-12 — https://json-schema.org/draft/2020-12 | Machine-readable data contracts | Project, experience, resource schemas |

Note: ISO/IEC/IEEE 29148:2018 was current at the research snapshot, while a new DIS draft was under development. Recheck status before formal compliance claims.

## 3. Local-first and persistence

| Source | Why it matters | Use |
|---|---|---|
| Android offline-first architecture — https://developer.android.com/topic/architecture/data-layer/offline-first | Local data source, sync strategies, conflict resolution | Principles only; platform-neutral adaptation |
| SQLite WAL — https://sqlite.org/wal.html | Atomicity/concurrency trade-offs for local persistence | Evaluate if SQLite becomes a candidate |
| Ink & Switch, Local-first software — https://www.inkandswitch.com/local-first/ | User ownership, offline availability, collaboration trade-offs | Product principles; not a formal standard |

Local-first means core authoring/play/recovery is available locally. It does not automatically require peer-to-peer sync, CRDTs, cloud sync, or a local database server. Storage technology remains an implementation decision.

## 4. Runtime, composition, and 3D interoperability

| Source | Why it matters | Use |
|---|---|---|
| Godot architecture — https://docs.godotengine.org/en/stable/engine_details/architecture/godot_architecture_diagram.html | Separation of scene, server, driver/platform layers | Engine architecture comparator |
| Bevy ECS — https://bevy.org/learn/quick-start/getting-started/ecs/ | Entity/component/system separation and system scheduling | ECS reference, not engine commitment |
| Khronos glTF 2.0 — https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html | Runtime-neutral 3D asset delivery | Candidate asset interchange |
| ISO/IEC 12113:2022 — https://www.iso.org/standard/83990.html | International standard for glTF 2.0 | Standards reference for runtime asset format |
| Khronos glTF registry — https://registry.khronos.org/glTF/ | Extensions and conformance resources | Asset pipeline validation |

glTF is a runtime asset delivery format, not a complete authoring format, game engine, physics contract, or experience package. Chrono-specific semantics must live in separate manifests and adapters.

## 5. Security, software supply chain, and resource governance

| Source | Why it matters | Use |
|---|---|---|
| NIST SP 800-218 SSDF 1.1 — https://csrc.nist.gov/pubs/sp/800/218/final | Secure development practices integrated into SDLC | Security gates |
| SLSA current specifications — https://slsa.dev/spec/v1.2/ | Build provenance and artifact integrity | Future build provenance |
| CycloneDX ECMA-424 — https://ecma-tc54.github.io/ECMA-424/ | SBOM and supply-chain transparency | Package inventory |
| SPDX ISO/IEC 5962:2021 — https://www.iso.org/standard/81870.html | Software component and license metadata | License/provenance inventory |
| OWASP File Upload Cheat Sheet — https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html | Safe intake of untrusted files | Future quarantine pipeline |
| GitHub Agentic Workflows — https://docs.github.com/en/copilot/concepts/agent-capabilities/agent-powered-workflows-and-operations/about-github-agentic-workflows | Agentic repository automation with explicit guardrails and human review | Optional future reference only |

SLSA, SPDX, and CycloneDX are references for software/package provenance and inventory. They do not replace the Chrono resource manifest or license review.

## 6. Player motivation and experience design

| Source | Claim/use | Evidence caveat |
|---|---|---|
| Ryan, Rigby & Przybylski (2006), “The Motivational Pull of Video Games: A Self-Determination Theory Approach”, DOI 10.1007/s11031-006-9051-8 — https://selfdeterminationtheory.org/SDT/documents/2006_RyanRigbyPrzybylski_MandE.pdf | Autonomy, competence, and relatedness are associated with enjoyment and future play intentions in the studied samples | Foundational paper; not a universal player taxonomy |
| McKechnie-Martin et al. (first online 2024; journal issue 2026), “A Meta-Ethnography of Player Motivation in Digital Games: The 28 Dimensions of Play”, DOI 10.1177/15554120241242332 — https://journals.sagepub.com/doi/10.1177/15554120241242332 | Synthesizes 28 dimensions from 36 included studies; supports multidimensional motivation rather than one player archetype | Meta-ethnography; not a universal diagnostic taxonomy or proof that every dimension predicts retention |
| Guzsvinecz (2025), “Pathways to Mastery: A Taxonomy of Player Progression Systems in Commercial Video Games”, DOI 10.5772/intechopen.1011500 — https://www.intechopen.com/chapters/1221745 | Proposes skill, XP, item, narrative, social, and hybrid progression categories | Book chapter taxonomy proposal; use as a design lens, not as an exclusive or settled scientific classification |
| Starosta et al. (2024), “The tangled ways to classify games”, PLOS ONE, DOI 10.1371/journal.pone.0299819 — https://pubmed.ncbi.nlm.nih.gov/38913664/ | Systematic review of 96 papers and 49,909 participants; identifies instability and overlap in genre classification | Supports multidimensional/mechanics-based classification; scope is psychological research |
| Alharthi et al. (2018), “Playing to Wait: A Taxonomy of Idle Games”, CHI 2018, DOI 10.1145/3173574.3174195 — https://research.monash.edu/en/publications/playing-to-wait-a-taxonomy-of-idle-games/ | Grounded-theory analysis of 66 idle games; explores shifts from active play to planning/waiting | Peer-reviewed CHI paper; findings are specific to idle-game design |

Design implication: player motivation is heterogeneous. Chrono should support optional paths and multiple forms of mastery, not assume one reward loop or one player archetype.

## 7. Platform input and haptics

| Source | Why it matters | Use |
|---|---|---|
| Apple Core Haptics — https://developer.apple.com/documentation/corehaptics | Native iOS haptic patterns and audio integration | Native adapter research |
| W3C Gamepad specification — https://www.w3.org/TR/gamepad/ | Standard gamepad interface | Input adapter |
| Web vibration API — https://developer.mozilla.org/en-US/docs/Web/API/Vibration_API | Browser vibration constraints | Optional fallback; not core feedback |
| Web platform support matrix for gamepad haptics — https://web-platform-dx.github.io/web-features-explorer/features/gamepad-haptics/ | Browser-specific support caveats, including iOS Safari | Target-device verification |

Haptics are optional feedback. Every critical signal must also be perceivable through visual and/or audio channels. Browser support must be tested on target devices; native APIs are not assumed available in web runtime.


### Browser storage and target-platform constraints

| Source | Why it matters | Use |
|---|---|---|
| MDN IndexedDB — https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API | Transactional structured browser storage and offline access | Web adapter candidate |
| MDN storage quotas/eviction — https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria | Browser quotas, best-effort/persistent modes, eviction | Recovery and backup requirements |
| WebKit storage policy — https://webkit.org/blog/14403/updates-to-storage-policy/ | Safari/WebKit storage quotas and origin-wide eviction behavior | iPhone/iPad target testing |
| Godot Web export docs — https://docs.godotengine.org/en/stable/tutorials/export/exporting_for_web.html | WebAssembly/WebGL 2 requirements, C# export caveat, single-thread and mobile caveats | Engine comparison only; no selection |

The current Godot web-export documentation notes mobile-specific performance caveats and that native exports can perform better than web exports. This reinforces the need for a comparative real-device test before choosing an engine. Browser persistence must not be treated as equivalent to user-controlled backup.


## 8. Physics, input, accessibility, and camera

| Source | Why it matters | Use |
|---|---|---|
| Godot fixed physics tick/interpolation — https://docs.godotengine.org/en/stable/tutorials/physics/interpolation/physics_interpolation_introduction.html | Separation of fixed physics ticks and rendered frames; interpolation | Simulation-time contract |
| Box2D simulation docs — https://box2d.org/documentation/md_simulation.html | Fixed time-step guidance and sub-stepping | Physics-engine comparison |
| W3C Pointer Events Level 3 — https://www.w3.org/TR/pointerevents3/ | Hardware-agnostic pointer model for mouse, pen, and touch | Input adapter |
| WCAG 2.2 — https://www.w3.org/TR/wcag/ | Pointer cancellation, dragging alternatives, target-size and motion-actuation criteria | Accessibility acceptance |
| Apple HIG Game Controls — https://developer.apple.com/design/human-interface-guidelines/game-controls | Mobile control placement, virtual sticks, direct camera touch, control simplification | iOS interaction review |

W3C Pointer Events Level 3 is a Recommendation; Level 4 surfaced in research as a Working Draft and is not treated as normative. The game input layer must still provide keyboard/assistive alternatives because pointer events do not cover all accessibility input paths.

## 9. Additional engine and physics research

| Source | Why it matters | Use |
|---|---|---|
| Rapier documentation — https://rapier.rs/docs/ | Rust/WebAssembly physics engine and API capabilities | Candidate physics adapter |
| Bevy ECS — https://bevy.org/learn/quick-start/getting-started/ecs/ | Data-oriented entities/components/systems | Architectural pattern comparator |
| Godot physics interpolation and CPU optimization docs | Engine-specific tick and performance trade-offs | Engine comparison only |

No engine or physics library is selected by this register.

## 10. Research gaps and next investigations

Before selecting the runtime or storage stack, research and compare:
- current Godot, Babylon.js/Three.js, Bevy, and other viable runtime candidates against identical workloads;
- iOS Safari and native iOS input/render/storage behavior;
- browser storage persistence, quota, eviction, export, and migration;
- fixed timestep, interpolation, determinism, physics adapters, and numerical stability;
- event schema evolution and replay/recovery;
- accessibility and touch ergonomics;
- geometry/topology representation and cross-runtime conformance;
- local resource packaging, sandboxing, and supply-chain provenance;
- game motivation and progression evidence beyond foundational SDT studies.

Each investigation must end in an evidence-backed decision record or a documented no-decision.



## 8. Agent instructions, delegation, and tool governance

| Source | Why it matters | Use |
|---|---|---|
| GitHub Copilot customization cheat sheet — https://docs.github.com/en/copilot/reference/customization-cheat-sheet | Official mapping of repository instructions, path-specific instructions, prompt files, custom agents, skills, hooks, and MCP | Choose the smallest portable agent configuration |
| GitHub custom agents for Copilot cloud agent — https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/customize-cloud-agent/create-custom-agents | Official profile format and capability/plan caveats | Specialist profiles in `.github/agents/`; availability must be verified |
| GitHub custom agent configuration — https://docs.github.com/en/copilot/reference/custom-agents-configuration | Defines tool aliases and explains that omitting `tools` enables all available tools | Scope specialist agents explicitly; do not default to wildcard access |
| GitHub custom instruction support matrix — https://docs.github.com/en/copilot/reference/custom-instructions-support | Feature support differs across clients and surfaces | Do not assume every agent consumes every instruction file |
| Vercel Agent Resources — https://vercel.com/docs/agent-resources | Machine-readable docs, MCP, and reusable skills | Optional research/integration guidance; not a runtime dependency |
| Vercel Agent Skills — https://vercel.com/docs/agent-resources/skills | Reusable task-specific skills for coding agents | Prefer progressive disclosure; install only when a real task needs the skill |
| Cloudflare Workers local development — https://developers.cloudflare.com/workers/local-development/ | Wrangler/Miniflare local simulation and remote binding distinction | If ever used, treat local simulator as a development tool, not a hardened sandbox for untrusted code |
| Cloudflare Workers limits and spending limits — https://developers.cloudflare.com/workers/platform/limits/ | Current quotas and account-level spending limit controls | Verify live plan and configure spending guardrails before any provisioning |

Chrono specialist profiles declare explicit tool allowlists (manager: read/search/web/edit/agent/todo; architecture/local-first/QA: read/search/web/edit; security-cost: read/search/web). Shell execution and broad MCP wildcards are excluded by default. GitHub agent profiles and prompt files are configuration artifacts, not proof that Copilot cloud agent, subagents, or paid plan features are enabled. The official documentation describes support by client and plan; availability must be checked in the user's actual account before assigning work to those agents.

Cloudflare's own documentation warns that Miniflare is not a hardened sandbox for untrusted code. It must not be used to execute community-supplied or quarantined resources directly on a developer machine.

## 9. Local-first principles and evidence

| Source | Why it matters | Use |
|---|---|---|
| Kleppmann, Wiggins, van Hardenberg & McGranaghan (2019), “Local-First Software: You Own Your Data, in spite of the Cloud”, ACM Onward! '19, DOI 10.1145/3359591.3359737 — https://martin.kleppmann.com/papers/local-first.pdf | Academic framing of offline availability, user ownership, privacy, preservation, and collaboration trade-offs | Product and data architecture principles; not a mandate to adopt CRDTs |

Local-first does not imply that every feature must be peer-to-peer or use CRDTs. It requires that core user value and data ownership survive without the service provider.

## 10. Research and pricing freshness policy

- Product limits and prices are time-sensitive; verify the official current plan, usage model, overage behavior, and account-specific state immediately before adoption.
- A published free quota is not proof that the user's account is on that plan or that a feature is enabled.
- Never treat "free tier" as a zero-risk budget: add usage limits, spend alerts, and a removal plan where supported.
- The 2026-11-29 Cloudflare limits page lists Workers Free quotas and describes account spending limits; these are reference values only and must be rechecked against the live account before use.


## 11. Repository-based project funding

| Source | Why it matters | Use |
|---|---|---|
| GitHub Sponsors — https://docs.github.com/en/sponsors/getting-started-with-github-sponsors/about-github-sponsors | Eligibility by supported region and qualifying open-source contributions; current fee model | First candidate for voluntary project support; verify current terms |
| GitHub Sponsors personal account setup — https://docs.github.com/en/sponsors/receiving-sponsorships-through-github-sponsors/setting-up-github-sponsors-for-your-personal-account | Requires sponsored profile, bank/tax details, 2FA, and platform approval | Human-only onboarding; agents must not collect or handle these details |
| Repository sponsor button / FUNDING.yml — https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/displaying-a-sponsor-button-in-your-repository | Official way to display funding links from the default branch | Add only after rights, eligibility, sponsor identity, and owner approval |

GitHub documents no platform fee for sponsorships from personal accounts and a fee of up to 6% for organization sponsorships. This is not a guarantee of eligibility or tax treatment. No funding profile or `.github/FUNDING.yml` is active in the current work package.
