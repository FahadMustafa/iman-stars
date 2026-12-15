// Run with node tools/test-learning.js. Only question data and pure learning helpers are evaluated.
const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const scripts = fs.readFileSync('index.html', 'utf8').match(/js\/questions[\w-]*\.js/g);
const ctx = vm.createContext({assert});
for (const src of [...scripts, 'js/publisher.js', 'js/badges.js']) vm.runInContext(fs.readFileSync(src, 'utf8'), ctx);
vm.runInContext(`
  const VIEWS = {}, I18N = {ar:{}, en:{}}, byId = Object.fromEntries(QUESTIONS.map(q=>[q.id,q]));
  const S = {history: [], players: [{id: 'a',name:'A'}]};
  const isUsable = q => !q.disabled;
`, ctx);
vm.runInContext(fs.readFileSync('js/learning.js','utf8'), ctx);
vm.runInContext(`
  const [q,r,z] = QUESTIONS;
  const outcomes = gameOutcomes({rounds:[
    {type:'mcq', turns:[{qid:q.id, result:{correct:false}, pid:'a', steal:{correct:true}}, {qid:z.id}]},
    {type:'lightning', turns:[{pid:'a',log:[{qid:r.id,correct:false}]}]},
    {type:'buzz', turns:[{qid:z.id,result:{none:true}}]}
  ]});
  assert.deepEqual(outcomes.map(o=>o.state).join(','),'rescued,miss,miss');
  const game = {id:'test',outcomes,players:[{name:'A'}]};
  S.history = [game,game,{id:'learn',mode:'learn',qids:[z.id],players:[]},{id:'empty',qids:[],players:[]}];
  assert.equal(skyTotals().total,2);
  assert.deepEqual(revisit('A').sort(),[q.id,r.id].sort());
  assert.equal(revisit('B').length,0);
  r.disabled = true;
  assert.deepEqual(revisit('A'),[q.id]);
  S.history.push({id:'study',mode:'learn',players:[],outcomes:[{id:z.id,state:'revealed'}]});
  S.players[0].practised = { [q.id]:'study' };
  assert.equal(revisit('A').length,0, 'practice completed after cooperative play stays resolved');
  S.history.push({...game,id:'newMiss'});
  assert.deepEqual(revisit('A'),[q.id]);
  S.history.push({id:'next',players:game.players,outcomes:[{...outcomes[0],state:'correct'}]});
  assert.equal(revisit('A').length,0);
  const snapshot = skyTotals();
  S.history.reverse();
  assert.deepEqual(skyTotals(),snapshot);
  S.history = [null,{id:'junk',outcomes:[null,{id:'unknown'}]}, {id:'legacy',players:[{answered:1}]}, {id:'practice',mode:'practice',qids:[z.id]}];
  assert.equal(skyTotals().total,1);
  assert.equal(skyTotals().earlier,1);
  assert.equal(gameOutcomes({mode:'car', car:{outcomes:[]}}).length,0);
`,ctx);
console.log('Learning, recovery and constellation checks passed');
