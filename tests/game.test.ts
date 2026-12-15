import {test} from 'node:test';
import assert from 'node:assert/strict';
import {clampClaw,selectPrize} from '../src/game.ts';
test('claw remains inside chamber',()=>{assert.equal(clampClaw(-10),12);assert.equal(clampClaw(100),88);assert.equal(clampClaw(50),50)});
test('selects closest available virtual prize',()=>{assert.equal(selectPrize(39,[]),1);assert.equal(selectPrize(39,[1]),null);assert.equal(selectPrize(87,[]),3)});
test('all caught prevents selection',()=>assert.equal(selectPrize(50,[0,1,2,3]),null));
test('each toy can be targeted independently',()=>{const targets=[14,38,62,86];for(let i=0;i<targets.length;i++)assert.equal(selectPrize(targets[i],[]),i)});
test('caught toys are not awarded twice',()=>{assert.equal(selectPrize(14,[0]),null);assert.equal(selectPrize(62,[2]),null)});
test('an empty position misses without awarding a distant toy',()=>{assert.equal(selectPrize(50,[1,2]),null);assert.equal(selectPrize(88,[3]),null)});
