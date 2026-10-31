import { records, validateRecord } from './lib/features.js';
const all=records(); all.forEach(r => validateRecord(r)); console.log(`Validated ${all.length} scenarios and source records.`);
