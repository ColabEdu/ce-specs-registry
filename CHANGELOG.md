# Changelog

## [0.9.16] - 2026-11-20

### Added
- **Declarative OER Repository Profile Meta-Schema (`schemas/meta/oer_repository_profile.schema.yaml`)**:
  - Added `OerRepositoryProfile` schema (`$id: https://colabedu.org/schemas/meta/oer_repository_profile.v0.9.12.json`) supporting `protocol` (`REST_JSON`, `OAI_PMH`, `CKAN`, `PRESSBOOKS_WP`, `OPDS_ATOM`, `HTML_INDEX`, `AUTH_REQUIRED`, `WAF_BLOCKED`), `status` (`ACTIVE`, `PLANNED`, `WAF_BLOCKED`, `AUTH_REQUIRED`, `DEPRECATED`), declarative deprecation fields (`replacedBy`, `deprecationReason`), `responseMapping`, `subjectPages`, `subjectSynonyms`, and `levelMappings`.
  - Compiled `dist/json-schemas/meta/oer_repository_profile.schema.json` (`13/13` schemas compiled and verified via `pnpm test`).

## [0.9.12] - 2026-11-13

### Added
- **Evaluación Competencial y Proyección Multi-Marco en Grading V2 (`rubric.schema.yaml`, `taxonomy.base.schema.yaml`, `recipe.schema.yaml`)**:
  - `rubric.schema.yaml`: soporte opcional para `weight`, `projection_authority` (`NORMATIVE` | `TERMINOLOGICAL` | `INTERPRETIVE`) y `source_ref` (obligatorio cuando la autoridad es `NORMATIVE` o `TERMINOLOGICAL`) tanto en `spec.taxonomy_crosswalks` como en `spec.criteria[].maps_to_taxonomy`.
  - `taxonomy.base.schema.yaml`: propiedades aditivas opcionales `provenance`, `competencies`, `descriptors`, `subject_competency_matrix` y `proficiency_scale` (`scale_authority`, `longitudinal_only`) para fundamentación L0 de descriptores operativos y escalas longitudinales.
  - `recipe.schema.yaml`: bloque opcional `competencyHighlightDirectives` con guardrails de calibración (`requireLiteralDescriptorAnchor`, `forbidEvaluativeAdjectives`, `forbidScoresAndLevels`, `requireEvidenceQuote`, `allowedProjectionAuthorities`).

### Changed
- **Contrato Canónico Único OPS v0.9.11 (`catalog.json`, `schemas/**`, `dist/json-schemas/**`)**:
  - `rubric.schema.yaml`: exigido `required: ["criteria"]` en `spec`, consolidando `weight` ($0.0\text{–}1.0$), `maxScore`, `levels[].score` y `maps_to_taxonomy` como contrato canónico único (eliminando dialectos heredados `dimensions`, `criteriaBlocks`, `weightPct`, `criteriaRef`, `targetRubricRef`).
  - Sincronizados todos los meta-esquemas (`$id: *.v0.9.11.json`), `catalog.json` (`version: "0.9.11"`, `clientCompatibility >= 0.9.11`) y compilación de los 11 JSON Schemas (`dist/json-schemas/**`).
- **Ecosystem Alignment**: Bump de versión de paquete (`package.json`) a **`0.9.12`**.

## [0.9.11] - 2026-11-12

### Added
- **Evolución del Esquema de Lección Interactiva (`interactive_lesson.schema.yaml`)**:
  - Soporte formal para la estructura socrática de 10 diapositivas, incluyendo metadatos de diagramas vectoriales, widgets de dominio y cuestiones de tribunal evaluador en diapositivas finales.
- **Ampliación del Esquema de Ejercicios (`exercise_spec.schema.yaml`)**:
  - Nuevos tipos de interacción A2UI admitidos: `spot_and_swap`, `timeline_sorter`, `chemical_balancer`.

### Changed
- **Ecosystem Alignment**: Bump de versión a **`0.9.11`**.

## [0.9.10] - 2026-10-28

### Added
- **Postel's Robustness Law for Assessment Rubrics (`rubric.schema.yaml`)**:
  - Expanded `properties.kind.enum` to accept `["BLOCK_RUBRIC", "Rubric", "BlockRubric"]` guaranteeing seamless schema validation for both legacy instances and new OPS v0.9.6 drafts.
  - Recompiled JSON Schema artifacts in `dist/json-schemas/assessment/rubric.schema.json`.
- **Ecosystem Alignment**:
  - Bumped schema registry package version to `0.9.10`.

## [0.9.9] - 2026-10-17

### Added
- **OPS v0.9.5 / v0.9.6 Interactive Lesson Meta-Schema Refinement**:
  - Updated `schemas/lms/interactive_lesson.schema.yaml` and compiled `dist/json-schemas/lms/interactive_lesson.schema.json`.
  - Added schema validation rules for embedded widgets (`quiz_widget`, `matching_widget`, `cloze_widget`, `essay_widget`, `oral_submission_widget`, `mermaid_viewer`).
  - Added support for Socratic scaffolding checklist and progressive hints arrays.
  - Updated `catalog.json` with active schema version pinning.

## [0.9.8] - 2026-10-10

### Changed
- Ecosystem alignment and schema version registry updates.
