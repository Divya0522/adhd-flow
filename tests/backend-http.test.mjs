import test from 'node:test';
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {spawn} from 'node:child_process';
import {once} from 'node:events';
import {mkdtemp,rm} from 'node:fs/promises';
import {join} from 'node:path';
import {tmpdir} from 'node:os';
import {fileURLToPath} from 'node:url';
import {randomBytes} from 'node:crypto';
test('HTTP backend authenticates requests, hides secrets and runs a fake agent', {timeout:15000},async t=>{
 const directory=await mkdtemp(join(tmpdir(),'adhd-flow-http-'));const calls=[];
 const adapter=createServer(async(req,res)=>{let text='';for await(const chunk of req)text+=chunk;calls.push(JSON.parse(text));res.writeHead(200,{'Content-Type':'application/json'});res.end(JSON.stringify({status:'completed',result:'Test draft, not sent anywhere'}))});adapter.listen(0,'127.0.0.1');await once(adapter,'listening');
 const token=randomBytes(32).toString('hex');
 const child=spawn(process.execPath,['server/index.mjs'],{cwd:fileURLToPath(new URL('../',import.meta.url)),env:{...process.env,ADHD_FLOW_API_TOKEN:token,PORT:'0',HOST:'127.0.0.1',DATA_DIR:directory,TELEGRAM_BOT_TOKEN:'',TELEGRAM_CHAT_ID:'',ALLOW_LOCAL_AGENT:'true',AGENTS_JSON:JSON.stringify([{id:'mock',name:'Test adapter',url:'http://127.0.0.1:'+adapter.address().port,token:'fake-adapter-token'}])},stdio:['ignore','pipe','pipe']});
 t.after(async()=>{if(child.exitCode===null){child.kill();await once(child,'exit')}adapter.close();await rm(directory,{recursive:true,force:true})});
 const port=await new Promise((resolve,reject)=>{let text='';child.stdout.on('data',chunk=>{text+=chunk;const found=text.match(/ready on port (\d+)/);if(found)resolve(Number(found[1]))});child.once('exit',code=>reject(new Error('Server exited before listening: '+code)))});
 const base='http://127.0.0.1:'+port;const headers={Authorization:'Bearer '+token,'Content-Type':'application/json'};
 assert.equal((await fetch(base+'/api/status')).status,401);
 assert.equal((await fetch(base+'/.env')).status,404);
 const statusText=await(await fetch(base+'/api/status',{headers})).text();assert.ok(!statusText.includes('fake-adapter-token'));assert.ok(!statusText.includes(token));
 const rejected=await fetch(base+'/api/jobs',{method:'POST',headers,body:JSON.stringify({key:'unsafe',agentId:'mock',title:'Send money',auto:true})});assert.equal(rejected.status,400);
 const accepted=await fetch(base+'/api/jobs',{method:'POST',headers,body:JSON.stringify({key:'good',agentId:'mock',title:'Draft a friendly reply',auto:true})});assert.equal(accepted.status,201);
 let completed=false;for(let i=0;i<70;i++){const status=await(await fetch(base+'/api/status',{headers})).json();if(status.jobs[0]?.status==='completed'){completed=true;break}await new Promise(resolve=>setTimeout(resolve,100))}
 assert.equal(completed,true);assert.equal(calls.length,1);assert.equal(calls[0].policy.external_actions,false);
});
