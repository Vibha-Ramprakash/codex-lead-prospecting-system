import http from 'node:http';
import {readFile,writeFile,mkdir,rename} from 'node:fs/promises';
import {spawn} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
import {randomUUID} from 'node:crypto';
import {gmailTask,mergeGmailOutcome} from './gmail.mjs';
import {seed} from './seed.mjs';
import {parsePayload,promptFor,sameProspect} from './engine.mjs';
const root=path.dirname(fileURLToPath(import.meta.url));const port=Number(process.env.PORT||4317);const dataDir=process.env.DATA_DIR||path.join(root,'data');const db=path.join(dataDir,'state.json');
await mkdir(path.join(root,'runtime'),{recursive:true});await mkdir(dataDir,{recursive:true});
let state;try{state=JSON.parse(await readFile(db,'utf8'));}catch(e){if(e.code!=='ENOENT')throw e;state=seed();}
state.gmail||={autoDraft:false,links:{},lastSync:null};state.experiment||=null;
let saveQueue=Promise.resolve();async function save(){state.updatedAt=new Date().toISOString();const serialized=JSON.stringify(state,null,2);const write=async()=>{await writeFile(db+'.tmp',serialized);await rename(db+'.tmp',db);};saveQueue=saveQueue.then(write,write);await saveQueue;}
await save();
const schema=path.join(root,'runtime/response.schema.json');await writeFile(schema,JSON.stringify({type:'object',properties:{payload:{type:'string'}},required:['payload'],additionalProperties:false}));
let job=null,child=null;
function json(res,value,code=200){res.writeHead(code,{'Content-Type':'application/json','Cache-Control':'no-store'});res.end(JSON.stringify(value));}
function cleanString(x,max=12000){if(typeof x!=='string'||x.length>max)throw Error('Please use text within the field limit.');return x;}
function publicJob(){return job?{id:job.id,status:job.status,step:job.step,events:job.events,error:job.error,startedAt:job.startedAt}:null;}
function event(text){job.events.push({at:new Date().toISOString(),text});}
async function runStep(step,live,selected){
 if(job.cancelRequested)throw Error('Run cancelled.');
 job.step=step;event(({buyer:'Reading the business brief',research:live?'Searching public company sources':'Qualifying the source packet',writer:'Preparing outreach for review',analyst:'Checking real outcomes',experiment:'Designing two buyer hypotheses'})[step]);
 const out=path.join(root,'runtime',job.id+'-'+step+'.json');
 const snapshot=structuredClone(state);if(selected)snapshot.selectedProspect=selected;
 await new Promise((resolve,reject)=>{
  const args=['exec','--ephemeral','--skip-git-repo-check','--sandbox','read-only','--model','gpt-6-astra','--json','--output-schema',schema,'-o',out,'-C',path.join(root,'runtime')];
  if(step==='research'&&live)args.push('-c','web_search="live"');args.push('-');
  const proc=spawn(process.env.CODEX_BIN||'/Applications/ChatGPT.app/Contents/Resources/codex',args,{cwd:root,stdio:['pipe','pipe','pipe']});child=proc;
  let buf='';let err='';let timedOut=false;const timer=setTimeout(()=>{timedOut=true;proc.kill('SIGTERM');},300000);
  proc.stdout.on('data',b=>{buf+=b.toString();let i;while((i=buf.indexOf('\n'))>=0){const line=buf.slice(0,i);buf=buf.slice(i+1);try{const e=JSON.parse(line);if(e.type==='item.completed'&&e.item?.type==='web_search')event('Checked a public web source');if(e.type==='turn.failed')err=e.error?.message||'Astra could not complete this run.';}catch{}}});
  proc.stderr.on('data',b=>{err=(err+b.toString()).slice(-3000);});
  proc.on('error',e=>{clearTimeout(timer);reject(e)});
  proc.on('close',code=>{clearTimeout(timer);if(child===proc)child=null;if(code===0&&!timedOut)resolve();else reject(Error(job.cancelRequested?'Run cancelled.':timedOut?'This run exceeded five minutes. Retry a smaller source batch.':'Codex could not complete this run. Check your Codex sign-in and usage, then retry.'));});
  proc.stdin.end(promptFor(step,snapshot,live));
 });
 if(job.cancelRequested)throw Error('Run cancelled.');
 const value=parsePayload(await readFile(out,'utf8'),step);if(job.cancelRequested)throw Error('Run cancelled.');
 if(step==='experiment'){state.analysis=null;state.experiment={...value,id:randomUUID(),createdAt:new Date().toISOString(),sampleSize:3};}
 if(step==='buyer'){state.profile=value;state.profileRevision++;}
 if(step==='research'){
  // Keep stable IDs across re-research so saved decisions and drafts stay attached.
  value.prospects=value.prospects.map(p=>{const old=state.prospects.find(q=>sameProspect(q,p));const frozen=old&&(state.gmail.links[old.id]||state.outcomes.some(o=>o.prospectId===old.id&&o.status!=='not-contacted'));return {...p,id:old?.id||randomUUID(),segment:frozen?old.segment:state.experiment&&['A','B'].includes(p.segment)?p.segment:'',experimentId:frozen?old.experimentId:state.experiment?.id||''};});
  const fresh=new Set(value.prospects.map(p=>p.id));
  state.prospects=[...value.prospects,...state.prospects.filter(p=>!fresh.has(p.id))];state.researchNotes=value.notes;state.drafts=state.drafts.map(d=>({...d,approved:false}));
 }
 if(step==='writer'){for(const d of value.drafts)if(!state.prospects.some(p=>p.id===d.prospectId))throw Error('Draft references an unknown prospect.');}
 if(step==='writer')for(const d of value.drafts){if(['replied','qualified','meeting','opted-out'].includes(state.outcomes.find(o=>o.prospectId===d.prospectId)?.status)||state.decisions[d.prospectId]==='rejected')continue;const i=state.drafts.findIndex(x=>x.prospectId===d.prospectId);const entry={...d,recipient:i<0?'':state.drafts[i].recipient||'',approved:false,updatedAt:new Date().toISOString()};if(i<0)state.drafts.push(entry);else state.drafts[i]=entry;}
 if(step==='analyst')state.analysis=value;
 state.runs.unshift({id:job.id+'-'+step,step,at:new Date().toISOString(),model:'gpt-6-astra',profileRevision:state.profileRevision,sourceCount:state.sources.length});state.runs=state.runs.slice(0,60);
 await writeFile(path.join(dataDir,step+'-latest.json'),JSON.stringify(value,null,2));await save();if(job.cancelRequested)throw Error('Run cancelled.');event('Saved '+({buyer:'buyer profile',research:'prospect evidence',writer:'outreach drafts',analyst:'learning brief',experiment:'buyer test plan'})[step]);
}
async function run(steps,live,selected){try{for(const step of steps){if(step==='analyst'&&Object.values(state.gmail.links).some(l=>l.threadId))await syncGmail();await runStep(step,live,selected);if(step==='writer'&&state.gmail.autoDraft){for(const d of state.drafts.filter(d=>(!selected||d.prospectId===selected)&&!state.gmail.links[d.prospectId]&&state.prospects.some(p=>p.id===d.prospectId&&p.fit!=='excluded')&&state.decisions[d.prospectId]!=='rejected'&&!['sent','replied','qualified','meeting','opted-out'].includes(state.outcomes.find(o=>o.prospectId===d.prospectId)?.status)))await createGmail(d.prospectId,'A');}}if(job.cancelRequested)throw Error('Run cancelled.');job.status='done';event('Your workspace is up to date');}catch(e){job.status=job.cancelRequested?'cancelled':'error';job.error=e.message;event(e.message);}}
async function createGmail(id,variant){
 if(job.cancelRequested)throw Error('Run cancelled.');
 const p=state.prospects.find(p=>p.id===id),d=state.drafts.find(d=>d.prospectId===id);
 if(!p||!d)throw Error('Prepare outreach first.');
 if(state.gmail.links[id])throw Error('This prospect already has a Gmail draft or an uncertain attempt. Open Gmail to review it.');
 if(p.fit==='excluded'||state.decisions[id]==='rejected'||['sent','replied','qualified','meeting','opted-out'].includes(state.outcomes.find(o=>o.prospectId===id)?.status))throw Error('This prospect is not eligible for a new cold draft.');
 if(state.experiment&&p.experimentId===state.experiment.id&&p.segment&&variant!=='A')throw Error('Use opening A for both buyer segments so the audience test stays comparable.');
 state.gmail.links[id]={status:'pending',variant,segment:p.segment||'',experimentId:p.experimentId||'',at:new Date().toISOString()};await save();
 job.step='gmail';event('Creating an unsent Gmail draft for '+p.company);
 try{const result=await gmailTask({root,schema,job,event,setChild:p=>child=p,mode:'draft',input:{subject:d.subject,body:d['angle'+variant],recipient:d.recipient||''}});Object.assign(state.gmail.links[id],result,{status:'draft',needsRecipient:!d.recipient});await save();}catch(e){state.gmail.links[id].status='uncertain';await save();throw e;}
}
async function syncGmail(){
 const threads=Object.entries(state.gmail.links).filter(([,l])=>l.threadId).map(([prospectId,l])=>({prospectId,threadId:l.threadId}));if(!threads.length)return;
 job.step='gmail';event('Checking activity in linked Gmail threads');
 const result=await gmailTask({root,schema,job,event,setChild:p=>child=p,mode:'sync',input:{threads}});
 if(job.cancelRequested)throw Error('Run cancelled.');
 for(const t of result.threads){const link=state.gmail.links[t.prospectId];link.status=t.status;link.note=t.note||'';mergeGmailOutcome(state,link,t);}
 state.gmail.lastSync=new Date().toISOString();await save();
}
async function gmailRun(data){try{if(data.action==='sync'){await syncGmail();await runStep('analyst',false);}else await createGmail(data.prospectId,data.variant||'A');job.status='done';}catch(e){job.status=job.cancelRequested?'cancelled':'error';job.error=e.message;event(e.message);}}
const server=http.createServer(async(req,res)=>{try{
 const host=req.headers.host;if(!['127.0.0.1:'+port,'localhost:'+port].includes(host)){return json(res,{error:'Local access only.'},403);}
 const url=new URL(req.url,'http://'+host);
 if(req.method==='GET'&&url.pathname==='/api/state')return json(res,{state,job:publicJob(),model:'gpt-6-astra'});
 if(req.method==='GET'&&url.pathname==='/api/export'){res.writeHead(200,{'Content-Type':'application/json','Content-Disposition':'attachment; filename="prospecting-workspace.json"'});return res.end(JSON.stringify(state,null,2));}
 if(req.method==='POST'){
  if(req.headers.origin&&!['http://127.0.0.1:'+port,'http://localhost:'+port].includes(req.headers.origin))return json(res,{error:'Origin not allowed.'},403);
  if(req.headers['content-type']!=='application/json')return json(res,{error:'JSON requests required.'},415);
  let body='';for await(const b of req){body+=b;if(body.length>500000)throw Error('The import is too large. Use a smaller batch.');}const data=JSON.parse(body||'{}');
  if(url.pathname==='/api/cancel'){if(job?.status==='running'){job.cancelRequested=true;event('Cancelling the current skill…');child?.kill('SIGTERM');}return json(res,{ok:true});}
  if(job?.status==='running')return json(res,{error:'A skill is running. Wait for it to finish or cancel it before editing.'},409);
  if(url.pathname==='/api/gmail'){if(!['draft','sync'].includes(data.action)||!['A','B'].includes(data.variant||'A'))throw Error('Invalid Gmail action.');job={id:randomUUID(),status:'running',step:'gmail',events:[],startedAt:new Date().toISOString()};gmailRun(data);return json(res,{job:publicJob()},202);}
  if(url.pathname==='/api/run'){
   if(data.step==='experiment'&&Object.keys(state.gmail.links).length)throw Error('An audience test is already in progress. Keep its assignments stable while collecting replies.');
   const steps=data.step==='all'?['buyer','research','writer','analyst']:[data.step];if(steps.some(s=>!['buyer','research','writer','analyst','experiment'].includes(s)))throw Error('Unknown skill.');
   if(data.step==='writer'&&!state.prospects.length)throw Error('Run the Prospect Researcher first.');
   job={id:randomUUID(),status:'running',step:steps[0],events:[],startedAt:new Date().toISOString()};run(steps,!!data.live,data.prospectId);return json(res,{job:publicJob()},202);
  }
  const next=structuredClone(state);
  if(url.pathname==='/api/gmail-settings'){next.gmail.autoDraft=!!data.autoDraft;}
  else if(url.pathname==='/api/experiment'){if(!next.experiment)throw Error('Suggest two audiences first.');if(Object.keys(next.gmail.links).length)throw Error('Keep this test stable while collecting replies.');for(const id of ['A','B']){const segment=next.experiment.segments.find(x=>x.id===id);segment.name=cleanString(data[id+'name'],200);segment.criteria=cleanString(data[id+'criteria'],2000);if(!segment.name.trim()||!segment.criteria.trim())throw Error('Both segments need a name and criteria.');}next.experiment.id=randomUUID();next.experiment.createdAt=new Date().toISOString();}
  else if(url.pathname==='/api/brief'){for(const key of Object.keys(next.brief))if(key in data)next.brief[key]=cleanString(data[key]);next.profile=null;next.analysis=null;next.drafts=next.drafts.map(d=>({...d,approved:false}));next.profileRevision++;}
  else if(url.pathname==='/api/decision'){if(!next.prospects.some(p=>p.id===data.id))throw Error('Prospect not found.');if(!['shortlisted','rejected','review'].includes(data.status))throw Error('Invalid decision.');next.decisions[data.id]=data.status;}
  else if(url.pathname==='/api/draft'){
   const d=next.drafts.find(d=>d.prospectId===data.prospectId);if(!d)throw Error('Draft not found.');if('recipient' in data){const recipient=cleanString(data.recipient,254).trim();if(recipient&&!/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(recipient))throw Error('Enter one valid recipient email or leave it empty.');d.recipient=recipient;}for(const k of ['subject','angleA','angleB','followUp'])if(k in data)d[k]=cleanString(data[k]);if(data.approved&&(['replied','qualified','meeting','opted-out'].includes(next.outcomes.find(o=>o.prospectId===data.prospectId)?.status)||next.decisions[data.prospectId]==='rejected'))throw Error('This contact is suppressed from cold outreach.');d.approved=!!data.approved;d.updatedAt=new Date().toISOString();
  }
  else if(url.pathname==='/api/outcome'){
   if(!next.prospects.some(p=>p.id===data.prospectId))throw Error('Prospect not found.');if(!['not-contacted','sent','replied','qualified','meeting','opted-out'].includes(data.status)||!['A','B'].includes(data.variant))throw Error('Choose a valid outcome and variant.');
   const prospect=next.prospects.find(p=>p.id===data.prospectId);if(next.experiment&&prospect.experimentId===next.experiment.id&&prospect.segment&&data.variant!=='A')throw Error('Use opening A for both buyer audiences.');const o={segment:prospect.segment||'',experimentId:prospect.experimentId||'',source:'manual',prospectId:data.prospectId,status:data.status,variant:data.variant,note:cleanString(data.note||'',2000),at:new Date().toISOString()};const i=next.outcomes.findIndex(x=>x.prospectId===o.prospectId);if(i<0)next.outcomes.push(o);else next.outcomes[i]=o;next.analysis=null;if(['replied','qualified','meeting','opted-out'].includes(o.status))next.drafts=next.drafts.map(d=>d.prospectId===o.prospectId?{...d,approved:false}:d);
  }
  else if(url.pathname==='/api/sources'){
   if(!Array.isArray(data.sources)||data.sources.length>50)throw Error('Import up to 50 sources at a time.');
   for(const raw of data.sources){const source={};for(const k of ['company','location','sector','title','date','url','evidence','signal'])source[k]=cleanString(raw[k]||'',5000);if(!source.company||!source.evidence||!/^https:\/\//.test(source.url))throw Error('Each source needs a company, evidence and HTTPS URL.');source.id=randomUUID();source.importedAt=new Date().toISOString().slice(0,10);const i=next.sources.findIndex(s=>s.url===source.url);if(i<0)next.sources.push(source);else next.sources[i]=source;}
  }
  else return json(res,{error:'Action not found.'},404);
  state=next;
  await save();return json(res,{ok:true,state});
 }
 const files={'/':'index.html','/app.js':'app.js','/style.css':'style.css'};const f=files[url.pathname];if(!f)return json(res,{error:'Not found.'},404);
 res.writeHead(200,{'Content-Type':f.endsWith('.js')?'text/javascript':f.endsWith('.css')?'text/css':'text/html','Cache-Control':'no-store','Content-Security-Policy':"default-src 'self'; style-src 'self'; script-src 'self'; img-src 'self' data:; connect-src 'self'; base-uri 'none'; frame-ancestors 'none'"});res.end(await readFile(path.join(root,'public',f)));
 }catch(e){json(res,{error:e.message},400);}});
server.listen(port,'127.0.0.1',()=>console.log('Prospecting Desk: http://127.0.0.1:'+port));
