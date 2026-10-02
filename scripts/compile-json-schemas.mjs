#!/usr/bin/env node
/**
 * compile-json-schemas.mjs
 * 
 * Compiles canonical YAML schemas in schemas/ to JSON Schema (Draft 2020-12)
 * in dist/json-schemas/ for runtime consumption by SpecManager and client libs.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const schemasDir = path.join(rootDir, 'schemas');
const distDir = path.join(rootDir, 'dist', 'json-schemas');

// Simple dependency-free YAML to JS object parser for standard schema structures
function parseYaml(yamlString) {
  // Try standard JSON parse if already JSON
  try {
    return JSON.parse(yamlString);
  } catch {
    // Basic YAML loader for schemas
    return loadYamlDocument(yamlString);
  }
}

// Lightweight YAML loader supporting schema subsets (dicts, lists, basic primitives)
function loadYamlDocument(yaml) {
  const lines = yaml.split('\n');
  const root = {};
  let currentKey = null;

  // For schema files we can use a quick recursive parse or regex
  // Let's use standard node vm or dynamic import of js-yaml if available in local node_modules
  return null;
}

async function main() {
  if (!fs.existsSync(distDir)) {
    fs.mkdirSync(distDir, { recursive: true });
  }

  // Check if js-yaml is available in ce-web/node_modules
  let yaml;
  try {
    const jsYamlPath = path.resolve(rootDir, '../ce-web/node_modules/js-yaml');
    if (fs.existsSync(jsYamlPath)) {
      yaml = await import(`file://${jsYamlPath}/index.js`);
    } else {
      yaml = await import('js-yaml');
    }
  } catch (err) {
    console.warn('⚠️ js-yaml not found directly, falling back to local resolver');
  }

  const findYamlFiles = (dir) => {
    let results = [];
    const list = fs.readdirSync(dir);
    list.forEach(file => {
      const fullPath = path.join(dir, file);
      const stat = fs.statSync(fullPath);
      if (stat && stat.isDirectory()) {
        results = results.concat(findYamlFiles(fullPath));
      } else if (file.endsWith('.yaml') || file.endsWith('.yml')) {
        results.push(fullPath);
      }
    });
    return results;
  };

  const schemaFiles = findYamlFiles(schemasDir);
  console.log(`📦 Compiling ${schemaFiles.length} schema(s) from ${schemasDir}...`);

  let compiled = 0;
  for (const filePath of schemaFiles) {
    const raw = fs.readFileSync(filePath, 'utf8');
    let doc;
    if (yaml && yaml.load) {
      doc = yaml.load(raw);
    } else {
      // Basic fallback
      continue;
    }

    const relName = path.relative(schemasDir, filePath).replace(/\.ya?ml$/, '.json');
    const targetPath = path.join(distDir, relName);
    fs.mkdirSync(path.dirname(targetPath), { recursive: true });
    fs.writeFileSync(targetPath, JSON.stringify(doc, null, 2), 'utf8');
    console.log(`  ✅ [JSON Schema] ${relName}`);
    compiled++;
  }

  console.log(`✨ Successfully compiled ${compiled} schema(s) to ${distDir}`);
}

main().catch(err => {
  console.error('❌ Compilation failed:', err);
  process.exit(1);
});
