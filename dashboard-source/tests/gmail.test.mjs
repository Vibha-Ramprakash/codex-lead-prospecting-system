import test from 'node:test';import assert from 'node:assert/strict';
import {mergeGmailOutcome,validateSync} from '../gmail.mjs';
const link={variant:'A',segment:'B',experimentId:'experiment-1'};
const result={prospectId:'p1',threadId:'t1',status:'replied',evidenceMessageId:'m2',note:'Reply detected'};
test('Gmail reply keeps audience assignment and does not imply qualification',()=>{const s={outcomes:[],analysis:{}};mergeGmailOutcome(s,link,result);assert.equal(s.outcomes[0].status,'replied');assert.equal(s.outcomes[0].segment,'B');assert.equal(s.outcomes[0].experimentId,'experiment-1');assert.equal(s.analysis,null);});
test('draft and unavailable Gmail states never count as outreach',()=>{const s={outcomes:[]};for(const status of ['draft','unavailable'])mergeGmailOutcome(s,link,{...result,status});assert.equal(s.outcomes.length,0);});
test('Gmail cannot downgrade qualification or override opt-out',()=>{for(const status of ['qualified','meeting','opted-out']){const s={outcomes:[{prospectId:'p1',status}]};mergeGmailOutcome(s,link,result);assert.equal(s.outcomes[0].status,status);}});
test('older sent event cannot downgrade a detected reply',()=>{const s={outcomes:[{prospectId:'p1',status:'replied'}]};mergeGmailOutcome(s,link,{...result,status:'sent'});assert.equal(s.outcomes[0].status,'replied');});
test('sync requires each linked thread exactly once and real message evidence',()=>{const input={threads:[{prospectId:'p1',threadId:'t1'}]};assert.doesNotThrow(()=>validateSync({threads:[result]},input));for(const threads of [[],[result,result],[{...result,threadId:'other'}],[{...result,evidenceMessageId:''}]])assert.throws(()=>validateSync({threads},input));});
