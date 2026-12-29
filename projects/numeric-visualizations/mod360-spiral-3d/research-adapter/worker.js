/**
 * MOD360 Live Research Adapter — v1
 * Providers: OpenAlex, Crossref, arXiv, GitHub repositories.
 * Optional general-web provider: Brave Search (BRAVE_SEARCH_API_KEY secret).
 * No browser credentials. Public scholarly endpoints are queried server-side.
 */
const ALLOWED_ORIGINS = new Set([
  "https://jlgutierrezp-os.github.io",
  "http://localhost:8000",
  "http://127.0.0.1:8000"
]);
const MAX_QUERY = 300;
const MAX_RESULTS = 13;
const CACHE_TTL = 300;

function cors(origin) {
  const allowed = ALLOWED_ORIGINS.has(origin) ? origin : "https://jlgutierrezp-os.github.io";
  return {
    "Access-Control-Allow-Origin": allowed,
    "Access-Control-Allow-Methods": "GET,POST,OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Vary": "Origin"
  };
}
function json(data, status=200, origin="") {
  return new Response(JSON.stringify(data), {
    status, headers: { "Content-Type":"application/json; charset=utf-8", "Cache-Control":"no-store", ...cors(origin) }
  });
}
function clean(s="") { return String(s).replace(/<[^>]*>/g," ").replace(/\s+/g," ").trim(); }
function canonical(u) {
  try { const x=new URL(u); x.hash=""; ["utm_source","utm_medium","utm_campaign","ref","source"].forEach(k=>x.searchParams.delete(k)); return x.toString(); }
  catch { return u; }
}
function abstractFromInvertedIndex(index) {
  if (!index || typeof index!=="object") return "";
  const words=[];
  for (const [word,positions] of Object.entries(index)) for (const p of positions) words[p]=word;
  return words.filter(Boolean).join(" ").slice(0,5000);
}
function record({id,title,url,abstract="",year=null,authors=[],provider,type="paper",language=null,stars=null}) {
  return {
    external_id:String(id||url), title:clean(title)||"Untitled resource", url:canonical(url),
    abstract:clean(abstract).slice(0,5000), year, authors:authors.slice(0,8).map(clean),
    provider, resource_type:type, language, stars
  };
}
async function timed(url, init={}) {
  const response=await fetch(url,{...init,signal:AbortSignal.timeout(9000),redirect:"error"});
  if(!response.ok) throw new Error("provider_http_"+response.status);
  return response;
}
async function openAlex(q,n) {
  const u=new URL("https://api.openalex.org/works");
  u.searchParams.set("search",q); u.searchParams.set("per-page",String(n)); u.searchParams.set("select","id,doi,title,publication_year,authorships,abstract_inverted_index,primary_location");
  const d=await (await timed(u)).json();
  return (d.results||[]).map(x=>record({
    id:x.id,title:x.title,url:x.doi||x.primary_location?.landing_page_url||x.id,
    abstract:abstractFromInvertedIndex(x.abstract_inverted_index),year:x.publication_year,
    authors:(x.authorships||[]).map(a=>a.author?.display_name).filter(Boolean),
    provider:"OpenAlex",type:"paper"
  }));
}
async function crossref(q,n) {
  const u=new URL("https://api.crossref.org/works"); u.searchParams.set("query",q); u.searchParams.set("rows",String(n));
  const d=await (await timed(u,{headers:{"User-Agent":"MOD360-Research/1.0 (mailto:research@example.invalid)"}})).json();
  return (d.message?.items||[]).map(x=>record({
    id:x.DOI||x.URL,title:(x.title||[])[0],url:x.URL||("https://doi.org/"+x.DOI),
    abstract:x.abstract||"",year:x.published?.["date-parts"]?.[0]?.[0]||x.created?.["date-parts"]?.[0]?.[0],
    authors:(x.author||[]).map(a=>[a.given,a.family].filter(Boolean).join(" ")),
    provider:"Crossref",type:"paper"
  }));
}
async function arxiv(q,n) {
  const u=new URL("https://export.arxiv.org/api/query"); u.searchParams.set("search_query","all:"+q.replace(/[^\p{L}\p{N}\s-]/gu," ")); u.searchParams.set("start","0"); u.searchParams.set("max_results",String(n));
  const xml=await (await timed(u)).text();
  const entries=[...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].map(m=>m[1]);
  const tag=(s,t)=>clean((s.match(new RegExp("<"+t+">([\\s\\S]*?)</"+t+">"))||[])[1]||"");
  return entries.map(e=>{
    const id=tag(e,"id"),title=tag(e,"title"),summary=tag(e,"summary"),authors=[...e.matchAll(/<author>\s*<name>([\s\S]*?)<\/name>\s*<\/author>/g)].map(m=>clean(m[1]));
    return record({id,title,url:id,abstract:summary,authors,year:(id.match(/\/(\d{4})\./)||[])[1]||null,provider:"arXiv",type:"preprint"});
  });
}
async function github(q,n) {
  const u=new URL("https://api.github.com/search/repositories"); u.searchParams.set("q",q); u.searchParams.set("sort","stars"); u.searchParams.set("per_page",String(n));
  const d=await (await timed(u,{headers:{"Accept":"application/vnd.github+json","User-Agent":"MOD360-Research-Adapter"}})).json();
  return (d.items||[]).map(x=>record({
    id:x.full_name,title:x.full_name,url:x.html_url,abstract:x.description||"",
    year:x.created_at?.slice(0,4),provider:"GitHub",type:"software",
    language:x.language,stars:x.stargazers_count
  }));
}
async function brave(q,n,env) {
  if(!env.BRAVE_SEARCH_API_KEY) throw new Error("secret_not_configured");
  const u=new URL("https://api.search.brave.com/res/v1/web/search"); u.searchParams.set("q",q); u.searchParams.set("count",String(n));
  const d=await (await timed(u,{headers:{"X-Subscription-Token":env.BRAVE_SEARCH_API_KEY,"Accept":"application/json"}})).json();
  return (d.web?.results||[]).map(x=>record({
    id:x.url,title:x.title,url:x.url,abstract:x.description||"",provider:"Brave Search",type:"web"
  }));
}
export default {
  async fetch(request,env,ctx) {
    const origin=request.headers.get("Origin")||"";
    if(request.method==="OPTIONS") return new Response(null,{status:204,headers:cors(origin)});
    const url=new URL(request.url);
    if(url.pathname==="/health") return json({ok:true,service:"mod360-live-research-adapter",version:"1.0.0",providers:["OpenAlex","Crossref","arXiv","GitHub",...(env.BRAVE_SEARCH_API_KEY?["Brave Search"]:[])]},200,origin);
    if(url.pathname!=="/api/search" || request.method!=="GET") return json({error:"not_found"},404,origin);
    const q=(url.searchParams.get("q")||"").trim();
    if(q.length<3 || q.length>MAX_QUERY) return json({error:"query_length",min:3,max:MAX_QUERY},400,origin);
    const limit=Math.max(1,Math.min(MAX_RESULTS,Number(url.searchParams.get("limit")||MAX_RESULTS)));
    const mode=url.searchParams.get("mode")||"all";
    const cacheKey=new Request(url.toString(),{method:"GET"});
    const cached=await caches.default.match(cacheKey);
    if(cached) return new Response(cached.body,{status:200,headers:{...Object.fromEntries(cached.headers),...cors(origin)}});
    const tasks=[];
    if(mode==="all"||mode==="papers") tasks.push(["OpenAlex",openAlex(q,limit),true],["Crossref",crossref(q,limit),true],["arXiv",arxiv(q,limit),true]);
    if(mode==="all"||mode==="software") tasks.push(["GitHub",github(q,limit),true]);
    if(mode==="all"||mode==="web") tasks.push(["Brave Search",brave(q,limit,env),false]);
    const settled=await Promise.all(tasks.map(async ([name,p,required])=>{
      try{return {name,items:await p,error:null};}
      catch(e){return {name,items:[],error:String(e?.message||e),required};}
    }));
    const seen=new Set(),items=[];
    for(const p of settled) for(const item of p.items) {
      const key=canonical(item.url).toLowerCase();
      if(!key||seen.has(key)) continue; seen.add(key); items.push(item);
    }
    items.sort((a,b)=>(Number(b.year)||0)-(Number(a.year)||0));
    const body={schema:"MOD360-SEARCH-1.0",query:q,generated_at:new Date().toISOString(),count:Math.min(limit,items.length),limit,items:items.slice(0,limit),providers:settled.map(p=>({name:p.name,count:p.items.length,error:p.error}))};
    const response=json(body,200,origin);
    ctx.waitUntil(caches.default.put(cacheKey,new Response(JSON.stringify(body),{headers:{"Content-Type":"application/json","Cache-Control":"public, max-age="+CACHE_TTL}})));
    return response;
  }
};
