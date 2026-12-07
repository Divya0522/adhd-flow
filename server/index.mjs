import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {resolve,extname,sep} from 'node:path';
import {timingSafeEqual} from 'node:crypto';
import {Engine} from './engine.mjs';
const token=process.env.ADHD_FLOW_API_TOKEN||'';
if(token.length<32||token.startsWith('replace-with-'))throw new Error('Set ADHD_FLOW_API_TOKEN to a random secret of at least 32 characters');
const agents=JSON.parse(process.env.AGENTS_JSON||'[]');
if(!Array.isArray(agents))throw new Error('AGENTS_JSON must be an array');
const ids=new Set();for(const agent of agents){if(!agent.id||!agent.name||ids.has(agent.id))throw new Error('Each agent needs a unique id and name');ids.add(agent.id);const u=new URL(agent.url);if(u.username||u.password)throw new Error('Use agent.token instead of credentials in URLs');if(u.protocol!=='https:'&&!(process.env.ALLOW_LOCAL_AGENT==='true'&&u.protocol==='http:'&&['localhost','127.0.0.1','[::1]'].includes(u.hostname)))throw new Error('Agent endpoints must use HTTPS (or explicitly allowed loopback HTTP)')}
const telegram=process.env.TELEGRAM_BOT_TOKEN&&process.env.TELEGRAM_CHAT_ID?{token:process.env.TELEGRAM_BOT_TOKEN,chatId:process.env.TELEGRAM_CHAT_ID}:null;
const engine=await new Engine({file:resolve(process.env.DATA_DIR||'data','automation.json'),agents,telegram}).init();
const root=fileURLToPath(new URL('../dist/',import.meta.url));
const mime={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.mjs':'text/javascript; charset=utf-8','.js':'text/javascript; charset=utf-8','.svg':'image/svg+xml'};
function authorized(req){const supplied=Buffer.from((req.headers.authorization||'').replace(/^Bearer /,'')),expected=Buffer.from(token);return supplied.length===expected.length&&timingSafeEqual(supplied,expected)}
function reply(res,status,body){res.writeHead(status,{'Content-Type':'application/json','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});res.end(JSON.stringify(body))}
async function body(req){let bytes=0;const chunks=[];for await(const chunk of req){bytes+=chunk.length;if(bytes>20000)throw new Error('Request too large');chunks.push(chunk)}return JSON.parse(Buffer.concat(chunks).toString()||'{}')}
const server=createServer(async(req,res)=>{const path=new URL(req.url,'http://localhost').pathname;try{
 if(path.startsWith('/api/')){
  if(!authorized(req))return reply(res,401,{error:'Connection key is missing or incorrect'});
  if(req.method==='GET'&&path==='/api/status')return reply(res,200,{telegramConfigured:!!telegram,agents:agents.map(({id,name,capabilities=[]})=>({id,name,capabilities})),reminders:engine.db.reminders.slice(-100),jobs:engine.db.jobs.slice(-100)});
  if(req.method==='POST'&&path==='/api/reminders')return reply(res,201,await engine.reminder(await body(req)));
  if(req.method==='DELETE'&&path.startsWith('/api/reminders/'))return reply(res,200,await engine.cancelReminder(decodeURIComponent(path.split('/').pop())));
  if(req.method==='POST'&&path==='/api/jobs')return reply(res,201,await engine.job(await body(req)));
  return reply(res,404,{error:'API route not found'});
 }
 if(!['GET','HEAD'].includes(req.method))return reply(res,405,{error:'Method not allowed'});
 const file=resolve(root,'.'+(path==='/'?'/index.html':decodeURIComponent(path)));if(!file.startsWith(root.endsWith(sep)?root:root+sep))return reply(res,403,{error:'Forbidden'});
 const content=await readFile(file);res.writeHead(200,{'Content-Type':mime[extname(file)]||'application/octet-stream','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});res.end(req.method==='HEAD'?undefined:content);
 }catch(e){return reply(res,e.code==='ENOENT'?404:400,{error:e.code==='ENOENT'?'Not found':e.message})}});
server.listen(Number(process.env.PORT||3000),process.env.HOST||'127.0.0.1',()=>console.log('ADHD Flow server ready on port '+server.address().port));
const interval=setInterval(()=>engine.tick().catch(()=>console.error('Scheduler storage failure; inspect disk health.')),5000);
async function stop(){clearInterval(interval);server.close();await engine.writes;process.exit()}
process.on('SIGTERM',stop);process.on('SIGINT',stop);
