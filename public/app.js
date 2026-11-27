"use strict";
const $=s=>document.querySelector(s);
let allModules=[];
let lastResults=null;
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
async function load(){
  try{
    const [health,data]=await Promise.all([fetch("/health"),fetch("/api/modules")]);
    if(!health.ok||!data.ok)throw new Error("Platform API unavailable");
    const payload=await data.json();allModules=payload.modules||[];
    $("#platformStatus").textContent="Platform online";
    $("#totalCount").textContent=allModules.length;
    $("#deployedCount").textContent=allModules.filter(m=>m.url).length;
    $("#pendingCount").textContent=allModules.filter(m=>!m.url).length;
    const categories=[...new Set(allModules.map(m=>m.category))].sort();
    $("#category").innerHTML='<option value="">All categories</option>'+categories.map(c=>'<option value="'+esc(c)+'">'+esc(c)+'</option>').join("");
    render();
  }catch(e){$("#platformStatus").textContent="Connection issue";$("#modules").innerHTML='<div class="loading">Could not load the project catalog. Refresh the page to retry.</div>';}
}
function render(){
  const q=$("#search").value.trim().toLowerCase(),cat=$("#category").value,state=$("#state").value;
  const filtered=allModules.filter(m=>(!q||(m.name+" "+m.category+" "+m.repo+" "+m.description).toLowerCase().includes(q))&&(!cat||m.category===cat)&&(!state||(state==="deployed"?!!m.url:!m.url)));
  $("#listSummary").textContent=filtered.length+" of "+allModules.length+" projects shown";
  $("#modules").innerHTML=filtered.map(m=>'<article class="module"><div class="module-top"><span class="category-tag">'+esc(m.category)+'</span><span class="state-tag '+(m.url?"":"pending")+'">'+(m.url?"● DEPLOYED LINK":"○ NOT DEPLOYED")+'</span></div><h3>'+esc(m.name)+'</h3><p>'+esc(m.description)+'</p><div class="module-foot"><span class="repo">'+esc(m.repo)+'</span>'+(m.url?'<a href="'+esc(m.url)+'" target="_blank" rel="noopener">Open app ↗</a>':'<span class="disabled-link">Integration pending</span>')+'</div></article>').join("")||'<div class="loading">No projects match your filters.</div>';
}
function showResults(data){
  lastResults=data;$("#passedCount").textContent=data.passed+" / "+data.tested;
  $("#testMessage").textContent="Finished "+new Date(data.checkedAt).toLocaleTimeString()+" • "+data.passed+" passed • "+data.failed+" need attention. "+data.note;
  const passed=data.passed,failed=data.failed,total=data.tested;
  $("#testResults").innerHTML='<div class="result-chip"><strong>'+total+'</strong>Apps checked</div><div class="result-chip ok"><strong>'+passed+'</strong>HTTP reachable</div><div class="result-chip bad"><strong>'+failed+'</strong>Needs review</div>';
}
async function testAll(){
  const btn=$("#testAll");btn.disabled=true;btn.textContent="Testing apps…";
  $("#testMessage").textContent="Checking deployed app URLs. Free-tier apps may need time to wake up.";
  $("#testResults").innerHTML='<span class="muted">Test is running…</span>';
  try{
    const response=await fetch("/api/test",{method:"POST"});
    const data=await response.json();if(!response.ok)throw new Error(data.error||"Test request failed");
    showResults(data);
    const details=document.createElement("details");details.className="details";
    details.innerHTML="<summary>View individual test results</summary>"+data.results.map(r=>'<div class="detail-row"><span>'+esc(r.name)+'</span><span class="'+(r.ok?"good":"badtext")+'">'+esc(r.result)+(r.status?" • HTTP "+r.status:"")+' • '+r.latencyMs+' ms</span><a href="'+esc(r.url)+'" target="_blank" rel="noopener">Open ↗</a></div>').join("");
    $("#testResults").append(details);
  }catch(e){$("#testMessage").textContent=e.message;$("#testResults").innerHTML='<span class="muted">Test could not be completed. Please try again shortly.</span>';}
  finally{btn.disabled=false;btn.textContent="Test all deployed apps";}
}
$("#search").addEventListener("input",render);$("#category").addEventListener("change",render);$("#state").addEventListener("change",render);$("#testAll").addEventListener("click",testAll);
load();
