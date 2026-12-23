import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
type Schema = { type?: string | string[]; const?: unknown; enum?: unknown[]; properties?: { [key: string]: Schema }; required?: string[]; additionalProperties?: boolean | Schema; items?: Schema; minItems?: number; uniqueItems?: boolean; minLength?: number; pattern?: string; minimum?: number; maximum?: number };
/** The bounded JSON Schema subset used by this repository's checked-in schemas. */
export function validateSchema(value: unknown, schema: Schema, at = '$'): string[] {
  const errors: string[] = [];
  const typeMatches = (type: string) => type === 'null' ? value === null : type === 'array' ? Array.isArray(value) : type === 'integer' ? Number.isInteger(value) : type === 'object' ? value !== null && typeof value === 'object' && !Array.isArray(value) : typeof value === type;
  if (schema.type && !(Array.isArray(schema.type) ? schema.type : [schema.type]).some(typeMatches)) return [`${at}: wrong type`];
  if ('const' in schema && value !== schema.const) errors.push(`${at}: wrong constant`);
  if (schema.enum && !schema.enum.includes(value)) errors.push(`${at}: invalid enum value`);
  if (typeof value === 'string') {
    if (schema.minLength !== undefined && value.length < schema.minLength) errors.push(`${at}: string is too short`);
    if (schema.pattern && !new RegExp(schema.pattern).test(value)) errors.push(`${at}: invalid format`);
  }
  if (typeof value === 'number' && (!Number.isFinite(value) || schema.minimum !== undefined && value < schema.minimum || schema.maximum !== undefined && value > schema.maximum)) errors.push(`${at}: outside numeric bounds`);
  if (Array.isArray(value)) {
    if (schema.minItems !== undefined && value.length < schema.minItems) errors.push(`${at}: too few items`);
    if (schema.uniqueItems && new Set(value.map(item => JSON.stringify(item))).size !== value.length) errors.push(`${at}: duplicate items`);
    if (schema.items) value.forEach((item, index) => errors.push(...validateSchema(item, schema.items!, `${at}[${index}]`)));
  } else if (value !== null && typeof value === 'object') {
    const object = value as { [key: string]: unknown };
    for (const key of schema.required || []) if (!(key in object)) errors.push(`${at}.${key}: required`);
    for (const [key, item] of Object.entries(object)) {
      if (schema.properties?.[key]) errors.push(...validateSchema(item, schema.properties[key], `${at}.${key}`));
      else if (schema.additionalProperties === false) errors.push(`${at}.${key}: unknown field`);
      else if (typeof schema.additionalProperties === 'object') errors.push(...validateSchema(item, schema.additionalProperties, `${at}.${key}`));
    }
  }
  return errors;
}
export function assertSchema(name: string, value: unknown) {
  const file = fileURLToPath(new URL(`../../schemas/${name}`, import.meta.url));
  const errors = validateSchema(value, JSON.parse(fs.readFileSync(file, 'utf8')));
  if (errors.length) throw new Error(`Invalid ${name}: ${errors.join('; ')}`);
}
