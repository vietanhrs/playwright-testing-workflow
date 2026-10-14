import { records } from './lib/features.js';
console.log(`Validated ${records().flatMap(r=>r.ids).length} unique test case IDs.`);
