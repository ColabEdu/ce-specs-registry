# Changelog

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
