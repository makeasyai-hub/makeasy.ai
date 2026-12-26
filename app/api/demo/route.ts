import {NextRequest,NextResponse} from 'next/server';

// Make.com webhook — "Makeasy Live Demo — Pulse & Spark samples for website"
const MAKE_HOOK='https://hook.eu1.make.com/8sat8vxbx938tjsgr96sesuw8qucthxd';
// Keep the demo key server-side so it is never exposed to the browser
const DEMO_KEY=process.env.MAKEASY_DEMO_KEY;

export async function POST(req:NextRequest){
 if(!DEMO_KEY){
  console.error('MAKEASY_DEMO_KEY is not set');
  return NextResponse.json(
   {ok:false,reason:'unavailable',message:'The live demo is unavailable right now. Please contact us for a sample.'},
   {status:503}
  );
 }
 try{
  const body=await req.json();
  const res=await fetch(MAKE_HOOK,{
   method:'POST',
   headers:{'Content-Type':'application/json'},
   body:JSON.stringify({...body,demo_key:DEMO_KEY}),
   signal:AbortSignal.timeout(65000),
  });
  const data=await res.json();
  return NextResponse.json(data,{status:200});
 }catch(err:unknown){
  const isTimeout=err instanceof Error&&err.name==='TimeoutError';
  return NextResponse.json(
   {ok:false,reason:'server_error',message:isTimeout?'The demo took too long to respond. Please try again.':'Something went wrong. Please try again.'},
   {status:500}
  );
 }
}
