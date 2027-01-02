# CHRONO_PLAYER_IDENTITY_PROGRESSION_CONTRACT_V1

- Status: micro-level player/experience contract candidate
- Version: 1.0.0-draft
- Checkpoint: CHRONO_IDENTITY_PROGRESSION_CP01

## 1. Purpose

Preserve the CP01-R2 player motivation, identity, progression, and continuity model while preventing one experience's economy or mechanics from controlling every other experience.

## 2. Player-facing concepts

Keep separate:
- **Player identity**: chosen in-universe identity and presentation.
- **Character**: narrative persona, traits, relationships, story flags.
- **Unit**: vehicle, avatar body, robot, or controlled entity.
- **Equipment**: resources/modules that modify unit capabilities.
- **Play style**: emergent preference pattern; not a mandatory class.
- **Progression**: earned state with a declared scope.

A display name or recovery code is not a real-world identity, authentication factor, or authorization credential.

## 3. Scope model

Recommended hybrid model:

| Data | Default scope | Transfer rule |
|---|---|---|
| Display identity and cosmetic profile | Universe/global | User-controlled and privacy-safe |
| Global achievements/legacy records | Universe/global | Only achievements whose predicates are portable |
| Player preferences/accessibility | Local/global profile | Explicitly user controlled |
| Narrative flags | Project or experience | Transfer only through a story bridge |
| Skill/mastery | Experience-local | No automatic power transfer |
| Equipment unlocks | Experience-local by default | Shared blueprint only after compatibility validation |
| Consumable inventory/currency | Experience-local | No automatic transfer |
| Session position/objectives | Experience-local | Never merge blindly |
| Creator-built resources | Project/resource registry | Transfer by resource contract, not player progression |

This is a recommended boundary, not a final economy decision. Global achievements must not automatically grant gameplay power in unrelated modes.

## 4. Motivation dimensions

Support multiple motivations without forcing a fixed player archetype:
- autonomy and choice;
- competence and mastery;
- relatedness and belonging;
- exploration and discovery;
- creativity and construction;
- competition and cooperation;
- immersion and narrative;
- collection and observation.

The player may change interests without penalty. Profile labels such as Explorer, Engineer, Tactician, Protector, or Speedrunner are descriptive/emergent, not permanent classes.

## 5. Progression horizons

1. Immediate: energy, local resources, discoveries, temporary equipment.
2. Session: route, mission, puzzle, boss, or challenge completion.
3. Unit/character: equipment, skills, configuration, identity expression.
4. World/project: regions, modes, story arcs, workshops.
5. Mastery/legacy: records, collections, titles, creations, verified expertise.

Not every experience implements every horizon.

## 6. Objective and achievement contracts

Objectives and achievements are declarative predicates over registered domain events and state queries. They do not execute arbitrary scripts.

An achievement definition must specify:
- stable ID and version;
- scope (experience/project/universe);
- event or state predicate reference;
- count/window/reset semantics;
- visibility (hidden/visible);
- repeatability;
- reward type and scope;
- evidence and anti-duplication rule.

A mission definition must specify:
- prerequisite graph;
- objective nodes;
- optional/required edges;
- completion and failure conditions;
- pause/resume behavior;
- expiry policy;
- reward scope.

## 7. Reward constraints

- Rewards must be understandable and proportionate.
- No loss of earned progress for absence.
- No mandatory daily streaks or expiring core objectives.
- No reward loop that makes a short satisfying session appear unsuccessful.
- Monetization and premium currency are outside this contract.
- Cosmetic identity expression must not require payment to remain meaningful.

## 8. Event-driven integration

Combat, exploration, construction, puzzle, and movement systems emit domain events. Mission, achievement, progression, and player history subscribe to them. The producer does not call reward systems directly.

Duplicate event processing must not duplicate non-repeatable achievements or rewards.

## 9. Local save and recovery

Save data must record:
- player profile version;
- global identity and achievement scope;
- project and experience IDs/versions;
- experience-local progression;
- equipment/resource refs;
- schema version and integrity data.

Somero/recovery payloads are recovery data only. They must not grant repository access, service credentials, administrative privileges, or execution rights.

## 10. Required tests

- same player can switch experiences without cross-contaminating local progress;
- global achievement appears in valid experience views but does not grant unintended power;
- achievement events are idempotent;
- player style can change without class penalty;
- non-expiring objectives survive absence;
- save migration preserves identity and local progression;
- invalid resource/equipment transfer is rejected;
- reset of one experience does not erase unrelated experience data.
