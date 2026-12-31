import {NextRequest,NextResponse} from 'next/server';
import {looksLikeBot,visitorOf} from '../../../lib/security/bot-guard';
import {readDemoRequest} from '../../../lib/security/demo-request';
import {createLimiter} from '../../../lib/support/visitor-limit';

// Make.com webhook — "Makeasy Live Demo — Pulse & Spark samples for website"
const MAKE_HOOK='https://hook.eu1.make.com/8sat8vxbx938tjsgr96sesuw8qucthxd';
// Keep the demo key server-side so it is never exposed to the browser
const DEMO_KEY=process.env.MAKEASY_DEMO_KEY;
// A light brake per visitor IP on top of Make's 2-per-email daily cap. Shared offices still get room.
const mayRun=createLimiter(6);
// Nobody can type a topic and an email in under two seconds.
const MIN_FORM_MS=2000;

const fail=(reason:string,message:string,status:number)=>NextResponse.json({ok:false,reason,message},{status});

export async function POST(req:NextRequest){
 if(!DEMO_KEY){
  console.error('MAKEASY_DEMO_KEY is not set');
  return fail('unavailable','The live demo is unavailable right now. Please contact us for a sample.',503);
 }
 let body:Record<string,unknown>;
 try{
  body=await req.json();
  if(typeof body!=='object'||body===null||Array.isArray(body))throw new Error('Not an object');
 }catch{
  return fail('bad_request','That request could not be read.',400);
 }
 if(looksLikeBot(body,MIN_FORM_MS))return fail('bad_request','Please try again.',400);
 const demo=readDemoRequest(body);
 if(!demo)return fail('bad_request','Please add a topic and a valid email address.',400);
 if(!mayRun(visitorOf(req.headers.get('x-forwarded-for'))))
  return fail('limit','You have used today’s free demo samples. Book a call to see more.',429);
 try{
  const res=await fetch(MAKE_HOOK,{
   method:'POST',
   headers:{'Content-Type':'application/json'},
   body:JSON.stringify({...demo,demo_key:DEMO_KEY}),
   signal:AbortSignal.timeout(65000),
  });
  const data=await res.json();
  return NextResponse.json(data,{status:200});
 }catch(err:unknown){
  const isTimeout=err instanceof Error&&err.name==='TimeoutError';
  return fail('server_error',isTimeout?'The demo took too long to respond. Please try again.':'Something went wrong. Please try again.',500);
 }
}
