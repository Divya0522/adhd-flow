import test from 'node:test';import assert from 'node:assert/strict';import {parseDump,recommend,smaller} from '../dist/core.mjs';
test('brain dump preserves commas within tasks and ignores empty lines',()=>assert.deepEqual(parseDump(' - email Sam, Lee\n\n 2. book call;send samples'),['email Sam, Lee','book call','send samples']));
test('recommendation respects available time and energy over priority',()=>{let tasks=[{id:'a',minutes:60,energy:3,priority:3},{id:'b',minutes:5,energy:1,priority:1},{id:'c',minutes:1,energy:1,priority:3,done:true}];assert.equal(recommend(tasks,15,1).id,'b');assert.equal(recommend(tasks,15,1,'b').id,'a')});
test('empty queue and single-task cycling work',()=>{assert.equal(recommend([],15,1),undefined);const t={id:'a',minutes:5,energy:1,priority:1};assert.equal(recommend([t],15,1,'a').id,'a')});
test('next steps are concrete for common business tasks',()=>assert.match(smaller('Follow up with prospect'),/first sentence/));
