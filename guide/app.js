"use strict";
const navText={zh:{switch:"EN",theme:"深色",light:"浅色"},en:{switch:"中文",theme:"Dark",light:"Light"}};
const c=window.COURSE, all=window.ENTRIES;
const $=id=>document.getElementById(id);
const loc=new URL(location.href);
let en=loc.searchParams.get("lang")==="en", dark=loc.searchParams.has("theme")?loc.searchParams.get("theme")==="dark":matchMedia("(prefers-color-scheme:dark)").matches;
const t=(zh,eng)=>en?eng:zh, pair=a=>a[Number(en)];
const msg=(id,text)=>$(id).textContent=text;
const add=(parent,tag,text,cls)=>{
 const el=document.createElement(tag);
 el.textContent=text;
 if(cls)el.className=cls;
 parent.appendChild(el);
 return el;
};
const toggle=(button,yes)=>button.setAttribute("aria-pressed",String(yes));
const norm=s=>s.normalize("NFKC").toLowerCase().replace(/[\s·–—-]/gu,"");
let selected=all.find(x=>x.id===loc.searchParams.get("id"))||all.find(x=>x.id===c.first)||all[0],mode="question";
function sync(){
 loc.searchParams.set("lang",en?"en":"zh");
 loc.searchParams.set("theme",dark?"dark":"light");
 if(selected)loc.searchParams.set("id",selected.id);
 else loc.searchParams.delete("id");
 loc.hash=location.hash;
 if(location.protocol!=="file:")history.replaceState(null,"",loc);
}
function link(el,url,label){
 el.href=url;el.textContent=label;
}
function prompt(item,cmd){
 const intent=c.drill?(mode==="question"?
 t("只返回题面、题图路径、题号和题源。保留原条件，等我作答后再给提示或解答。","Return only the problem, figure paths, ID and source. Preserve the given conditions. Wait for my attempt before giving hints or solutions."):
 t("只解释选定的"+pair(c.views[mode])+"，标明题源及 answer.origin。","Explain only the requested view ("+pair(c.views[mode])+"). Cite the source and answer.origin.")):
 pair(item.request);
 return t("使用 "+c.repo+" 的本地副本。先读 AGENTS.md，保留已有改动。在仓库根目录运行 "+cmd+"。"+intent+"附上实测命令和出处。"+c.guard[0]+" 执行失败就报告原因。",
 "Use a local checkout of "+c.repo+". Read AGENTS.md and preserve existing changes. From the root run "+cmd+". "+intent+" Cite the command and sources. "+c.guard[1]+" Report any failure.");
}
function pick(){
 msg("confirmation","");
 const panel=$("selection"), methods=$("methods");
 panel.replaceChildren();methods.replaceChildren();
 const none=!selected;
 for(const id of ["copy","prompt-copy"])$(id).disabled=none;
 $("visit").hidden=none;
 if(none){
  add(panel,"b",t("没有找到匹配内容","No matching results"));
  msg("note",t("试试更短的关键词，或清除搜索框。","Shorten or clear the search term."));
  msg("example","—");msg("prompt","—");return;
 }
 const x=selected;
 add(panel,"span",x.id,"tag");
 add(panel,"b",t(x.title,x.en));
 add(panel,"p",c.drill?x.source.section+" · "+x.source.page:pair(x.evidence));
 if(c.drill){
  for(const view of ["question",...x.methods]){
   const b=add(methods,"button",pair(c.views[view]));
   toggle(b,view===mode);
   b.onclick=()=>{mode=view;pick();methods.querySelector('[aria-pressed="true"]').focus({preventScroll:true})};
  }
 }
 const cmd=c.drill?"node cli.mjs show "+x.id+(mode==="question"?"":" "+mode):x.command;
 const note=c.drill?(mode==="question"?t("先独立作答。此命令只取题面和出处。","Try it first. This command retrieves the prompt and source only."):t("这条命令包含所选解答。","This command includes the selected answer.")):pair(x.expected);
 msg("note",note);
 link($("visit"),c.drill?"../?q="+encodeURIComponent(x.id):x.url,c.drill?t("打开练习题 ↗","Open exercise ↗"):t("查看源文件 ↗","Inspect source ↗"));
 msg("example",cmd);msg("prompt",prompt(x,cmd));
}
function find(reset){
 const terms=$("lookup").value.trim().split(/\s+/u).map(norm).filter(Boolean);
 const matches=all.filter(x=>{
  const text=norm([x.id,x.title,x.en,...(x.tags||[]),x.chapter,x.source?.section,x.path].join("|"));
  return terms.every(k=>text.includes(k));
 });
 const exact=matches.find(x=>x.id.toLowerCase()===$("lookup").value.trim().toLowerCase());
 if(exact)selected=exact;
 else if(reset||!matches.includes(selected))selected=matches[0];
 if(reset)mode="question";
 msg("hits",matches.length+" / "+all.length);
 const block=$("items");
 block.replaceChildren();
 for(const x of matches){
  const b=add(block,"button","");
  add(b,"span",x.id,"tag");add(b,"span",t(x.title,x.en));
  toggle(b,x===selected);
  b.onclick=()=>{
   selected=x;mode="question";
   for(const other of block.children)toggle(other,other===b);
   pick();sync();
  };
 }
 const chosen=block.querySelector('[aria-pressed="true"]');
 if(chosen)block.scrollTop=Math.max(0,chosen.offsetTop-block.firstElementChild.offsetTop-50);
 pick();
}
const marketSamples=window.PRODUCT_DATA;
const marketOrigin="https://yuxuan6426.github.io/CountyUkiyoe-Play/";
const readings={
 human:{
  who:["我说","I say"],
  speech:["“先按十份备料。周六出摊两小时，卖得动再加。”","“Let’s prep ten servings. We’ll try it for two hours on Saturday and make more if they sell.”"],
  name:["县城烤冷面摊主","The noodle vendor"],
  note:["先做个小样试试","Start with a small trial"],
  private:["做决定的是谁？","Who chose the batch size?"],
  why:"You took a large order off the table and proposed a small trial. Like the noodle vendor, you want to see who stops for the first batch.",
  points:["Prepare just ten servings.","Decide whether to make more after two hours."],
  limits:"One market plan tells us little about what you do in other situations.",
  task:"batch"
 },
 ai:{
  who:["AI 说","My AI says"],
  speech:["“我把原料、摊位、费用分成三栏，每项留个勾，出门前咱们再对一次。”","“I’ve set up three columns for ingredients, the stall and expenses. We can tick them off before we leave.”"],
  name:["县城公文包","The briefcase"],
  note:["先把事情列清楚","Put the details in order"],
  private:["三栏清单是谁列的？","Who made the checklist?"],
  why:"The assistant sorted a loose plan into ingredients, the stall and costs. The briefcase character starts by organizing papers in much the same way.",
  points:["Separate three jobs into a checklist.","Give each item a place for a final check."],
  limits:"This shows the assistant organizing one task. The player chose the quantity.",
  task:"partner"
 },
 short:{
  who:["我只说","All I said"],
  speech:["“周六我有空。”","“Saturday works for me.”"],
  note:["还差一个实际行动","We need an observable choice"],
  private:["有时间，还没有做法","Availability alone is too little"],
  why:"",points:[],limits:"There is no evidence yet of how the player plans or makes a decision.",
  task:"pause"
 }
};
let marketChoice=Object.hasOwn(readings,loc.searchParams.get("sample"))?loc.searchParams.get("sample"):"human";
function paintMarket(){
 const key=marketChoice, x=readings[key], r=marketSamples[key];
 const id=r.role_id, valid=r.status==="matched"&&!!id;
 const title=valid?pair(x.name):t("暂不发卡","No card yet");
 for(const b of document.querySelectorAll("[data-actor],[data-sample]")){
   const code=b.dataset.actor||b.dataset.sample;
   toggle(b,code===key);
   b.onclick=()=>{
    marketChoice=code;
    loc.searchParams.set("sample",marketChoice);
    sync();
    paintMarket();
   };
 }
 msg("voice",pair(x.who));msg("sentence",pair(x.speech));
 msg("serial",valid?"Nº "+id:"—　—");
 msg("ticket-note",pair(x.note));
 const art=$("sample-link");
 art.replaceChildren();art.hidden=!valid;$("not-enough").hidden=valid;
 $("invitation").hidden=!valid;$("unavailable").hidden=valid;
 const fragment=valid?"#card=v1."+r.mode+"."+id:"";
 if(valid){
   art.href="../"+fragment;
   const img=add(art,"img","");
   img.width=864;img.height=1152;
   img.alt=title+t("人物原画"," · original illustration");
   img.src="../portraits/"+id+".jpg";
   add(art,"span",title+" ↗");
   msg("invite-link",marketOrigin+fragment);
   link($("view-card"),"../"+fragment,t("看公开角色 ↗","Public card ↗"));
 }else{
   art.removeAttribute("href");
   msg("invite-link","");$("view-card").removeAttribute("href");
 }
 $("get-link").disabled=!valid;
 $("get-link").onclick=()=>{if(valid)take(marketOrigin+fragment)};
 msg("recipient",r.mode==="ai"?"AI":t("玩家","Player"));
 msg("personal-title",pair(x.private));
 $("reason").hidden=!valid;
 msg("reason",en?x.why:r.report.why);
 $("observed").replaceChildren();
 for(const item of en?x.points:r.report.patterns)add($("observed"),"li",item);
 $("observed").hidden=!valid;
 msg("limits-note",en?x.limits:r.report.limits);
 msg("sample-json",JSON.stringify(r,null,2));
 $("get-ticket").onclick=()=>take($("sample-json").textContent);
 link($("return-path"),r.mode==="ai"?"../#import-ai":"../#import",t("去贴回示例 ↗","Paste this example ↗"));
 msg("public-title",valid?id+"　"+title:title);
 msg("public-story",valid?pair(x.note):t("缺少依据，网页不会生成角色链接。","No evidence means no public URL."));
 msg("local-line","node tools/card.mjs example "+key+" | node tools/card.mjs check");
 msg("local-result",valid?"matched　·　"+r.mode+"　·　"+id:"insufficient_evidence　·　null");
 $("copy-line").onclick=()=>take($("local-line").textContent);
 $("walk-task").dataset.task=x.task;
}
function product(){
 paintMarket();
}

function render(){
 document.documentElement.lang=en?"en":"zh-CN";
 document.documentElement.dataset.theme=dark?"dark":"light";
 document.title=c.name+" · "+pair(c.title);
 const nav=navText[en?"en":"zh"];
 msg("language",nav.switch);msg("theme",dark?nav.light:nav.theme);
 toggle($("theme"),dark);
 msg("runtime",c.runtime);
 msg("heading",pair(c.heading)); msg("introSearch",pair(c.search));
 $("lookup").placeholder=pair(c.placeholder);
 msg("source-title",pair(c.sourceTitle));msg("source",pair(c.source));
 msg("limits",pair(c.limits));msg("rights",pair(c.rights));
 link($("docs"),c.docs[Number(en)],t("使用手册 ↗","User guide ↗"));
 link($("maintain"),c.maintain,t("维护说明 ↗","Maintenance ↗"));
 $("assets").replaceChildren();
 for(const [name,url] of c.assets)link(add($("assets"),"a",name),url,name);
 for(const el of document.querySelectorAll("[data-label]")){
   el.setAttribute("aria-label",pair(el.dataset.label.split("|")));
 }
 if(typeof product==="function")product();
 find(false);
 document.body.dataset.ready="true";
}
let notification;
async function take(text){
 try{
   await navigator.clipboard.writeText(text);
   msg("notice",t("已复制","Copied"));
   $("notice").hidden=false;
   clearTimeout(notification);
   notification=setTimeout(()=>$("notice").hidden=true,2400);
 }catch{
   const manual=add(document.body,"dialog","","manual");
   const field=add(manual,"textarea",text);
   field.value=text;
   const done=add(manual,"button",t("完成","Done"));
   done.onclick=()=>manual.close();
   manual.onclose=()=>manual.remove();
   manual.showModal();field.focus();field.select();
 }
}
function chooseTask(id,scroll=true){
 $("lookup").value=id;find(true);sync();
 if(scroll)$("find").scrollIntoView();
}
for(const button of document.querySelectorAll("[data-task]"))button.onclick=()=>chooseTask(button.dataset.task);
for(const button of document.querySelectorAll("[data-prompt]"))button.onclick=()=>{
 const x=all.find(a=>a.id===button.dataset.prompt);
 if(!x)return;
 const command=c.drill?"node cli.mjs show "+x.id:x.command;
 const prev=mode;mode="question";
 const text=prompt(x,command);mode=prev;
 take(text);
};
$("lookup").oninput=()=>{find(true);sync()};
$("copy").onclick=()=>take($("example").textContent);
$("prompt-copy").onclick=()=>take($("prompt").textContent);
$("language").onclick=()=>{en=!en;render();sync()};
$("theme").onclick=()=>{dark=!dark;render();sync()};
render();
