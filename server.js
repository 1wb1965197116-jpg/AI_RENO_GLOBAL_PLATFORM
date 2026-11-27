"use strict";
const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const PORT = Number(process.env.PORT || 3000);
const ROOT = __dirname;
const PUBLIC = path.join(ROOT, "public");

const modules = [
  {id:"owner-finance",name:"Owner Finance AI Pro Max Plus",category:"Real Estate & Investing",repo:"OWNER-FINANCE-AI-PRO-MAX-PLUS",url:"https://owner-finance-ai-pro-max-plus.onrender.com",deployed:true,description:"Owner-finance deal analysis and investment workflow."},
  {id:"travel-hunter",name:"AI Travel Hunter Pro",category:"Travel",repo:"AI-Travel-Hunter-Pro",url:"https://ai-travel-hunter-pro.onrender.com",deployed:true,description:"Travel discovery and trip planning."},
  {id:"movie-translator",name:"English Movie Translator",category:"Media & Accessibility",repo:"AI-Travel-Hunter-Pro (movie-translator folder)",url:"https://english-movie-translator.onrender.com",deployed:true,description:"Movie audio translation and playback tools; processing needs end-to-end validation."},
  {id:"job-dispatcher",name:"Job Dispatcher",category:"Business & Operations",repo:"job-dispatcher",url:"https://job-dispatcher.onrender.com",deployed:true,description:"Job and task dispatching service."},
  {id:"ai-saas",name:"AI SaaS V5",category:"AI Tools",repo:"AI-SaaS-V5-project",url:"https://ai-saas-v5.onrender.com",deployed:true,description:"AI SaaS interface and API; requires an OpenAI key for live AI responses."},
  {id:"dashboard-platform",name:"AI Dashboard Platform",category:"AI Tools",repo:"ai-dashboard-platform",url:"https://ai-dashboard-platform-lepn.onrender.com",deployed:true,description:"AI dashboard and translation interface."},
  {id:"file-uploader",name:"ChatGPT File Uploader",category:"Files & Documents",repo:"chatgpt-file-uploader",url:"https://chatgpt-file-uploader.onrender.com",deployed:true,description:"Document and image upload utility; storage is temporary unless persistent storage is configured."},
  {id:"frontend-saas",name:"AI Frontend SaaS V5",category:"AI Tools",repo:"AI-frontend-SaaS-V5-poject",url:"https://ai-frontend-saas-v5.onrender.com",deployed:true,description:"AI frontend and prompt interface."},
  {id:"business-os",name:"AI Business OS Platform",category:"Business & Operations",repo:"ai-business-os-platform",url:"https://ai-business-os-platform.onrender.com",deployed:true,description:"Business workflow platform; currently a protected demo workflow."},
  {id:"firewall-v4",name:"AI Firewall V4",category:"Security",repo:"ai-firewall-v4",url:"https://ai-firewall-v4-ku80.onrender.com",deployed:true,description:"Security dashboard and event monitoring."},
  {id:"html-run",name:"HTML Run Plus",category:"Developer Tools",repo:"html-run-plus",url:"https://html-run-plus.onrender.com",deployed:true,description:"HTML and AI-assisted developer utility."},
  {id:"mobile-os",name:"Mobile AI OS",category:"AI Tools",repo:"mobile-ai-os",url:"https://mobile-ai-os-y5ff.onrender.com",deployed:true,description:"Mobile-focused AI interface."},
  {id:"command-center",name:"AI Command Center",category:"Developer Tools",repo:"AI-Command-Center",url:"https://ai-command-center-hqnd.onrender.com",deployed:true,description:"Central AI development and deployment dashboard; external credentials are required for privileged actions."},
  {id:"empire-os",name:"AI Empire OS",category:"Business & Operations",repo:"Bb-general-plus-ai-empire-os",url:"https://ai-empire-os-t9v5.onrender.com",deployed:true,description:"AI project dashboard."},
  {id:"money-system",name:"AI Money System Dashboard",category:"Finance",repo:"AI-Money-System",url:"https://ai-money-system-h8u0.onrender.com",deployed:true,description:"Project dashboard only; it does not generate guaranteed income or move money."},
  {id:"input-firewall",name:"AI Input Firewall",category:"Security",repo:"ai-input-firewall-app",url:"https://ai-input-firewall-app-0q5q.onrender.com",deployed:true,description:"Client-side input hygiene and prompt-injection warning demo, not a security boundary."},
  {id:"my-ai-api",name:"My AI Project API",category:"Developer Tools",repo:"my-ai-project",url:"https://my-ai-project-api.onrender.com",deployed:true,description:"FastAPI project API; requires an OpenAI key and persistent storage configuration."},
  {id:"ai-reno",name:"AI Reno Global Platform",category:"Real Estate & Investing",repo:"AI_RENO_GLOBAL_PLATFORM",url:null,deployed:false,description:"Repository selected as the home of this unified platform."},
  {id:"ai-console",name:"AI Console",category:"Developer Tools",repo:"AI-Console",url:null,deployed:false,description:"Repository inventoried; implementation still needed."},
  {id:"daffodil",name:"Daffodil Website",category:"Websites",repo:"daffodil-website",url:null,deployed:false,description:"Repository inventoried; implementation still needed."},
  {id:"ultimate-commander",name:"Ultimate AI Commander",category:"Developer Tools",repo:"Ultimate_AI_Commander",url:null,deployed:false,description:"Repository inventoried; implementation still needed."},
  {id:"ai-agent-team",name:"AI Agent Team OS",category:"AI Agents",repo:"AI-Agent-Team-OS",url:null,deployed:false,description:"Repository contains a placeholder and needs implementation."},
  {id:"pocket-law",name:"Pocket AI Law Explorers",category:"Research & Legal",repo:"pocketailawexplorers",url:null,deployed:false,description:"Repository inventoried; implementation still needed."},
  {id:"qr-html",name:"QR HTML Plus",category:"Developer Tools",repo:"Qr-html-plus",url:null,deployed:false,description:"Standalone HTML project; integration needs review."},
  {id:"ai-dashboard",name:"AI Dashboard PWA",category:"AI Tools",repo:"ai-dashboard",url:null,deployed:false,description:"Needs real Supabase configuration and row-level security."},
  {id:"ai-backend",name:"AI Backend",category:"AI Infrastructure",repo:"ai-backend",url:null,deployed:false,description:"Backend translation API; environment configuration required."},
  {id:"business-dashboard",name:"AI Business Dashboard",category:"Business & Operations",repo:"AI_Business_Dashboard",url:null,deployed:false,description:"Needs OpenAI and admin credentials; database persistence needs configuration."},
  {id:"my-backend",name:"My Backend",category:"AI Infrastructure",repo:"my-backend",url:null,deployed:false,description:"Repository inventoried; integration needs review."},
  {id:"multi-ai-deploy",name:"Multi AI Deploy",category:"Developer Tools",repo:"multi-ai-deploy",url:null,deployed:false,description:"Deployment integration intentionally disabled pending secure implementation."},
  {id:"master-control",name:"AI Master Control V7",category:"Developer Tools",repo:"ai-master-control-v7",url:null,deployed:false,description:"Admin-protected control plane; requires secure environment configuration."},
  {id:"bb-ai-core",name:"BB AI Core",category:"AI Infrastructure",repo:"bb-ai-core",url:null,deployed:false,description:"Core service; requires database, AI and payment credentials."},
  {id:"env-manager",name:"AI Env V36",category:"Security & Infrastructure",repo:"ai-env-v36",url:null,deployed:false,description:"Encrypted environment manager; requires MongoDB and encryption/auth secrets."},
  {id:"devops-final",name:"AI DevOps Final",category:"Developer Tools",repo:"ai-devops-final",url:null,deployed:false,description:"Admin-protected DevOps project; requires database and admin credentials."},
  {id:"movie-translator-repo",name:"English Movie Translator Source",category:"Media & Accessibility",repo:"english-movie-translator",url:null,deployed:false,description:"Separate source repository; the currently deployed translator is built from the movie-translator folder in AI-Travel-Hunter-Pro."}
];

const mime = {".html":"text/html; charset=utf-8",".css":"text/css; charset=utf-8",".js":"text/javascript; charset=utf-8",".json":"application/json; charset=utf-8",".ico":"image/x-icon"};
const rate = new Map();
function send(res, code, data, type="application/json; charset=utf-8") {
  res.writeHead(code, {"content-type":type,"x-content-type-options":"nosniff","referrer-policy":"strict-origin-when-cross-origin","cache-control":"no-store"});
  res.end(type.startsWith("application/json") ? JSON.stringify(data) : data);
}
function limited(ip) {
  const now=Date.now(), item=rate.get(ip);
  if(!item || now-item.start>60000){rate.set(ip,{start:now,count:1});return false;}
  item.count++; return item.count>3;
}
async function testModule(m) {
  const started=Date.now();
  const controller=new AbortController();
  const timer=setTimeout(()=>controller.abort(),9000);
  try {
    const response=await fetch(m.url,{method:"GET",redirect:"follow",signal:controller.signal,headers:{"user-agent":"AI-Global-Platform-HealthCheck/1.0"}});
    return {id:m.id,name:m.name,url:m.url,status:response.status,ok:response.status>=200&&response.status<400,latencyMs:Date.now()-started,result:response.status>=200&&response.status<400?"HTTP reachable":"HTTP error"};
  } catch(e) {
    return {id:m.id,name:m.name,url:m.url,status:null,ok:false,latencyMs:Date.now()-started,result:e.name==="AbortError"?"Timed out (possibly waking from sleep)": "Unreachable or waking from sleep"};
  } finally {clearTimeout(timer);}
}
async function runChecks(items, concurrency=4) {
  const results=new Array(items.length); let next=0;
  const workers=Array.from({length:Math.min(concurrency,items.length)},async()=>{while(true){const i=next++;if(i>=items.length)return;results[i]=await testModule(items[i]);}});
  await Promise.all(workers); return results;
}
const server=http.createServer(async(req,res)=>{
  const url=new URL(req.url,"http://localhost");
  if(req.method==="GET" && url.pathname==="/health") return send(res,200,{ok:true,service:"AI Global Platform Pro",modules:modules.length});
  if(req.method==="GET" && url.pathname==="/api/modules") return send(res,200,{modules,updatedAt:new Date().toISOString()});
  if(req.method==="POST" && url.pathname==="/api/test") {
    const ip=(req.headers["x-forwarded-for"]||"unknown").toString().split(",")[0].trim();
    if(limited(ip)) return send(res,429,{error:"Test limit reached. Try again in one minute."});
    const results=await runChecks(modules.filter(m=>m.url));
    return send(res,200,{tested:results.length,passed:results.filter(x=>x.ok).length,failed:results.filter(x=>!x.ok).length,results,checkedAt:new Date().toISOString(),note:"This checks HTTP reachability only. It does not verify login, AI keys, database writes, payments, or each app's internal features."});
  }
  if(req.method!=="GET" && req.method!=="HEAD") return send(res,405,{error:"Method not allowed"});
  let requested=decodeURIComponent(url.pathname==="/"?"/index.html":url.pathname);
  const file=path.resolve(PUBLIC,"."+requested);
  if(!file.startsWith(PUBLIC+path.sep) && file!==path.join(PUBLIC,"index.html")) return send(res,403,{error:"Forbidden"});
  fs.readFile(file,(err,body)=>{
    if(err) return send(res,404,{error:"Not found"});
    res.writeHead(200,{"content-type":mime[path.extname(file)]||"application/octet-stream","x-content-type-options":"nosniff","referrer-policy":"strict-origin-when-cross-origin","cache-control":"no-cache"});
    if(req.method==="HEAD") return res.end();
    res.end(body);
  });
});
server.listen(PORT,"0.0.0.0",()=>console.log("AI Global Platform Pro listening on "+PORT));
