#!/usr/bin/env node
// Validate story YAML/JSON files against schema.json.
// Usage: node validate.mjs path/to/story.yaml [more.yaml ...]

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import Ajv from "ajv";
import addFormats from "ajv-formats";
import yaml from "js-yaml";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const schemaPath = path.join(__dirname, "schema.json");
const schema = JSON.parse(fs.readFileSync(schemaPath, "utf8"));

const ajv = new Ajv({ allErrors: true, strict: false });
addFormats(ajv);
const validate = ajv.compile(schema);

const files = process.argv.slice(2);
if (!files.length) {
  console.error("Usage: node validate.mjs path/to/story.yaml [...]");
  process.exit(1);
}

let allValid = true;

for (const file of files) {
  const raw = fs.readFileSync(file, "utf8");
  const data = file.endsWith(".json") ? JSON.parse(raw) : yaml.load(raw);
  const valid = validate(data);

  if (valid) {
    console.log(`ok  ${file}`);
  } else {
    allValid = false;
    console.error(`FAIL ${file}`);
    for (const err of validate.errors ?? []) {
      console.error(`  ${err.instancePath} ${err.message}`);
    }
  }
}

process.exit(allValid ? 0 : 1);
