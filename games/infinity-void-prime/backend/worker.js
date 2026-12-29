const ORIGIN = "https://jlgutierrezp-os.github.io";
const COOKIE = "ivp_github_session";
const STATE = "ivp_oauth_state";
const LOG_PATH = "games/infinity-void-prime/data/prime-verification-log.csv";
const HEADERS = ["event_id","timestamp","contributor","pilot_alias","level","family","number","status","factor","source","algorithm","algorithm_version","score"];
const cors = origin => ({
  "Access-Control-Allow-Origin": origin === ORIGIN ? ORIGIN : ORIGIN,
  "Access-Control-Allow-Credentials": "true",
  "Access-Control-Allow-Methods": "GET,POST,OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Vary": "Origin"
});
const json = (body,status=200,origin=ORIGIN) => new Response(JSON.stringify(body),{status,headers:{"Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store",...cors(origin)}});
const cookie = (name,value,opts={}) => name+"="+encodeURIComponent(value)+"; Path=/; Secure; HttpOnly; SameSite="+(opts.sameSite||"None")+(opts.maxAge!==undefined?"; Max-Age="+opts.maxAge:"");
function b64(bytes){let s="";for(const b of bytes)s+=String.fromCharCode(b);return btoa(s)}
function modPow(a,e,m){let r=1n;a%=m;while(e>0n){if(e&1n)r=r*a%m;a=a*a%m;e>>=1n}return r}
function exactPrime(n){if(!Number.isSafeInteger(n)||n<2)return {status:"invalid",factor:null};if(n>1e12)return {status:"pending",factor:null};const x=BigInt(n);if(x===2n)return {status:"prime",factor:null};if(x%2n===0n)return {status:"composite",factor:2};let d=x-1n,s=0;while(d%2n===0n){d/=2n;s++}const bases=[2n,325n,9375n,28178n,450775n,9780504n,1795265022n];for(let a of bases){if(a%x===0n)continue;let z=modPow(a,d,x);if(z===1n||z===x-1n)continue;let witness=true;for(let r=1;r<s;r++){z=z*z%x;if(z===x-1n){witness=false;break}}if(witness)return {status:"composite",factor:null}}return {status:"prime",factor:null}}
function csvCell(v){const s=String(v??"");return /[",\n\r]/.test(s)?'"'+s.replace(/"/g,'""')+'"':s}
function parseCSVLine(line){const out=[];let s="",q=false;for(let i=0;i<line.length;i++){const c=line[i];if(c==='"'&&q&&line[i+1]==='"'){s+='"';i++}else if(c==='"')q=!q;else if(c===','&&!q){out.push(s);s=""}else s+=c}out.push(s);return out}
async function gh(path,env,init={}){const r=await fetch("https://api.github.com"+path,{...init,headers:{Authorization:"Bearer "+env.GITHUB_CONTENTS_TOKEN,Accept:"application/vnd.github+json","X-GitHub-Api-Version":"2022-11-28","User-Agent":"Infinity-Void-Prime-Log-Receiver",...(init.headers||{})}});if(!r.ok)throw new Error("github_http_"+r.status);return r.status===204?null:r.json()}
async function userFromCookie(request,env){const token=(request.headers.get("Cookie")||"").split(";").map(x=>x.trim()).find(x=>x.startsWith(COOKIE+"="))?.slice(COOKIE.length+1);if(!token)return null;const access=decodeURIComponent(token);const r=await fetch("https://api.github.com/user",{headers:{Authorization:"Bearer "+access,Accept:"application/vnd.github+json","User-Agent":"Infinity-Void-Prime"}});if(!r.ok)return null;const u=await r.json();return {login:u.login,id:u.id}}
export default {async fetch(request,env){
 const url=new URL(request.url),origin=request.headers.get("Origin")||ORIGIN;
 if(request.method==="OPTIONS")return new Response(null,{status:204,headers:cors(origin)});
 if(!env.GITHUB_CLIENT_ID||!env.GITHUB_CLIENT_SECRET||!env.GITHUB_CONTENTS_TOKEN||!env.FRONTEND_URL)return json({error:"service_not_configured",message:"Configure OAuth and GitHub repository secrets."},503,origin);
 if(url.pathname==="/auth/github/start"&&request.method==="GET"){
   const state=crypto.randomUUID(),u=new URL("https://github.com/login/oauth/authorize");u.searchParams.set("client_id",env.GITHUB_CLIENT_ID);u.searchParams.set("redirect_uri",url.origin+"/auth/github/callback");u.searchParams.set("scope","read:user");u.searchParams.set("state",state);
   return new Response(null,{status:302,headers:{Location:u.toString(),"Set-Cookie":cookie(STATE,state,{sameSite:"Lax",maxAge:600})}});
 }
 if(url.pathname==="/auth/github/callback"&&request.method==="GET"){
   const state=(request.headers.get("Cookie")||"").split(";").map(x=>x.trim()).find(x=>x.startsWith(STATE+"="))?.slice(STATE.length+1);
   if(!url.searchParams.get("code")||!state||decodeURIComponent(state)!==url.searchParams.get("state"))return new Response("OAuth state mismatch",{status:400});
   const tokenRes=await fetch("https://github.com/login/oauth/access_token",{method:"POST",headers:{Accept:"application/json","Content-Type":"application/json"},body:JSON.stringify({client_id:env.GITHUB_CLIENT_ID,client_secret:env.GITHUB_CLIENT_SECRET,code:url.searchParams.get("code"),state:url.searchParams.get("state")})});
   const token=await tokenRes.json();if(!token.access_token)return new Response("GitHub authorization failed",{status:401});
   const headers=new Headers({Location:env.FRONTEND_URL+"?github=connected"});headers.append("Set-Cookie",cookie(COOKIE,token.access_token,{maxAge:28800}));headers.append("Set-Cookie",cookie(STATE,"",{sameSite:"Lax",maxAge:0}));return new Response(null,{status:302,headers});
 }
 if(url.pathname==="/auth/logout"&&request.method==="POST")return new Response(JSON.stringify({ok:true}),{headers:{"Content-Type":"application/json","Set-Cookie":cookie(COOKIE,"",{maxAge:0}),...cors(origin)}});
 if(url.pathname==="/api/me"&&request.method==="GET"){const u=await userFromCookie(request,env);return json(u?{authenticated:true,login:u.login}:{authenticated:false},u?200:401,origin)}
 if(url.pathname==="/api/logs"&&request.method==="POST"){
   const user=await userFromCookie(request,env);if(!user)return json({error:"authentication_required"},401,origin);
   const body=await request.json().catch(()=>null),events=body?.events;if(!Array.isArray(events)||events.length>100)return json({error:"invalid_batch"},400,origin);
   const repo=env.GITHUB_REPOSITORY||"jlgutierrezp-Os/chronorift-playable",branch=env.GITHUB_BRANCH||"main";
   const endpoint="/repos/"+repo+"/contents/"+LOG_PATH;
   const current=await gh(endpoint+"?ref="+encodeURIComponent(branch),env);const decoded=atob(current.content.replace(/\n/g,""));const bytes=Uint8Array.from(decoded,c=>c.charCodeAt(0));const existing=new TextDecoder().decode(bytes);const lines=existing.trimEnd().split(/\r?\n/);const seen=new Set(lines.slice(1).map(parseCSVLine).map(x=>x[0]));let added=0;
   for(const e of events){if(!e||typeof e.event_id!=="string"||!Number.isSafeInteger(Number(e.number))||!["prime","composite","invalid","pending"].includes(e.status))continue;if(seen.has(e.event_id))continue;const check=exactPrime(Number(e.number));if(check.status!==e.status)continue;if(e.status==="composite"&&e.factor&&Number(e.number)%Number(e.factor)!==0)continue;
     const row={...e,contributor:user.login};lines.push(HEADERS.map(k=>csvCell(row[k])).join(","));seen.add(e.event_id);added++}
   if(!added)return json({ok:true,added:0,total:seen.size,duplicate_only:true},200,origin);
   const content=lines.join("\n")+"\n";const put=await gh(endpoint,env,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({message:"chore(ivp): append verified prime log batch",branch,sha:current.sha,content:b64(new TextEncoder().encode(content))})});
   return json({ok:true,added,total:seen.size,commit:put.commit?.sha||null},200,origin);
 }
 return json({error:"not_found"},404,origin);
}};
