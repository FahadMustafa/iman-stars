// Offline only. Never put Google credentials or unreviewed audio into the PWA.
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { createHash } = require('node:crypto');
const { execFileSync } = require('node:child_process');
const { review } = require('./review-bank');
const root = path.join(__dirname, '..');
const out = path.join(root, '.narration');
const model = 'gemini-3.8-flash-tts', voice = 'Achird';
const style = 'A warm male teacher asking a child a quiz question, in clear natural Modern Standard Arabic. Conversational, gently curious, with normal unhurried pacing. Read blessings smoothly and respectfully. Give each choice equal emphasis. Leave a long silence between each line. No extra words.';

const pronunciations = new Map(Object.entries({
  'كم عدد أركان الإسلام؟': 'كم عددُ أركانِ الإسلام؟',
  '10':'عَشَرة', '12':'اثنا عشر', '15':'خمسة عشر', '17':'سبعة عشر',
  '20':'عشرون', '25':'خمسة وعشرون', '30':'ثلاثون', '40':'أربعون',
  '99':'تسعة وتسعون', '100':'مائة', '114':'مائة وأربعة عشر',
  '120':'مائة وعشرون', '313':'ثلاثمائة وثلاثة عشر',
  'يس':'يَا سِين', 'طه':'طَا هَا', 'منى':'مِنًى', 'سبأ':'سَبَأ', 'القصص':'القَصَص',
  'عثمان':'عُثْمَان', 'ذو الحجة':'ذو الحِجَّة',
  '19 سورة':'تِسْعَ عَشْرَةَ سُورَةً', '24 سورة':'أربعٌ وعشرون سورة',
  '29 سورة':'تسعٌ وعشرون سورة', '33 سورة':'ثلاثٌ وثلاثون سورة',
  'الترمذي':'التِّرْمِذِيّ', 'النووي':'النَّوَوِيّ', 'عرفة':'عَرَفَة',
  'هاجر':'هَاجَر', 'يوم الاثنين':'يَوْمُ الِاثْنَيْنِ', 'حفصة':'حَفْصَة', 'باعها':'بَاعَهَا',
  'طير':'طَيْرٌ', 'بَعْل':'بَعْلٌ', 'أكل الربا':'أَكْلُ الرِّبَا', 'السنة السادسة':'السَّنَة السَّادِسَة',
  'جدة':'جِدَّة', 'نتوضأ':'نَتَوَضَّأ', 'أغرقها':'أَغْرَقَهَا', 'أي يد':'أَيُّ يَدٍ',
  'في منى':'في مِنًى', 'أم أيمن':'أُمُّ أَيْمَن', 'أم سليم':'أم سُليم', 'نوح':'نُوح',
  '8 هـ':'السنة الثامنة للهجرة', '2 هـ':'السنة الثانية للهجرة',
  '5 هـ':'السنة الخامسة للهجرة', '10 هـ':'السنة العاشرة للهجرة',
  '950 سنة':'تسعمائة وخمسون سنة', 'ص':'صاد', 'طابة':'طَابَةُ', 'عصا':'عَصًا',
  'خمسة':'خَمْسة', 'ستة':'سِتّة', 'عشرة':'عَشَرة',
  'بسم الله':'بِسْمِ الله', 'الحمد لله':'الحمدُ لله', 'الله أكبر':'اللهُ أكبر',
  'غار ثور':'غارُ ثَوْر', 'غار حراء':'غارُ حِراء', 'صح':'صَحّ', 'خطأ':'خَطَأ',
}));
function script(raw) {
  const line = (pronunciations.get(raw) || raw).replaceAll('ﷺ','صلّى اللهُ عليه وسلّم')
    .replace(/(\d)\s*هـ/g,'$1 للهجرة').replace(/[﴿﴾]/g,'').replace(/\s+/g,' ').trim();
  if (!line || /[<>]/.test(line)) throw Error('Invalid narration text: ' + raw);
  return /[.!؟]$/.test(line) ? line : line + '.';
}
function linesFor(q) {
  if (q.type === 'who') return { clues:q.clues.ar, options:q.options.ar };
  if (q.type === 'order') return { q:q.q.ar, items:q.items.ar };
  return { q:q.q.ar, options:q.type === 'tf' ? ['صح','خطأ'] : q.options.ar };
}
function plan() {
  const dir = path.join(root,'js');
  const ctx = vm.createContext({QUESTIONS:[]});
  const files = fs.readdirSync(dir).filter(f => /^questions.*\.js$/.test(f));
  for (const file of ['questions.js', ...files.filter(f=>f!=='questions.js').sort()]) {
    vm.runInContext(fs.readFileSync(path.join(dir,file),'utf8').replace(/^const QUESTIONS\s*=/m,'QUESTIONS ='),ctx);
  }
  const {approved,stale} = review(ctx.QUESTIONS);
  if (stale.length) throw Error('Stale approvals: '+stale.join(', '));
  const lines = {}, questions = {};
  function add(raw) {
    const text = script(raw);
    const id = createHash('sha256').update(JSON.stringify([model,voice,style,text])).digest('hex').slice(0,24);
    lines[id] = text;
    return id;
  }
  for (const q of ctx.QUESTIONS.sort((a,b)=>a.level-b.level)) {
    if (!approved[q.id]) continue;
    const entry = questions[q.id] = {level:q.level};
    for (const [field,value] of Object.entries(linesFor(q))) entry[field] = Array.isArray(value) ? value.map(add) : add(value);
  }
  return {model,voice,style,questions,lines};
}
// Never infer boundaries from silence. A missing pause could swap two answers.
function hasSpeech(pcm,text) {
  // Catch obvious extra narration before it can be reused as a short answer.
  if (text && pcm.length / 48000 > 3 + text.length * 0.18) return false;
  let active = 0;
  for (let i=0; i+1<pcm.length; i+=2) {
    if (Math.abs(pcm.readInt16LE(i)) > 500) active++;
  }
  return pcm.length>=9600 && active>=240;
}
const fileFor = id => path.join(out,id+'.mp3');
function write(file, data) {
  const temp = file+'.'+process.pid+'.tmp';
  fs.writeFileSync(temp,data);
  fs.renameSync(temp,file);
}
function processAudio(id,wav,text) {
  const audio = (args,input) => execFileSync('ffmpeg',['-v','error','-xerror',...args,'pipe:1'],{input,maxBuffer:32*1024*1024});
  const pcm = audio(['-f','wav','-i','pipe:0','-ac','1','-ar','24000','-f','s16le'],wav);
  if (!hasSpeech(pcm,text)) return false;
  const mp3 = audio(['-f','s16le','-ar','24000','-ac','1','-i','pipe:0','-b:a','48k','-f','mp3'],pcm);
  if (mp3.length<1000) throw Error('Empty audio for '+id);
  write(fileFor(id),mp3);
  return true;
}
function prepare(level=1) {
  const bank = plan();
  fs.mkdirSync(out,{recursive:true});
  write(path.join(out,'manifest.json'),JSON.stringify(bank,null,2));
  const ids = new Set();
  for (const q of Object.values(bank.questions)) {
    if (q.level<=level) for (const id of Object.values(q).flat()) if (typeof id==='string') ids.add(id);
  }
  const missing = [...ids].filter(id=>!fs.existsSync(fileFor(id)));
  console.log(ids.size-missing.length+' / '+ids.size+' clips available through level '+level);
  return {bank,queue:missing};
}

// Authentication is local to the production workstation. The config holds a
// resource name only. Retrieve its secret in memory after checking billing.
async function freeKey(config, token, request=fetch) {
  const {project,number,keyName} = config;
  if (!/^\d+$/.test(number) || !/^[a-z][a-z0-9-]+$/.test(project) ||
      !keyName.startsWith('projects/'+number+'/locations/global/keys/') ||
      !/^projects\/\d+\/locations\/global\/keys\/[\w-]+$/.test(keyName)) throw Error('Invalid narration project');
  async function get(url, quota=false) {
    const headers = {Authorization:'Bearer '+token};
    if (quota) headers['x-goog-user-project']=project;
    const r = await request(url,{headers,redirect:'error',signal:AbortSignal.timeout(30000)});
    if (!r.ok) throw Error('Google project check failed (HTTP '+r.status+')');
    return r.json();
  }
  const billing = await get('https://cloudbilling.googleapis.com/v1/projects/'+number+'/billingInfo');
  if (billing.billingEnabled!==false || billing.billingAccountName) throw Error('Free narration requires billing disabled');
  const base = 'https://apikeys.googleapis.com/v2/'+keyName;
  const key = await get(base,true);
  const targets = key.restrictions?.apiTargets;
  if (targets?.length!==1 || targets[0].service!=='generativelanguage.googleapis.com') throw Error('Key must be restricted to Gemini');
  const {keyString} = await get(base+'/keyString',true);
  if (!keyString) throw Error('Missing Gemini key');
  return keyString;
}
async function generateFree(text,key) {
  const body = { model, store:false, response_format:{type:'audio'},
    input:[{type:'user_input',content:[{type:'text',text,annotations:[{type:'speech_metadata',style}]}]}],
    generation_config:{speech_config:[{voice}]} };
  const r = await fetch('https://generativelanguage.googleapis.com/v1beta/interactions',{
    method:'POST', headers:{'x-goog-api-key':key,'Content-Type':'application/json'},
    body:JSON.stringify(body),redirect:'error',signal:AbortSignal.timeout(180000)
  });
  if (r.status===429) return null;
  if (!r.ok) throw Error('Gemini request failed (HTTP '+r.status+')');
  const d = await r.json();
  const audio = d.steps.filter(s=>s.type==='model_output').flatMap(s=>s.content).filter(p=>p.type==='audio');
  if (d.status!=='completed' || audio.length!==1 || audio[0].mime_type!=='audio/wav') throw Error('Expected a complete WAV');
  return Buffer.from(audio[0].data,'base64');
}
function nextDay(now) {
  const day = t => new Date(t).toLocaleDateString('en-US',{timeZone:'America/Los_Angeles'});
  let t=now;
  while(day(t)===day(now)) t+=60000;
  return t+60000;
}
async function runFree({bank,queue},wait) {
  const config = JSON.parse(fs.readFileSync(path.join(require('node:os').homedir(),'.config','iman-stars','narration.json'),'utf8'));
  const sleep = require('node:timers/promises').setTimeout;
  let next=0,attempts=0;
  while(queue.length) {
    const id = queue[0];
    if (fs.existsSync(fileFor(id))) { queue.shift(); continue; }
    if (next>Date.now()) await sleep(next-Date.now());
    const key = await freeKey(config,execFileSync('gcloud',['auth','application-default','print-access-token','--quiet'],{encoding:'utf8'}).trim());
    next=Date.now()+21000;
    const wav = await generateFree(bank.lines[id],key);
    if (!wav) {
      if (!wait) throw Error('Free quota reached. Rerun to resume or use --wait.');
      next = attempts++===0 ? Date.now()+65000 : nextDay(Date.now());
      console.log('Quota reached. Retry at '+new Date(next).toISOString());
      continue;
    }
    attempts=0;
    queue.shift();
    if (!processAudio(id,wav,bank.lines[id])) throw Error('Review recording for '+id);
    console.log(queue.length+' clips remaining');
  }
}
module.exports = {plan,linesFor,script,hasSpeech,processAudio,prepare,write,out,fileFor,freeKey,nextDay};
if (require.main===module) {
  const {values} = require('node:util').parseArgs({options:{
    level:{type:'string',default:'1'}, free:{type:'boolean'}, wait:{type:'boolean'}
  }});
  if (!['1','2','3'].includes(values.level) || (values.wait && !values.free)) throw Error('Usage: node tools/narration.js [--level 1|2|3] [--free [--wait]]');
  const work=prepare(Number(values.level));
  if (values.free && work.queue.length) runFree(work,values.wait).catch(e=>{console.error(e.message);process.exitCode=1;});
}
