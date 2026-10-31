import { test } from 'node:test';
import assert from 'node:assert/strict';
import { records, traceRows, validateRecord } from './lib/features.js';
const all=records();
test('example references resolve and outline rows keep their IDs',()=>{
 all.forEach(r => validateRecord(r));
 assert.ok(all.flatMap(r => traceRows(r)).some(r=>r.id==='TC-REQUEST-002a'));
});
test('missing trace fails closed',()=>assert.throws(()=>traceRows({...all[0],comments:[]})));
test('unknown requirement fails closed',()=>assert.throws(()=>traceRows({...all[0],comments:['# trace: req=srs:request-v1#UC-999 screen=none']})));
test('missing screen fails closed',()=>assert.throws(()=>traceRows({...all[0],comments:['# trace: req=srs:request-v1#UC-01 screen=docs/missing.md']})));
test('UI cases cannot omit screens',()=>assert.throws(()=>traceRows({...all[0],tags:['@ui'],comments:['# trace: req=srs:request-v1#UC-01 screen=none']})));
test('fabricated oracle quote fails',()=>assert.throws(()=>validateRecord({...all[0],comments:all[0].comments.map(c=>c.startsWith('# oracle:')?'# oracle: docs/example/epics/request-v1/51-radd/outputs/SRS.md#uc-01 ("invented behavior")':c)})));
