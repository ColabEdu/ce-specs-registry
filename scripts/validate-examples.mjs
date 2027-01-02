import fs from 'node:fs';
import path from 'node:path';
import yaml from 'yaml';
import Ajv2020 from 'ajv/dist/2020.js';

const ajv = new Ajv2020({ allErrors: true, strict: false });

const schemaMap = [
  { schema: 'schemas/meta/course_spec.schema.yaml', example: 'examples/meta/course_spec.example.yaml' },
  { schema: 'schemas/assessment/exercise_type.schema.yaml', example: 'examples/assessment/exercise_type.example.yaml' },
  { schema: 'schemas/assessment/recipe.schema.yaml', example: 'examples/assessment/recipe.example.yaml' },
  { schema: 'schemas/assessment/rubric.schema.yaml', example: 'examples/assessment/rubric.example.yaml' },
  { schema: 'schemas/assessment/exercise_spec.schema.yaml', example: 'examples/assessment/exercise_spec.example.yaml' },
  { schema: 'schemas/meta/pathway_template.schema.yaml', example: 'examples/meta/pathway_template.example.yaml' },
  { schema: 'schemas/lms/interactive_lesson.schema.yaml', example: 'examples/lms/interactive_lesson.example.yaml' },
  { schema: 'schemas/lms/resource_learning.schema.yaml', example: 'examples/lms/resource_learning.example.yaml' },
  { schema: 'schemas/taxonomy/taxonomy.base.schema.yaml', example: 'examples/taxonomy/taxonomy.base.example.yaml' },
  { schema: 'schemas/taxonomy/taxonomy.base.schema.yaml', example: 'examples/taxonomy/lesson_blueprint.polymorphic.example.yaml' },
  { schema: 'schemas/taxonomy/taxonomy.base.schema.yaml', example: 'examples/taxonomy/homologation_contract.policy.example.yaml' },
  { schema: 'schemas/meta/subject_archetype.schema.yaml', example: 'examples/meta/subject_archetype.example.yaml' },
  { schema: 'schemas/meta/oer_repository_profile.schema.yaml', example: 'examples/meta/oer_repository_profile_mediawiki.example.yaml' },
  { schema: 'schemas/meta/oer_repository_profile.schema.yaml', example: 'examples/meta/oer_repository_profile_rest_json.example.yaml' },
  { schema: 'schemas/meta/oer_repository_profile.schema.yaml', example: 'examples/meta/oer_repository_profile_bulk_tsv.example.yaml' },
  { schema: 'schemas/meta/oer_repository_profile.schema.yaml', example: 'examples/meta/oer_repository_profile_podcast_rss.example.yaml' },
  { schema: 'schemas/meta/video_plan_spec.schema.yaml', example: 'examples/meta/video_plan_spec.example.yaml' },
  { schema: 'schemas/meta/institutional_shelf.schema.yaml', example: 'examples/meta/institutional_shelf.example.yaml' }
];

let errorsFound = false;
const compiledValidators = new Map();

for (const pair of schemaMap) {
  const schemaFile = path.resolve(process.cwd(), pair.schema);
  const exampleFile = path.resolve(process.cwd(), pair.example);

  if (!fs.existsSync(schemaFile) || !fs.existsSync(exampleFile)) {
    console.error(`Missing file: ${pair.schema} or ${pair.example}`);
    errorsFound = true;
    continue;
  }

  const exampleObj = yaml.parse(fs.readFileSync(exampleFile, 'utf8'));

  let validate = compiledValidators.get(schemaFile);
  if (!validate) {
    const schemaObj = yaml.parse(fs.readFileSync(schemaFile, 'utf8'));
    validate = ajv.compile(schemaObj);
    compiledValidators.set(schemaFile, validate);
  }
  const valid = validate(exampleObj);

  if (valid) {
    console.log(`[PASS] ${pair.example} matches ${pair.schema}`);
  } else {
    console.error(`[FAIL] ${pair.example} failed against ${pair.schema}:`, validate.errors);
    errorsFound = true;
  }
}

if (errorsFound) {
  process.exit(1);
} else {
  console.log('\nAll canonical examples successfully validated against their schemas!');
}
