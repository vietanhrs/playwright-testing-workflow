import { records, validateRecord } from './lib/features.js';
const all=records(); all.forEach(validateRecord); console.log(`Validated ${all.length} scenarios and source records.`);
