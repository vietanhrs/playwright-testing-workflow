import { test } from 'node:test';
import assert from 'node:assert/strict';
import { assessGate, type CaseResult } from '../src/support/gate.js';
const passing: CaseResult = { id:'TC-EXAMPLE-001',title:'Example',outcome:'expected',expectedStatus:'passed',tags:[],attempts:[{status:'passed',retry:0,errors:[],attachments:[]}] };
test('passes only actual first-attempt success',()=>assert.equal(assessGate('passed',[passing]).verdict,'PASS'));
test('empty selection cannot pass',()=>assert.equal(assessGate('passed',[]).verdict,'ERROR'));
test('skip and expected failure cannot pass',()=>{
 for(const status of ['skipped','failed']) assert.equal(assessGate('passed',[{...passing,expectedStatus:status,attempts:[{...passing.attempts[0],status}]}]).verdict,status === 'skipped' ? 'ERROR' : 'FAIL');
});
test('flaky retries cannot hide failure',()=>assert.equal(assessGate('passed',[{...passing,outcome:'flaky',attempts:[{...passing.attempts[0],status:'failed'},{...passing.attempts[0],retry:1}]}]).verdict,'FAIL'));
test('unexpected passing known defect needs review',()=>assert.equal(assessGate('passed',[{...passing,tags:['@known-fail']}]).verdict,'FAIL'));
test('runner errors prevent a pass',()=>assert.equal(assessGate('passed',[passing],['global teardown failed']).verdict,'ERROR'));
