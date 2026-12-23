import { test } from 'node:test';
import assert from 'node:assert/strict';
import { records, traceRows, validateRecord } from './lib/features.js';
const all=records();
test('example references resolve and outline rows keep their IDs',()=>{
 all.forEach(r => validateRecord(r));
 assert.ok(all.flatMap(r => r.ids).includes('TC-REQUEST-002a'));
});
test('Gherkin input needs no upstream requirement trace',()=>assert.deepEqual(traceRows({...all[0],comments:[]}),[]));
test('unknown requirement fails closed',()=>assert.throws(()=>traceRows({...all[0],comments:['# trace: req=srs:request-v1#UC-999 screen=none']})));
test('missing screen fails closed',()=>assert.throws(()=>traceRows({...all[0],comments:['# trace: req=srs:request-v1#UC-01 screen=docs/missing.md']})));
test('UI cases cannot omit screens',()=>assert.throws(()=>traceRows({...all[0],tags:['@ui'],comments:['# trace: req=srs:request-v1#UC-01 screen=none']})));
test('fabricated oracle quote fails',()=>assert.throws(()=>validateRecord({...all[0],comments:[...all[0].comments, '# oracle: tests/e2e/features/example/requests/submit-request.test.feature#TC-REQUEST-001 ("invented behavior")']})));
