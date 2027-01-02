# ColabEdu Open Pedagogy Specification (OPS) Registry

[![Specification Version](https://img.shields.io/badge/OPS%20Version-v0.9.28-blue.svg)](catalog.json)
[![Lifecycle Status](https://img.shields.io/badge/Status-ACTIVE-emerald.svg)](catalog.json)
[![License](https://img.shields.io/badge/License-Apache%202.0-orange.svg)](LICENSE)

> Canonical Meta-Schema definitions and type contracts for the **Open Pedagogy Specification (OPS v0.9.28)** in ColabEdu.

---

## 🏛️ Architecture & Overview

ColabEdu organizes educational specifications as declarative artifacts (Pedagogy-as-Code). This repository maintains the **formal structural schemas** (`schemas/**/*.yaml`), compiled JSON schemas (`dist/json-schemas/**/*.json`), and the central type catalog (`catalog.json`).

Concrete pedagogical instances, curriculum course catalogs, and question banks reside in the `ce-specs` repository.

### Classification Matrix

| Layer | `kind` Identifier | Schema | Description |
| :--- | :--- | :--- | :--- |
| **TAXONOMY** | `Taxonomy`, `StandardSpec` | `schemas/taxonomy/taxonomy.base.schema.yaml` | Educational standards & frameworks (LOMLOE, EBAU, OECD PISA 2025, IB, CDE, AP), declarative longitudinal `aggregationPolicy` (`CRITERION_HIERARCHICAL \| RECENCY_WEIGHTED_LONGITUDINAL \| DOMAIN_BAND_DISTRIBUTION`), L0-scoped `specificCompetencies` / `evaluationCriteria` (`competencyRef`, `operationalDescriptors`), 3-layer `homologationContract` policies (`U-CRIT-01..12`), and polymorphic `BLUEPRINT` lesson archetypes. |
| **C0 (LMS)** | `InteractiveLesson`, `ResourceLearning` | `schemas/lms/*.schema.yaml` | LMS interactive lessons (`presentationConfig`, `smartBookConfig`, `subblocks`, `anchorBlockRef`, `workbenchTabRole`, `audioCueRange`, `inlineSocraticChip`, `verbatimSha256`, `numberedLineCount`, `glosses`, `companionConfig`, `socraticDebates`), readings, and OER units. |
| **C1 (Type)** | `ExerciseType` | `schemas/assessment/exercise_type.schema.yaml` | Assessment micro-architecture contracts with `uiStatus` (`PLANNED \| TESTING \| ACTIVE`), `payloadExample`, declarative `supportedSubjects`/`excludedSubjects`/`subdomainAffinityTokens`, and `deprecatedAliases`/`replacedBy`. |
| **C2 (Rubric)** | `Rubric`, `BLOCK_RUBRIC` | `schemas/assessment/rubric.schema.yaml` | Analytical/holistic rubrics, mastery scale levels, and `casVerificationEnabled`. |
| **C2 (Recipe)** | `Recipe`, `C1Recipe` | `schemas/assessment/recipe.schema.yaml` | Pedagogical assembly recipes wiring rubrics, `scoringGuardrails`, `anchorCalibrationExamples`, and `calibrationPassport`. |
| **C2 (Item)** | `ExerciseSpec`, `GenericArchetypeCatalog` | `schemas/assessment/exercise_spec.schema.yaml`, `schemas/assessment/archetype_catalog.schema.yaml` | Student exercises (`evaluatedCompetencies`, `activeCriteriaIds`, sub-question `items[].targetCompetencies` & `rubricCriteriaRef`, `cognitiveCeiling`, 3-tier cross-family `consensusAudit`, and Tier 3.5 `calibrationPassport`, `symbolicTolerance`, `acceptableAlternatives`, `scoringNotes`, `evaluationOverrides`), IRT/TRI calibration, and benchmark archetype catalogs. |
| **META** | `CourseSpec`, `PathwayTemplate`, `NormativeMatrix`, `SubjectArchetype`, `OerRepositoryProfile`, `InstitutionalShelf` | `schemas/meta/*.schema.yaml` | Curricular courses (`1 course = 1 CourseSpec`; `CourseBundle` retired; `homologationContract` & `curriculumCadence`), pathways (`homologationContractRef` & `weekRange`), normative rollout matrices, subject archetypes, OER repository profiles, and declarative partner institutional shelves (`/org/<partner>`). |

---

## 🚀 Lifecycle State Machine

1. **`DRAFT`**: Experimental schema, open for additive changes and iterations.
2. **`ACTIVE`**: Canonical production contract (`v0.9.28`). Zero breaking changes allowed. Includes Community Publishing, Visibility Ladder & Trust Seals (`visibility`: `PRIVATE | UNLISTED_LINK | SCHOOL_OR_DISTRICT | PUBLIC_COMMUNITY`, `publicAccessMode`: `OPEN_SEO | VERIFIED_TEACHERS_ONLY`, `license`, `provenance`: `OER_DERIVED | CATALOG_FORK | TEACHER_ORIGINAL`, `sourceTier`: `OFFICIAL_CERTIFIED_GOLD | COMMUNITY_VERIFIED | WORKSPACE_PRIVATE`, `authorHandle`, `shareToken`), declarative `InstitutionalShelf` (`/org/<partner>`), Declarative Apparatus Subdomain Affinity (`supportedSubjects`, `excludedSubjects`, `subdomainAffinityTokens`, `preferWhenAffinityMatches`, `evaluationMode`), Tier 3.5 Grading V2 Auto-Healing & 2x2 Blind-vs-Rubric Calibration contracts (`metadata.calibrationPassport`, `answerKey.symbolicTolerance`, `answerKey.acceptableAlternatives`, `scoringNotes`, `evaluationOverrides`, `Recipe.scoringGuardrails`, `Recipe.anchorCalibrationExamples`), Unified Competency Alignment (`RubricMatcher v2`), 3-Tier Cross-Family Multi-Judge Consensus (`ExerciseSpec.spec.consensusAudit` with `FAST_DETERMINISTIC | PRO_SINGLE | MULTI_JUDGE_CONSENSUS`, `cohensKappa`, `competencyJaccard`, `maxWeightDelta`, `ceilingAgreed`, `judgesUsed`, `arbiterInvoked`, `discrepancyNotes`), & Declarative Longitudinal Aggregation contracts (`Taxonomy.spec.aggregationPolicy` with `CRITERION_HIERARCHICAL | RECENCY_WEIGHTED_LONGITUDINAL | DOMAIN_BAND_DISTRIBUTION`, `ExerciseSpec.spec.evaluatedCompetencies`, `activeCriteriaIds`, item-level `items[].targetCompetencies`, and `cognitiveCeiling`), Universal Interactive Library contracts (`smartBookConfig` with `editionMode`: `TEXTBOOK_SYNTHESIS | VERBATIM_ANNOTATED_READER | CEFR_GRADED_READER`, `cefrLevel`, `authorDeathYear`, `publicationYear`, `verbatimSha256`, `numberedLineCount`, and Tufte `glosses[]`), Wave 5 slide-level relational shell metadata (`subblocks`, `anchorBlockRef`, `workbenchTabRole`, `audioCueRange`, `inlineSocraticChip`), polymorphic A2UI `presentationConfig` shells (`slide_deck`, `vertical_book`, `scrollytelling_split`, `exam_booklet`, `conversational_feed`, `workbench_bento`), 3-layer `homologationContract` (`Framework` -> `Archetype` -> `Course` for pre-/in-/post-generation homologation), polymorphic curriculum & Language Hub `LessonBlueprint` archetypes (`lessonArchetype`, `sessionPurpose`, `disciplinaryFamily`, `minWordsTarget`, `maxConsecutiveBlueprint`, `injectPayloadExample`), `CourseSpec.assemblyMode`/`modalityProfiles`, and `OerRepositoryProfile` `PODCAST_RSS` protocol.
3. **`DEPRECATED`**: Scheduled for sunsetting, maintained for backward compatibility.

---

## 🛠️ Tooling, Validation & Compilation

The registry includes automated compiler and test suites ensuring that all JSON Schemas and canonical examples comply with JSON Schema Draft 2020-12:

```bash
# Install dependencies
pnpm install

# Compile YAML schemas to JSON Schemas (dist/json-schemas)
pnpm run compile:schemas

# Validate canonical examples against their schemas
pnpm run validate:examples

# Run full test suite (compilation + validation)
pnpm test
```

### ⚡ Live Documentation Auto-Sync
This repository is the Single Source of Truth (SSOT) for the ColabEdu documentation site (`ce-web/apps/colabedu-org`). The documentation website dynamically mounts and renders the schemas from `dist/json-schemas` and the canonical examples from `examples/` in real time via `<SpecVersionViewer />`.

---

## 📄 License

Apache License 2.0. Copyright (c) 2026 ColabEdu Core Team.
