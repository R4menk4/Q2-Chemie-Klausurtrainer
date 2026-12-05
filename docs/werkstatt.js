"use strict";
const WKEY = "chem-elektro-organik-werkstatt-3/" + (TEST?"test":"lernen");
let werkState={};
try {werkState=JSON.parse(localStorage.getItem(WKEY))||{};} catch{}
const wSave=()=>{try{localStorage.setItem(WKEY,JSON.stringify(werkState));}catch{}};
const wgKey=(m,i)=>(m.tasks[i].type==="graph"?"molekuelbau-1":m.revision || m.id)+"-"+i;
const wgDone=m=>m.tasks.filter((_,i)=>werkState[wgKey(m,i)]?.done).length;
const WA=(id,txt,cls="")=>act(id,txt,cls);
function werkHome(){
 const total=WERKSTATT.reduce((n,m)=>n+m.tasks.length,0), checked=WERKSTATT.reduce((n,m)=>n+wgDone(m),0);
 main.innerHTML='<section class="hero"><div><p class="eyebrow">Oberstufe · Klausurvorbereitung</p><h1>Chemie-Klausurtrainer</h1><p class="sub">Arbeite wie im Labor: Baue Modelle, überprüfe Messergebnisse und begründe deine Entscheidungen.</p><div class="actions cta"><a class="button primary" href="#checkliste">Meine Selbst-Checkliste</a><a class="button" href="#einstieg">Einstiegscheck · 10–12 Min.</a><a class="button" href="#werk/'+(WERKSTATT.find(m=>wgDone(m)<m.tasks.length)?.id||"anlage")+'">Werkstatt starten</a><a class="button" href="#frei">Zwei freie Aufgaben</a><a class="button" href="#kurzprobe">Kurzprobeklausur · 25–30 Min.</a><a class="button" href="#klausur">Zu den Klausurfällen</a></div></div>'+heroArt+'</section><p class="muted small">'+checked+' von '+total+' Werkstattaufgaben bearbeitet</p>'+progress(checked,total)+'<div class="grid">'+Object.entries(groups).map(([g,n])=>'<section class="lane '+(g==="o"?'org':'')+'"><h2>'+n+'</h2>'+WERKSTATT.filter(m=>m.g===g).map(m=>'<a class="module" href="#werk/'+m.id+'"><div class="meta"><strong>'+esc(m.title)+'</strong><span class="count">'+wgDone(m)+' / '+m.tasks.length+'</span></div><p class="muted">'+esc(m.desc)+'</p><span class="small muted">'+esc(m.time)+'</span></a>').join("")+'</section>').join("")+'</div><details class="panel"><summary>Was kommt dran?</summary><p>Elektrolyse, PEM-Brennstoffzelle, organische Stoffklassen, cis-trans-Isomerie, Elektronegativität, Bindungsarten und Mischbarkeit. Die nummerierte Selbst-Checkliste führt dich zu den passenden Übungen.</p><a class="button" href="#checkliste">Selbst-Checkliste öffnen</a></details><div class="panel"><h2>Grundlagen kurz auffrischen</h2><p class="muted">Die kurzen Aufgaben und Modelle sind weiterhin da. Nutze sie, wenn du bei einem Thema noch unsicher bist.</p><a class="button" href="#basis">Zum Grundlagencheck</a></div>';
}
const wInput=(id,v,mode="text")=>'<input id="'+id+'" data-entry="'+id+'" value="'+esc(v||"")+'" inputmode="'+mode+'" autocomplete="off" spellcheck="false">';
const boardCards=q=>[...q.rows.flatMap(([l,x],i)=>(Array.isArray(x)?x:[x]).map(t=>({t,row:i}))),...q.extra.map(t=>({t,row:-1}))];
const nameNorm=s=>String(s||"").toLocaleLowerCase("de-DE").replace(/[–−‑]/g,"-").replace(/\s+/g,"");
const strictNum=s=>/^-?(?:\d+(?:[.,]\d+)?|[.,]\d+)$/.test(String(s).trim());
function sameEntry(v,a){return a.split("|").some(k=>strictNum(k)?strictNum(v)&&Math.abs(Number(String(v).trim().replace(",","."))-Number(k))<.005:nameNorm(v)===nameNorm(k));}
function linkedGraph(atoms,bonds){
 const n=atoms.length, adj=Array.from({length:n},()=>[]),used=Array(n).fill(0);
 for(const [a,b,o] of bonds){adj[a].push([b,o]);adj[b].push([a,o]);used[a]+=o;used[b]+=o;}
 const hs=atoms.map((a,i)=>(a==="O"?2:4)-used[i]);
 const seen=new Set(); function visit(i){if(seen.has(i))return;seen.add(i);for(const [j] of adj[i])visit(j);} if(n)visit(0);
 const connected=seen.size===n&&n>0,cycle=connected&&bonds.length!==n-1;
 function code(i,p){return atoms[i]+"("+adj[i].filter(([j])=>j!==p).map(([j,o])=>o+code(j,i)).sort().join(",")+")";}
 const canon=connected&&!cycle&&!hs.some(x=>x<0)?atoms.map((_,i)=>code(i,-1)).sort()[0]:null;
 const c=atoms.filter(x=>x==="C").length,o=atoms.filter(x=>x==="O").length,h=hs.reduce((a,b)=>a+b,0);
 return {hs,connected,cycle,canon,c,h,o};
}
const fmtFormula=g=>[["C",g.c],["H",g.h],["O",g.o]].filter(([,n])=>n>0).map(([el,n])=>el+(n>1?String(n).replace(/\d/g,d=>"₀₁₂₃₄₅₆₇₈₉"[d]):"")).join("");
const circuitRuns=config=>config.every(Boolean);
function circuitUI(q,v){
 const [name,config,reason]=q.trials[v.i], tested=v.results[v.i];
 const items=["Äußerer Leiter geschlossen","PEM lässt H⁺ durch","H₂ verfügbar","O₂ verfügbar"];
 const diagram='<figure class="equipment"><img class="equipment-photo" src="bilder/brennstoffzelle.webp" alt="PEM-Modell mit Gasanschlüssen und Motor"><figcaption>Prüffall · Motorstromkreis: '+(config[0]?'geschlossen':'unterbrochen')+' · Membran: '+(config[1]?'protonenleitend':'protonendicht')+'</figcaption></figure>';
 return '<div class="pills" aria-label="Prüffall wählen">'+q.trials.map(([label],j)=>'<button type="button" data-trial="'+j+'" aria-pressed="'+(v.i===j)+'" class="'+(v.pass[j]?'done':'')+'">'+esc(label)+(v.pass[j]?' ✓':'')+'</button>').join("")+'</div><div class="visual">'+diagram+'</div><ul class="circuit-list">'+items.map((label,j)=>'<li>'+esc(label)+': <strong>'+(config[j]?'ja':'nein')+'</strong></li>').join("")+'</ul><fieldset class="tracerow"><legend>Deine Vorhersage: Läuft der Motor dauerhaft?</legend>'+["ja","nein"].map(n=>'<button type="button" data-pred="'+n+'" aria-pressed="'+(v.pred[v.i]===n)+'">'+n+'</button>').join("")+'</fieldset>'+WA("w-run","Simulation starten","quiet")+(tested?'<div class="feedback '+(tested.ok?'good':'bad')+'" role="status"><p><strong>Beobachtung:</strong> '+(tested.runs?'Motor läuft dauerhaft.':'Motor läuft nicht dauerhaft.')+'</p><p>'+esc(reason)+'</p><p>'+(tested.ok?'Vorhersage bestätigt.':'Deine Vorhersage passt noch nicht. Mach einen neuen Versuch.')+'</p></div>':'')+'<p class="muted small">'+v.pass.filter(Boolean).length+' von '+q.trials.length+' Prüfungen mit richtiger Vorhersage</p>';
}
function wgEvaluate(q,v){
 if(q.type==="stereo")return checkStereo(q,v);
 if(q.type==="board"){
   const cards=boardCards(q), wrong=cards.map((c,i)=>v[i]!==c.row?i:null).filter(i=>i!==null);
   return {ok:!wrong.length,wrong,msg:wrong.length?"Überprüfe die markierten Karten. Karten, die du nicht brauchst, bleiben im Vorrat.":""};
 }
 if(q.type==="entry"){
   const wrong=q.items.map(([,a],i)=>!sameEntry(v[i],a)?i:null).filter(i=>i!==null);
   return {ok:!wrong.length,wrong,msg:wrong.length?"Überprüfe die markierten Felder. Bei Zahlen kannst du ein Komma oder einen Punkt verwenden.":""};
 }
 if(q.type==="reflect"){return {ok:true};}
 if(q.type==="circuit"){const ok=q.trials.every((_,j)=>v.pass[j]);return {ok,msg:ok?"":"Sage für jede der vier Prüfungen das Ergebnis voraus und bestätige es in der Simulation."};}
 if(q.type==="graph")return pruefeBausatz(q,v);
 if(q.type==="bondDrawing") {
   const expected=bondAnswer(q);
   const mismatches=[];
   if(v.charges.some((value,i)=>value!==expected.charges[i]))mismatches.push("Ordne die beiden Partialladungen anhand der EN-Werte zu.");
   if(v.direction!==expected.direction)mismatches.push(q.negative===null?"Überprüfe, ob die Bindung einen Dipolpfeil braucht.":"Zeichne den Pfeil vom partiell positiven zum partiell negativen Atom.");
   return {ok:mismatches.length===0,msg:mismatches.join(" ")};
 }
}
const initialW=q=>q.type==="stereo"?Array(4).fill(""):q.type==="board"?boardCards(q).map(()=>-1):q.type==="graph"?bausatz(q):q.type==="bondDrawing"?{charges:["",""],direction:null,start:null}:q.type==="circuit"?{i:0,pred:[],pass:[],results:[]}:q.items.map(()=>"");
function boardUI(q,v,result,selected){
 const items=boardCards(q);
 const ordered=answerOrder(items,q.title,i=>items[i].row).map(i=>({item:items[i],i}));
 const chips=(row)=>ordered.filter(({i})=>v[i]===row).map(({item,i})=>'<button type="button" class="chem-card '+(result?.wrong?.includes(i)?"needs-fix":"")+'" draggable="true" data-card="'+i+'" aria-pressed="'+(selected===i)+'">'+esc(item.t)+(result?.wrong?.includes(i)?'<span aria-hidden="true"> · prüfen</span>':'')+'</button>').join("");
 const zone=(row,label,stock=false)=>'<section class="dropzone '+(stock?"stock":"")+'" data-zone="'+row+'"><button class="drop-label" type="button" data-place="'+row+'" aria-label="'+esc("Karte hier ablegen: "+label)+'">'+esc(label)+'</button><div class="card-bin">'+chips(row)+'</div></section>';
 return '<p class="muted small">Ziehe eine Karte oder tippe erst die Karte und dann das Zielfeld. Über „Kartenvorrat“ kannst du sie zurücklegen.</p>'+zone(-1,"Kartenvorrat",true)+'<div class="drop-grid">'+q.rows.map(([label],i)=>zone(i,label)).join("")+'</div>';
}
function bondAnswer(q) {
 const negative=q.negative;
 return {charges:q.symbols.map((_,i)=>negative===null?"keine":i===negative?"δ⁻":"δ⁺"),direction:negative===null?"none":String(negative),start:null};
}
function bondDrawingUI(q,v) {
 const target=v.direction==="0"?0:v.direction==="1"?1:null;
 const heading=target===null?"":'<b class="direction-arrow" aria-hidden="true">'+(target===0?"⟵":"⟶")+'</b>';
 const atom=i=>'<button type="button" class="bond-atom ball ball-'+q.symbols[i]+'" data-endpoint="'+i+'" aria-pressed="'+(v.start===i)+'" aria-label="'+esc(q.symbols[i]+(i===0?" links":" rechts")+(v.charges[i]?" · "+v.charges[i]:""))+'"><strong>'+esc(q.symbols[i])+'</strong>'+(v.charges[i]?'<span class="charge-tag">'+esc(v.charges[i])+'</span>':"")+'</button>';
 const controls=q.symbols.map((s,i)=>field("charge"+i,s+(i===0?" links":" rechts"),select("charge"+i,["δ⁺","δ⁻","keine"],v.charges[i],"Partialladung "+s+(i===0?" links":" rechts"),"charges"))).join("");
 const status=v.start!==null?"Startatom gewählt. Tippe auf das andere Atom für die Pfeilspitze.":target!==null?"Dein Pfeil zeigt von "+q.symbols[1-target]+" zu "+q.symbols[target]+".":v.direction==="none"?"Kein Pfeil gesetzt.":"Tippe zuerst auf das Startatom.";
 return '<p>EN von links nach rechts: '+q.symbols.map((s,i)=>esc(s+" = "+q.en[i])).join(" · ")+'</p><fieldset class="tracerow"><legend>1. Partialladungen setzen</legend><div class="row">'+controls+'</div></fieldset><fieldset class="tracerow"><legend>2. Dipolpfeil einzeichnen</legend><div class="bond-canvas">'+atom(0)+'<span class="bond-bridge" aria-hidden="true">'+heading+'<i></i>'+(q.order===2?"<i></i>":"")+'</span>'+atom(1)+'</div><p role="status">'+esc(status)+'</p><button type="button" data-no-arrow aria-pressed="'+(v.direction==="none")+'">Kein Pfeil</button></fieldset>';
}
function werkPage(m,i){
 const q=m.tasks[i], saved=werkState[wgKey(m,i)]||={v:initialW(q),done:false,hint:false,reveal:false};
 if(q.type==="circuit"){saved.v.pass=q.trials.map((_,j)=>saved.v.results[j]?.ok===true);if(saved.done&&!saved.v.pass.every(Boolean)){saved.done=false;saved.reveal=false;wSave();}}
 let selected=null, entfernen=false, result=null;
 main.innerHTML=back("start","Alle Werkstätten")+'<p class="eyebrow">'+groups[m.g]+' · Werkstatt</p><h1>'+esc(m.title)+'</h1><p class="sub">'+esc(m.desc)+'</p><p id="w-meter" class="muted"></p><div id="w-bar"></div><div class="pills" id="w-pills" aria-label="Aufgabe wählen"></div><section class="prompt workshop"><p class="eyebrow">Aufgabe '+(i+1)+' / '+m.tasks.length+'</p><h2>'+esc(q.title)+'</h2><p>'+esc(q.brief)+'</p><div id="w-body"></div><div class="actions">'+WA("w-check",q.type==="reflect"?"Mit Musterlösung vergleichen":"Lösung prüfen","primary")+WA("w-hint","Tipp","quiet")+(TEST&&q.type!=="reflect"?WA("w-demo","Beispiel einsetzen","quiet"):"")+'</div><p id="w-tip" class="hint" '+(saved.hint?"":"hidden")+'>'+esc(q.hint)+'</p><div id="w-feedback" aria-live="polite"></div><div class="actions caseJump">'+(i>0?'<a class="button" href="#werk/'+m.id+'/'+i+'">Vorige Aufgabe</a>':'')+(i+1<m.tasks.length?'<a class="button next" href="#werk/'+m.id+'/'+(i+2)+'">Nächste Aufgabe</a>':'<a class="button next" href="#start">Zu allen Werkstätten</a>')+'</div></section>';
 const measure=()=>{const n=wgDone(m);read("w-meter").textContent=n+" von "+m.tasks.length+" bearbeitet";read("w-bar").innerHTML=progress(n,m.tasks.length);read("w-pills").innerHTML=m.tasks.map((_,j)=>'<a class="button '+(j===i?"selected ":"")+(werkState[wgKey(m,j)]?.done?"done":"")+'" aria-label="Aufgabe '+(j+1)+'" '+(j===i?'aria-current="step"':'')+' href="#werk/'+m.id+'/'+(j+1)+'">'+(j+1)+'</a>').join("");};
 const body=read("w-body");
 const feedback=(ok,msg)=>{read("w-feedback").innerHTML=msg?'<div class="feedback '+(ok?"good":"bad")+'"><p><strong>'+(ok?(q.type==="reflect"?"Musterlösung":"Richtig."): "Noch nicht vollständig oder richtig.")+'</strong></p><p>'+esc(msg)+'</p></div>':"";};
 function draw(focusSelector=null){
   const v=saved.v;
   if(q.type==="stereo")body.innerHTML=stereoUI(v);
   if(q.type==="board")body.innerHTML=boardUI(q,v,result,selected);
   if(q.type==="graph"){
     const scroll=body.querySelector(".bau-scroll")?.scrollLeft || 0;
     body.innerHTML=bausatzUI(q,v,entfernen);
     body.querySelector(".bau-scroll").scrollLeft=scroll;
   }
   if(q.type==="bondDrawing")body.innerHTML=bondDrawingUI(q,v);
   if(q.type==="circuit")body.innerHTML=circuitUI(q,v);
   if(q.type==="entry")body.innerHTML='<div class="entry-grid">'+q.items.map(([label],j)=>'<div class="'+(result?.wrong?.includes(j)?"entry-miss":"")+'">'+field("w"+j,esc(label),wInput("w"+j,v[j]))+'</div>').join("")+'</div>';
   if(q.type==="reflect")body.innerHTML=(q.figures?'<div class="material-grid">'+q.figures.map(polDiagram).join("")+'</div>':"")+q.items.map((s,j)=>field("w"+j,esc(s),'<textarea id="w'+j+'" data-entry="w'+j+'">'+esc(v[j])+'</textarea>')).join("");
   if(focusSelector)body.querySelector(focusSelector)?.focus({preventScroll:true});
 }
 function changed(){if(["bondDrawing","graph","circuit"].includes(q.type) && saved.done){saved.done=false;measure();}result=null;saved.reveal=false;feedback(false,"");wSave();}
 function setH(i,step){
   const v=saved.v, max=q.atoms[i]==="O"?2:4;
   if(v.hs[i]+step<0 || v.hs[i]+step>max){feedback(false,step<0?"An diesem Atom sitzt noch kein H.":"Dieses Atom kann keine weiteren H-Atome tragen.");return;}
   v.hs[i]+=step;changed();draw('[data-bauatom="'+i+'"]');
 }
 function move(j,row){if(!Number.isInteger(j)||!Number.isInteger(row)||j<0||j>=saved.v.length||row<-1||row>=q.rows.length)return; saved.v[j]=row;selected=null;changed();draw('[data-card="'+j+'"]');}
 body.addEventListener("input",e=>{
  if(!e.target.dataset.entry)return;
  saved.v[Number(e.target.id.slice(1))]=e.target.value;
  e.target.closest(".entry-miss")?.classList.remove("entry-miss");changed();
 });
 body.addEventListener("change",e=>{
  if(q.type==="graph" && e.target.dataset.ordnung!==undefined){
    const j=Number(e.target.dataset.ordnung);saved.v.orders[j]=Number(e.target.value);
    changed();draw('[data-ordnung="'+j+'"]');return;
  }
  if(q.type==="bondDrawing"){
    const i=Number(e.target.id.slice(6));saved.v.charges[i]=e.target.value;
    changed();draw("#charge"+i);return;
  }
  if(q.type!=="stereo")return;
  const index=Number(e.target.id.slice(6));saved.v[index]=e.target.value;changed();
 });
 if(q.type==="graph") {
   let touch=null;
   body.addEventListener("pointerdown",e=>{
     const token=e.target.closest('[data-h-modus="an"]');
     if(!token || e.pointerType==="mouse" || !e.isPrimary)return;
     touch={id:e.pointerId,x:e.clientX,y:e.clientY,ghost:null};
     token.setPointerCapture(e.pointerId);
   });
   body.addEventListener("pointermove",e=>{
     if(touch?.id!==e.pointerId)return;
     if(!touch.ghost && Math.hypot(e.clientX-touch.x,e.clientY-touch.y)<8)return;
     if(!touch.ghost){
       touch.ghost=document.createElement("span");touch.ghost.className="ball ball-H bau-ghost";
       touch.ghost.textContent="H";touch.ghost.setAttribute("aria-hidden","true");body.append(touch.ghost);
     }
     touch.ghost.style.left=e.clientX+"px";touch.ghost.style.top=e.clientY+"px";
   });
   body.addEventListener("pointerup",e=>{
     if(touch?.id!==e.pointerId)return;
     const moved=Boolean(touch.ghost);touch.ghost?.remove();touch=null;
     if(!moved)return;
     const atom=document.elementFromPoint(e.clientX,e.clientY)?.closest("[data-bauatom]");
     if(atom && body.contains(atom))setH(Number(atom.dataset.bauatom),1);
   });
   body.addEventListener("pointercancel",()=>{touch?.ghost?.remove();touch=null;});
 }
 body.addEventListener("dragstart",e=>{if(e.target.closest('[data-h-modus="an"]')){e.dataTransfer.setData("text/plain","bau-H");e.dataTransfer.effectAllowed="copy";return;}const c=e.target.closest("[data-card]");if(!c)return;e.dataTransfer.setData("text/plain",c.dataset.card);e.dataTransfer.effectAllowed="move";});
 body.addEventListener("dragover",e=>{if(q.type==="graph"&&e.target.closest("[data-bauatom]")){e.preventDefault();e.dataTransfer.dropEffect="copy";return;}if(q.type==="board"&&e.target.closest("[data-zone]")){e.preventDefault();e.dataTransfer.dropEffect="move";}});
 body.addEventListener("drop",e=>{const atom=e.target.closest("[data-bauatom]");if(q.type==="graph" && atom && e.dataTransfer.getData("text/plain")==="bau-H"){e.preventDefault();setH(Number(atom.dataset.bauatom),1);return;}const target=e.target.closest("[data-zone]");if(q.type!=="board"||!target)return;const data=e.dataTransfer.getData("text/plain");if(!/^\d+$/.test(data))return;e.preventDefault();move(Number(data),Number(target.dataset.zone));});
 body.addEventListener("click",e=>{
 const b=e.target.closest("button");if(!b)return;
 if(q.type==="circuit"){
   const v=saved.v;
   if(b.dataset.trial!==undefined){v.i=Number(b.dataset.trial);wSave();draw('[data-trial="'+v.i+'"]');return;}
   if(b.dataset.pred){if(v.pred[v.i]===b.dataset.pred)return;v.pred[v.i]=b.dataset.pred;v.pass[v.i]=false;delete v.results[v.i];changed();draw('[data-pred="'+b.dataset.pred+'"]');return;}
   if(b.id==="w-run"){if(!v.pred[v.i]){feedback(false,"Gib zuerst eine Vorhersage ab.");return;}const runs=circuitRuns(q.trials[v.i][1]);const ok=(v.pred[v.i]==="ja")===runs;v.results[v.i]={runs,ok};v.pass[v.i]=ok;changed();draw("#w-run");return;}
 }
 if(b.dataset.card!==undefined){const j=Number(b.dataset.card);selected=selected===j?null:j;draw('[data-card="'+j+'"]');return;}
 if(b.dataset.place!==undefined){if(selected!==null)move(selected,Number(b.dataset.place));else feedback(false,"Wähle zuerst eine Karte aus.");return;}
 if(q.type==="graph"){
   if(b.dataset.geruest && b.dataset.geruest!==saved.v.form){
     const old=saved.v, cache=saved.varianten ||= {};
     cache[old.form]=old;saved.v=cache[b.dataset.geruest] || bausatz(q,b.dataset.geruest);
     changed();draw('[data-geruest="'+saved.v.form+'"]');return;
   }
   if(b.dataset.hModus){entfernen=b.dataset.hModus==="ab";draw('[data-h-modus="'+b.dataset.hModus+'"]');return;}
   if(b.dataset.bauatom!==undefined)setH(Number(b.dataset.bauatom),entfernen?-1:1);
   return;
 }
 if(q.type==="bondDrawing"){
   const v=saved.v;
   if(b.hasAttribute("data-no-arrow")){v.direction="none";v.start=null;}
   else if(b.dataset.endpoint!==undefined){
     const i=Number(b.dataset.endpoint);
     if(v.start===null){v.start=i;v.direction=null;}
     else if(v.start!==i){v.direction=String(i);v.start=null;}
     else {v.start=null;}
   }else return;
   changed();draw(b.hasAttribute("data-no-arrow")?"[data-no-arrow]":'[data-endpoint="'+b.dataset.endpoint+'"]');
 }
 });
 bind("w-hint",()=>{saved.hint=!saved.hint;read("w-tip").hidden=!saved.hint;wSave();});
 bind("w-check",()=>{
 if(q.type==="reflect"&&!TEST&&saved.v.some(a=>!a.trim())){feedback(false,"Notiere zuerst zu jedem Auftrag einen eigenen Lösungsansatz.");return;}
 result=wgEvaluate(q,saved.v);if(result.ok){saved.done=true;saved.reveal=true;measure();}
 else saved.reveal=false;
 wSave();draw();feedback(result.ok,result.ok?q.why:result.msg);
 });
 bind("w-demo",()=>{saved.v=q.type==="stereo"?(q.form==="cis"?["CH₃","CH₃","H","H"]:["H","CH₃","CH₃","H"]):q.type==="board"?boardCards(q).map(x=>x.row):q.type==="graph"?musterBausatz(q):q.type==="bondDrawing"?bondAnswer(q):q.type==="circuit"?{i:0,pred:q.trials.map(([,c])=>circuitRuns(c)?"ja":"nein"),pass:q.trials.map(()=>true),results:q.trials.map(([,c])=>({ok:true,runs:circuitRuns(c)}))}:q.items.map(([,s])=>s.split("|")[0]);changed();draw();read("w-check").focus({preventScroll:true});});
 measure();draw();if(saved.reveal)feedback(true,q.why);
}
function stereoUI(values) {
  const positions=["links oben","rechts oben","links unten","rechts unten"];
  const pick=i=>select("stereo"+i,["H","CH₃"],values[i],positions[i],"stereo");
  return '<div class="stereo" role="group" aria-label="Vier Gruppen an der Doppelbindung einsetzen">'+pick(0)+pick(1)+
    '<div class="stereo-model" role="img" aria-label="C-Doppelbindung mit vier freien Bindungen">'+
    [[102,68,55,12],[198,68,245,12],[102,68,55,124],[198,68,245,124]].map(([x,y,a,b])=>modelRod(x,y,a,b,1,300,136)).join("")+
    modelRod(102,68,198,68,2,300,136)+modelBall("C","C",102,68,300,136)+modelBall("C","C",198,68,300,136)+'</div>'+pick(2)+pick(3)+'</div>';
}
function checkStereo(q, v) {
  if(v.length!==4 || v.some(group=>!["H","CH₃"].includes(group))) return {ok:false,msg:"Besetze alle vier Positionen."};
  if(v[0]===v[2] || v[1]===v[3]) return {ok:false,msg:"Prüfe jedes Doppelbindungs-C einzeln. Für But-2-en braucht jedes ein H und ein CH₃."};
  const form=v[0]===v[1]?"cis":"trans";
  return {ok:form===q.form,msg:"Deine Zeichnung zeigt "+form+"-But-2-en. Vergleiche die Lage der beiden CH₃-Gruppen."};
}

