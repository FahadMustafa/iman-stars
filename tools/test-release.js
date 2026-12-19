// Exercise the release build using synthetic content and evidence in a disposable project.
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const { fingerprint } = require('./review-bank');

const tmp = fs.mkdtempSync(path.join(os.tmpdir(),'iman-release-'));
const out = file => path.join(tmp,file);
const write = (file,data) => fs.writeFileSync(out(file),data);
const cats = ['quran','prophets','seerah','companions','aqeedah','worship','fiqh','adab','places'];
const bank = [];
for (const level of [1,2,3]) {
  for (const type of ['mcq','tf','who','order']) {
    for (let n = 0; n < 24; n++) {
      const id = level + '-' + (bank.length+1);
      const text = { ar:'تجربة ' + id, en:'Fixture ' + id };
      const answers = { ar:['أ','ب','ج','د'], en:['a','b','c','d'] };
      const q = { id,level,type,cat:cats[n % 9],explain:text,source:text };
      if (type === 'who') q.clues = {ar:[text.ar,'ب','ج'], en:[text.en,'b','c']};
      else q.q = text;
      if (type === 'order') q.items = answers;
      else if (type === 'tf') q.answer = true;
      else Object.assign(q, {options:answers,answer:0});
      bank.push(q);
    }
  }
}

(async () => {
  try {
    for (const name of ['index.html','tv.html','manifest.webmanifest','sw.js','robots.txt','sitemap.xml','css','icons','js']) {
      fs.cpSync(name,out(name),{recursive:true,filter:src => !/^questions.*\.js$/.test(path.basename(src))});
    }
    fs.mkdirSync(out('tools/review'),{recursive:true});
    for (const file of ['build.js','validate-questions.js','review-bank.js']) fs.copyFileSync('tools/'+file,out('tools/'+file));
    write('js/questions.js', 'const QUESTIONS = '+JSON.stringify(bank));
    for (const cat of cats) {
      write('tools/review/'+cat+'.json', JSON.stringify(bank.filter(q => q.cat===cat).map(q => ({
        id:q.id, fingerprint:fingerprint(q), disposition:q===bank[0] ? 'withheld' : 'approved',
        evidence:'private-fixture-only', locator:'fixture', finding:'fixture',
      }))));
    }
    execFileSync(process.execPath,['tools/build.js','--release'],{cwd:tmp});
    const dist = file => fs.readFileSync(out('dist/'+file),'utf8');
    assert.ok(!dist('js/approvals.js').includes('private-fixture-only'));
    assert.ok(!fs.existsSync(out('dist/tools')));
    const csp = dist('_headers').match(/^\/\*\n(?: {2}.*\n)*? {2}Content-Security-Policy: (.*)$/m)?.[1] || '';
    for (const rule of ["script-src 'self'", "object-src 'none'", "base-uri 'self'", "frame-ancestors 'none'"]) assert.ok(csp.split('; ').includes(rule), rule);
    assert.doesNotMatch(csp, /script-src[^;]*unsafe/, 'no inline or eval scripts');
    for (const page of ['index.html', 'tv.html']) assert.doesNotMatch(dist(page), /<script(?![^>]*\b(src=|type="application\/ld\+json"))|\son[a-z]+=/i, `${page} has no inline script or handler`);
    const ctx = vm.createContext({crypto:globalThis.crypto, TextEncoder, document:{getElementById:()=>null},window:{}});
    const run = src => vm.runInContext(src,ctx);
    for (const file of ['questions','approvals','publisher','i18n','game']) run(dist('js/'+file+'.js'));
    assert.ok(run('PUBLISHER.release'));
    assert.equal(run('QUESTIONS.length'),bank.length-1);
    assert.equal(run('byId["1-1"]'),undefined);
    await run('checkPublisherBank()');
    assert.equal(run('publisherIds.size'),bank.length-1);
    run("S.players=guestPlayers('ar')");
    for (const n of [2,4,6]) {
      run(`S.players = Array.from({length:${n}},(_,i)=>({...guestPlayers('ar')[0],level:i%3+1}))`);
      assert.equal(run('buildGame(QUICK_GAME).rounds.length'),4);
      assert.equal(run('buildGame(null).rounds.length'),7);
    }
    run("const q = QUESTIONS[0]; S.review.flags[q.id]={}");
    assert.equal(run('isUsable(q)'),false);
    run("delete S.review.flags[q.id]; S.settings.verifiedOnly=true");
    assert.equal(run('isUsable(q)'),false);
    run("S.review.verified[q.id]=true");
    assert.equal(run('isUsable(q)'),true);
    run("q.q.ar += 'تعديل'");
    await run('checkPublisherBank()');
    assert.equal(run('isUsable(q)'),false);
    run("S.settings.verifiedOnly=false");
    assert.equal(run('isUsable(q)'),false);
    console.log('Synthetic release, private evidence, Arabic edits and two to six players passed');
  } finally {
    fs.rmSync(tmp,{recursive:true,force:true});
  }
})();
