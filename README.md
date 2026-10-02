# ColabEdu Open Pedagogy Specification (OPS) Registry

[![Specification Version](https://img.shields.io/badge/OPS%20Version-v0.9.5-blue.svg)](catalog.json)
[![Lifecycle Status](https://img.shields.io/badge/Status-ACTIVE-emerald.svg)](catalog.json)
[![License](https://img.shields.io/badge/License-Apache%202.0-orange.svg)](LICENSE)

> Canonical Meta-Schema definitions and type contracts for the **Open Pedagogy Specification (OPS v0.9.5)** in ColabEdu.

---

## 🏛️ Architecture & Overview

ColabEdu organizes educational specifications as declarative artifacts (Pedagogy-as-Code). This repository maintains the **formal structural schemas** (`schemas/**/*.yaml`), compiled JSON schemas (`compiled/**/*.json`), and the central type catalog (`catalog.json`).

Concrete pedagogical instances, curriculum course catalogs, and question banks reside in the `ce-specs` repository.

### Classification Matrix

| Layer | `kind` Identifier | Schema | Description |
| :--- | :--- | :--- | :--- |
| **TAXONOMY** | `Taxonomy`, `StandardSpec` | `schemas/taxonomy/taxonomy.base.schema.yaml` | Educational standards & frameworks (LOMLOE, EBAU, IB, CDE). |
| **C0 (LMS)** | `InteractiveLesson`, `ResourceLearning` | `schemas/lms/*.schema.yaml` | LMS interactive lessons, readings, and OER units. |
| **C1 (Type)** | `ExerciseType` | `schemas/assessment/exercise_type.schema.yaml` | Assessment micro-architecture contracts (cloze, essay, speech). |
| **C2 (Rubric)** | `Rubric`, `BLOCK_RUBRIC` | `schemas/assessment/rubric.schema.yaml` | Analytical/holistic rubrics & mastery scale levels. |
| **C2 (Recipe)** | `Recipe`, `C1Recipe` | `schemas/assessment/recipe.schema.yaml` | Pedagogical assembly recipes wiring rubrics and instructions. |
| **C2 (Item)** | `ExerciseSpec` | `schemas/assessment/exercise_spec.schema.yaml` | Student exercises and assessment banks. |
| **META** | `CourseSpec`, `CourseBundle`, `PathwayTemplate` | `schemas/meta/*.schema.yaml` | Curricular courses, degree pathways, and bundle packages. |

---

## 🚀 Lifecycle State Machine

1. **`DRAFT`**: Experimental schema, open for additive changes and iterations.
2. **`ACTIVE`**: Canonical production contract (`v0.9.5`). Zero breaking changes allowed.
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
