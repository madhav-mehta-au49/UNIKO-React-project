import {test} from 'node:test';
import assert from 'node:assert/strict';
import {clampClaw,selectPrize} from '../src/game.ts';
test('claw remains inside chamber',()=>{assert.equal(clampClaw(-10),12);assert.equal(clampClaw(100),88);assert.equal(clampClaw(50),50)});
test('selects closest available virtual prize',()=>{assert.equal(selectPrize(39,[]),1);assert.equal(selectPrize(39,[1]),null);assert.equal(selectPrize(87,[]),3)});
test('all caught prevents selection',()=>assert.equal(selectPrize(50,[0,1,2,3]),null));
