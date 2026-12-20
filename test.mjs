import assert from 'node:assert/strict';
import * as api from './src/index.mjs';
const p={slug:'a',title:'Tea',date:'2025-01-03',draft:false};
assert.deepEqual(api.articles([p,{...p,slug:'b',draft:true}],'2026-01-01'),[p]);
assert.throws(()=>api.articles([p,p],'2026-01-01'));
