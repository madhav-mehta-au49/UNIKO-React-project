import {test} from 'node:test';
import assert from 'node:assert/strict';
import {existsSync,readFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {collections,store,reviews} from '../src/data.ts';
test('all collection and showroom image assets exist',()=>{
 const names=[...collections.map(c=>c.id+'.webp'),...Array.from({length:6},(_,i)=>'shop-'+(i+1)+'.webp'),'mascot.webp','toys.webp','decor.webp','machine.webp','preloader.webp','occasion.webp'];
 names.forEach(name=>assert.ok(existsSync(resolve('public','assets',name)),name));
});
test('contact links use the supplied store number and secure external links',()=>{
 assert.equal(store.tel,'tel:+918320294632');
 const whatsapp=new URL(store.whatsapp);
 assert.equal(whatsapp.origin,'https://wa.me');assert.equal(whatsapp.pathname,'/918320294632');
 assert.ok(whatsapp.searchParams.get('text')?.includes('UNIKO'));
 const maps=new URL(store.directions);assert.equal(maps.pathname,'/maps/dir/');assert.equal(maps.searchParams.get('destination'),'21.7553779,72.1440861');
 assert.equal(new URL(store.mapsPlace).protocol,'https:');
});
test('only supplied reviews are represented in the review data',()=>{
 assert.equal(reviews.length,3);assert.equal(new Set(reviews.map(r=>r.name)).size,3);
});
test('demo SEO, favicon and non-JavaScript contact fallback are present',()=>{
 const html=readFileSync('index.html','utf8');assert.match(html,/<title>UNIKO \| Toy & Gift Shop/);assert.match(html,/name="robots" content="noindex, nofollow"/);assert.match(html,/application\/ld\+json/);assert.match(html,/<noscript>/);assert.ok(existsSync('public/favicon.svg'));
});
