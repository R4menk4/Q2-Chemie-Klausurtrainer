"use strict";
const TEST = new URLSearchParams(location.search).get("test") === "1";
const STORE = "chem-elektro-organik-2026/" + (TEST ? "test" : "lernen");
const main = document.querySelector("main");
const classes = ["Alkan","Alken","Alkin","Alkohol","Aldehyd","Keton","Carbonsäure","Ester"];
const groups = {e:"Elektrochemie",o:"Organische Chemie"};
const esc = s => String(s ?? "").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const split = s => s.split("|");
const blank = () => ({work:{},done:{},answers:{},marks:{}});
let state = blank();
try {const saved=JSON.parse(localStorage.getItem(STORE)); if(saved) for(const key of Object.keys(state)) state[key]=saved[key]||{};} catch{}
function save(){try{localStorage.setItem(STORE,JSON.stringify(state));}catch{}}
function obj(key){return state.work[key] ||= {value:null,feedback:"",hint:false};}
function go(name){ if(location.hash==="#"+name) render(); else location.hash=name; }
const read = id => document.getElementById(id);
const bind = (id,fn) => {const e=read(id); if(e)e.addEventListener("click",fn);};
const progress = (n,total) => '<div class="bar" role="progressbar" aria-label="Gelöste Übungen" aria-valuenow="'+n+'" aria-valuemax="'+total+'"><i style="width:'+100*n/total+'%"></i></div>';
const back=(where,caption)=>'<a class="crumb" href="#'+where+'">'+caption+'</a>';
const exerciseKey=(m,i)=>(m.revision || m.id)+"-"+i;
const qDone = (m,i) => Boolean(state.done[exerciseKey(m,i)]);
const doneModule = m => m.qs.filter((_,i)=>qDone(m,i)).length;
const act = (id,caption,cls="")=>'<button id="'+id+'" class="'+cls+'" type="button">'+caption+'</button>';
const heroArt='<img class="lab-hero" src="bilder/wassermodell.webp" alt="Räumliches Wassermodell auf einem Labortisch">';
function modelRod(x,y,endX,endY,order,width,height) {
 const dx=endX-x, dy=endY-y;
 const style="left:"+100*x/width+"%;top:"+100*y/height+"%;width:"+100*Math.hypot(dx,dy)/width+"%;transform:rotate("+Math.atan2(dy,dx)+"rad) translateY(-50%)";
 return '<span class="model-rod" data-order="'+order+'" aria-hidden="true" style="'+style+'">'+'<i></i>'.repeat(order)+'</span>';
}
function modelBall(symbol,label,x,y,width,height) {
 return '<span class="ball model-ball ball-'+symbol+'" style="left:'+100*x/width+'%;top:'+100*y/height+'%">'+esc(label)+'</span>';
}
function home(){
 const count=MODULES.reduce((n,m)=>n+doneModule(m),0),total=MODULES.reduce((n,m)=>n+m.qs.length,0);
 main.innerHTML='<section class="hero"><div><p class="eyebrow">Oberstufe · Kurze Wiederholung</p><h1>Grundlagencheck</h1><p class="sub">Wiederhole Grundlagen, bevor du die anspruchsvolleren Aufgaben in der Werkstatt löst.</p><div class="actions cta"><a class="button primary" href="#'+(MODULES.find(m=>doneModule(m)<m.qs.length)?.id||"wasser")+'">Interaktiv üben</a><a class="button" href="#start">Zu den Werkstätten</a></div></div>'+heroArt+'</section><p class="muted small">'+count+' von '+total+' Übungen gelöst</p>'+progress(count,total)+'<div class="grid">'+Object.entries(groups).map(([k,g])=>'<section class="lane '+(k==="o"?'org':'')+'"><h2>'+g+'</h2>'+MODULES.filter(m=>m.group===k).map(m=>'<a class="module" href="#'+m.id+'"><div class="meta"><strong>'+m.title+'</strong><span class="count">'+doneModule(m)+' / '+m.qs.length+'</span></div><span class="muted">'+m.desc+'</span></a>').join("")+'</section>').join("")+'</div><details class="panel"><summary>Was kommt dran?</summary><p>Elektrolyse, PEM-Brennstoffzelle, organische Stoffklassen, cis-trans-Isomerie, Elektronegativität, Bindungsarten und Mischbarkeit. Die nummerierte Selbst-Checkliste führt dich zu den passenden Übungen.</p><a class="button" href="#checkliste">Selbst-Checkliste öffnen</a></details>';
}
function polDiagram(c) {
 const symbols={HCl:["H","Cl"],"CO₂":["O","C","O"],"H₂O":["H","O","H"],"Cl₂":["Cl","Cl"]}[c];
 if(!symbols)return "";
 const coords=symbols.length===2?[[124,82],[276,82]]:c==="H₂O"?[[118,120],[200,57],[282,120]]:[[64,82],[200,82],[336,82]];
 const rods=coords.slice(1).map((p,i)=>modelRod(...coords[i],...p,c==="CO₂"?2:1,400,166)).join("");
 const balls=symbols.map((s,i)=>modelBall(s,s,...coords[i],400,166)).join("");
 return '<div class="visual"><div class="molecule-scene" role="img" aria-label="'+esc(c+(c==="H₂O"?" gewinkelt":" linear"))+'">'+rods+balls+'</div></div>';
}
function model(m){
 if(m.id==="wasser")return '<details class="visual" id="gasModel"><summary>Gasentwicklung im Modell beobachten</summary><label class="field" for="duration">Elektrolysedauer (Modell bei konstanter Stromstärke)<input class="slider" id="duration" type="range" min="0" max="60" step="5" value="0"></label><p><output id="seconds">0 s</output></p><div class="gas"><div>Minuspol <b id="minGas">0 mL</b></div><div>Pluspol <b id="plusGas">0 mL</b></div></div><p class="muted small">Idealisierte Werte bei gleichem Druck und gleicher Temperatur.</p></details>';
 if(m.id==="zelle")return '<details class="visual" id="pemModel"><summary>Teilchenweg im Modell verfolgen</summary><img class="equipment-photo" src="bilder/brennstoffzelle.webp" alt="Modell einer Brennstoffzelle mit Membran, Gasschläuchen und Motor"><div class="carrier-route" id="epath" hidden>H₂-Elektrode　→　Motor　→　O₂-Elektrode</div><div class="carrier-route" id="hpath" hidden>H₂-Elektrode　→　Membran　→　O₂-Elektrode</div><div class="actions">'+act("showE","Elektronen e⁻")+act("showH","Protonen H⁺")+'</div><p id="pemText" class="muted" aria-live="polite"></p></details>';
 return "";
}
// Keep a learner's display order stable while retaining the original answer IDs.
const answerSeed=(()=>{
 try{
  const key=STORE+"/antwortreihenfolge";
  const saved=localStorage.getItem(key);
  if(saved)return saved;
  const seed=Math.random().toString(36).slice(2);
  localStorage.setItem(key,seed);
  return seed;
 }catch{return "offline";}
})();
function answerOrder(items,key,solutionRank){
 const order=items.map((_,i)=>i);
 let seed=2166136261;
 for(const ch of answerSeed+"/"+key)seed=Math.imul(seed^ch.charCodeAt(0),16777619)>>>0;
 for(let i=order.length-1;i>0;i--){
  seed=(Math.imul(seed,1664525)+1013904223)>>>0;
  const j=Math.floor((seed/4294967296)*(i+1));
  [order[i],order[j]]=[order[j],order[i]];
 }
 // Ignore distractors when checking if a matching deck still gives away the sequence.
 if(solutionRank){
  const ranked=order.filter(i=>solutionRank(i)>=0);
  if(ranked.length>1&&solutionRank(ranked[0])<solutionRank(ranked.at(-1))&&ranked.every((v,k)=>!k||solutionRank(ranked[k-1])<=solutionRank(v))){
   const a=order.indexOf(ranked[0]),b=order.indexOf(ranked.at(-1));
   [order[a],order[b]]=[order[b],order[a]];
  }
 }
 return order;
}
const select=(id,opts,value,title=null,orderGroup=id)=>'<select id="'+id+'" aria-label="'+esc(title||"Auswahl")+'"><option value="">Auswählen</option>'+(opts.every(o=>/^\d+$/.test(o))?opts:answerOrder(opts,location.hash+"/"+orderGroup,id==="class"?j=>j:null).map(j=>opts[j])).map(o=>'<option'+(String(value)===o?' selected':'')+'>'+esc(o)+'</option>').join("")+'</select>';
const field=(id,label,html)=>'<label for="'+id+'" class="field"><span>'+label+'</span>'+html+'</label>';
function evaluation(q,v){
 const [type,,correct,opts]=q;
 if(type==="eq"){
   if(v.some(x=>x===""))return ["missing","Setze zuerst alle Koeffizienten ein (auch die 1)."];
   if(v.join("|")===correct)return ["good",""];
   const atoms={"H⁺":[1,0,1],"e⁻":[0,0,-1],"H₂":[2,0,0],"O₂":[0,2,0],"H₂O":[2,1,0]};
   const [l,r]=opts.split(">").map(split); const sum=(species,c)=>species.reduce((s,t,i)=>s.map((n,j)=>n+atoms[t][j]*Number(c[i])),[0,0,0]);
   const a=sum(l,v.slice(0,l.length)),b=sum(r,v.slice(l.length)); const mismatch=["H-Atome","O-Atome","Gesamtladung"].filter((_,j)=>a[j]!==b[j]);
   return ["bad",mismatch.length?"Noch nicht ausgeglichen: "+mismatch.join(", ")+".":"Atome und Ladungen stimmen. Gib die kleinsten ganzen Koeffizienten an."];
 }
 if(type==="class"){
   if(!v[0]?.length||!v[1])return ["missing","Markiere das Merkmal und wähle eine Stoffklasse."];
   const valid=correct.split(",").map(Number), marks=v[0]; const ok=marks.every(i=>valid.includes(i))&&valid.every(i=>marks.includes(i));
   if(ok&&v[1]===opts)return ["good",""];
   return ["bad",!ok&&v[1]===opts?"Die Stoffklasse stimmt. Markiere noch genau das entscheidende Merkmal (beim Alkan beide C–C-Bindungen).":ok?"Das markierte Merkmal stimmt. Überprüfe noch die Stoffklasse.":"Überprüfe das markierte Merkmal und die Stoffklasse."];
 }
 if(type==="polar"){
   if(v.some(x=>!String(x).trim()))return ["missing","Fülle alle vier Felder aus."];
   const a=split(correct), num=/^(?:\d+(?:[,.]\d+)?|[,.]\d+)$/.test(v[0].trim())?Number(v[0].trim().replace(",",".")):NaN, mismatch=[];
   if(!Number.isFinite(num)||Math.abs(num-Number(a[0]))>.005)mismatch.push("ΔEN");
   ["Bindungspolarität","δ⁻","δ⁺"].forEach((label,i)=>{if(v[i+1]!==a[i+1])mismatch.push(label);});
   return mismatch.length?["bad","Prüfe noch: "+mismatch.join(", ")+"."]:["good",""];
 }
 if(type==="build"){
   if(v.some(x=>x===""))return ["missing","Setze alle drei Namensbausteine ein."];
   const check=["Stamm","Positionszahl","Endung"].filter((_,i)=>v[i]!==split(correct)[i]);
   return check.length?["bad","Prüfe: "+check.join(", ")+"."]:["good",""];
 }
 if(type==="multi"){
   if(!v.length)return ["missing","Wähle die passenden Gerüste aus."];
   const selected=v.slice().sort((a,b)=>a-b).join("|");
   return [correct,...(q[6]||[])].includes(selected)?["good",""]:["bad","Zähle die C-Atome und prüfe, ob zwei gewählte Formeln dasselbe Gerüst beschreiben."];
 }
 if(!v)return ["missing","Wähle zuerst eine Antwort."];
 return v===correct?["good",""]:["bad","Das passt noch nicht. Nutze den Tipp oder versuch es erneut."];
}
function exercise(m,i){
 const q=m.qs[i], [type,title,answer,options,tip,why]=q, key=exerciseKey(m,i), d=obj(key);
 if(d.value===null)d.value=({class:[[],""],polar:["","","",""],eq:Array(split(options.replace(">", "|")).length).fill(""),build:["","",""],multi:[]})[type]??"";
 const v=d.value;
 let task=esc(title), ui="";
 if(type==="class"){
   task="Welches Merkmal zeigt die Stoffklasse?";
   ui='<p>Markiere die passende Stelle in der Formel. Bei einem Alkan markierst du beide C–C-Bindungen.</p><div class="row tokens">'+split(title).map((token,j)=>'<button type="button" data-pick="'+j+'" aria-pressed="'+v[0].includes(j)+'" aria-label="'+esc("Formelteil "+(j+1)+": "+token)+'">'+esc(token)+'</button>').join("")+'</div>'+field("class","Stoffklasse",select("class",classes,v[1],"Stoffklasse"));
 }else if(type==="eq"){
   let j=0; ui='<div class="row eq">'+options.split(">").map((s,side)=>split(s).map((x,k)=>{const a=j++;return (k?'<span>+</span>':'')+'<span class="atom">'+select("eq"+a,["1","2","3","4","5","6","8"],v[a],"Koeffizient für "+x+" auf der "+(side?"Produkt-":"Edukt")+"seite")+esc(x)+'</span>';}).join("")).join('<span aria-label="ergibt">→</span>')+'</div>';
 }else if(type==="build"){
   ui='<div class="row">'+split(options).map((s,j)=>field("nm"+j,["Stamm","Positionszahl","Endung"][j],select("nm"+j,s.split(","),v[j],["Stamm","Positionszahl","Endung"][j]))).join("")+'</div>';
   if(v.every(Boolean))ui+='<p class="muted">Dein Name: '+esc(v[0]+"-"+v[1]+v[2])+'</p>';
 }else if(type==="polar"){
   const [a,b,geom,en]=split(title), label=title.startsWith("H|Cl")?"HCl":title.startsWith("C|O")?"CO₂":title.startsWith("H|O")?"H₂O":"Cl₂";
   task=esc(label+" · Bindung und Partialladungen prüfen");
   ui='<p>'+esc(geom)+'</p><p><strong>EN-Werte:</strong> '+esc(en)+'</p>'+polDiagram(label)+
   field("delta","1. ΔEN = Betrag der Differenz",'<input class="numeric" id="delta" type="text" inputmode="decimal" maxlength="8" value="'+esc(v[0])+'" placeholder="z. B. 0,50">')+
   field("bond","2. Bindung",select("bond",["polar","unpolar"],v[1],"Bindung"))+
   field("minus","3. Welches Atom trägt δ⁻?",select("minus",[...new Set([a,b]),"keins"],v[2],"Welches Atom trägt δ⁻?"))+
   field("plus","4. Welches Atom trägt δ⁺?",select("plus",[...new Set([a,b]),"keins"],v[3],"Welches Atom trägt δ⁺?"));
 }else{
   const choices=split(options);
   if(type==="mix")task="Mischprobe: "+task;
   ui=(type==="mix"?'<p>Die virtuelle Probe kombiniert gleiche Volumina. Was erwartest du nach dem Mischen und Absetzen?</p>':'')+'<div class="options">'+answerOrder(choices,key).map(j=>'<button data-pick="'+j+'" type="button" aria-pressed="'+(type==="multi"?v.includes(j):v===choices[j])+'">'+esc(choices[j])+'</button>').join("")+'</div>';
 }
 const last=i===m.qs.length-1, all=doneModule(m);
 const modelState={open:false,range:0}; const old=main.querySelector(".visual details,details.visual");
 if(old&&old.id&&(old.id==="gasModel"||old.id==="pemModel")){modelState.open=old.open;modelState.range=read("duration")?.value||0;}
 const check=m.qs.map((_,j)=>'<button aria-label="Aufgabe '+(j+1)+(qDone(m,j)?', gelöst':'')+'" '+(j===i?'aria-current="step"':'')+' class="'+(qDone(m,j)?'done ':'')+(j===i?'selected':'')+'" type="button" data-jump="'+j+'">'+(j+1)+'</button>').join("");
 main.innerHTML=back("basis","Zum Grundlagencheck")+'<p class="eyebrow">'+groups[m.group]+' · Interaktiv</p><h1>'+m.title+'</h1><p class="sub">'+m.desc+'</p><p class="muted">'+all+' von '+m.qs.length+' gelöst</p>'+progress(all,m.qs.length)+model(m)+'<div class="pills" aria-label="Aufgabe wählen">'+check+'</div><section class="prompt"><p class="eyebrow">Aufgabe '+(i+1)+' / '+m.qs.length+'</p><h2>'+task+'</h2>'+ui+'<div class="actions">'+act("check",type==="mix"?"Virtuell mischen":"Antwort prüfen","primary")+act("hint",d.hint?"Tipp ausblenden":"Tipp anzeigen","quiet")+(TEST?act("demo","Richtige Antwort einsetzen","quiet"):"")+'</div>'+(d.hint?'<p class="hint">'+esc(tip)+'</p>':'')+'<div id="result" aria-live="polite">'+feedbackHTML(q,d.feedback,d.message||"")+'</div><div class="actions caseJump">'+(i>0?act("prev","Vorige Aufgabe","quiet"):"")+(last?'<a class="button next" href="#basis">Zum Grundlagencheck</a>':act("next","Nächste Aufgabe","next"))+'</div></section>';
 if(old&&read(old.id)){read(old.id).open=modelState.open;if(read("duration"))read("duration").value=modelState.range;}
 if(read("duration")){const gas=()=>{const t=Number(read("duration").value);read("seconds").textContent=t+" s";read("minGas").textContent=(.4*t).toLocaleString("de-DE")+" mL";read("plusGas").textContent=(.2*t).toLocaleString("de-DE")+" mL";};read("duration").addEventListener("input",gas);gas();}
 for(const [id,path,txt] of [["showE","epath","Elektronen fließen von der Anode über den Verbraucher zur Kathode."],["showH","hpath","Protonen gelangen durch die Membran von der Anode zur Kathode."]]){
   bind(id,()=>{read("epath").hidden=path!=="epath";read("hpath").hidden=path!=="hpath";read("pemText").textContent=txt;read("showE").setAttribute("aria-pressed",path==="epath");read("showH").setAttribute("aria-pressed",path==="hpath");});
 }
 function changed(){d.feedback="";d.message="";save();read("result").innerHTML="";}
 for(const el of main.querySelectorAll("[data-pick]")){
   el.addEventListener("click",()=>{
     const j=Number(el.dataset.pick);
     if(type==="class"||type==="multi"){const target=type==="class"?d.value[0]:d.value; const k=target.indexOf(j); if(k<0)target.push(j);else target.splice(k,1);el.setAttribute("aria-pressed",String(k<0));}
     else{d.value=split(options)[j];for(const b of main.querySelectorAll("[data-pick]"))b.setAttribute("aria-pressed",b===el);}
     changed();
   });
 }
 const bindField=(id,set)=>{read(id)?.addEventListener(id==="delta"?"input":"change",e=>{set(e.target.value);changed();if(type==="build"){const out=read("namePreview");if(out)out.textContent=d.value.every(Boolean)?"Dein Name: "+d.value[0]+"-"+d.value[1]+d.value[2]:"";}});};
 if(type==="build"){
   const nm=read("nm0").closest(".row"); const existing=nm.nextElementSibling;
   if(existing?.classList.contains("muted"))existing.id="namePreview";else nm.insertAdjacentHTML("afterend",'<p id="namePreview" class="muted" aria-live="polite"></p>');
 }
 if(type==="class")bindField("class",x=>d.value[1]=x);
 if(type==="eq"||type==="build")d.value.forEach((_,j)=>bindField((type==="eq"?"eq":"nm")+j,x=>d.value[j]=x));
 if(type==="polar")["delta","bond","minus","plus"].forEach((id,j)=>bindField(id,x=>d.value[j]=x));
 bind("check",()=>{
   const [status,msg]=evaluation(q,d.value);d.feedback=status;d.message=msg; if(status==="good")state.done[key]=true;
   save();if(status==="good"){exercise(m,i);read("check").focus({preventScroll:true});}
   read("result").innerHTML=feedbackHTML(q,status,msg);
 });
 bind("hint",()=>{d.hint=!d.hint;save();exercise(m,i);read("hint").focus({preventScroll:true});});
 bind("prev",()=>go(m.id+"/"+i)); bind("next",()=>go(m.id+"/"+(i+2)));
 for(const b of main.querySelectorAll("[data-jump]"))b.addEventListener("click",()=>go(m.id+"/"+(Number(b.dataset.jump)+1)));
 bind("demo",()=>{d.value=type==="class"?[answer.split(",").map(Number),options]:type==="multi"?split(answer).map(Number):["eq","build","polar"].includes(type)?split(answer):answer;d.feedback="";d.message="";save();exercise(m,i);read("check").focus({preventScroll:true});});
}
function feedbackHTML(q,status,msg){
 if(!status)return "";
 const [type,,correct,,,why]=q;
 const good=status==="good",mixed=type==="mix"&&status!=="missing";
 const lab=mixed?'<img class="sample-photo" src="bilder/'+(correct==="zwei Phasen"?'zwei-phasen':'eine-phase')+'.webp" alt="Modellansicht der Mischprobe"><p><strong>Beobachtung:</strong> '+esc(correct==="gut mischbar"?"Eine gleichmäßige Phase":"Zwei getrennte Phasen")+'.</p>':'';
 return '<div class="feedback '+(good?"good":status==="bad"?"bad":"")+'"><p><strong>'+ (good?"Richtig.":status==="missing"?"Noch nicht vollständig.":mixed?"Deine Vorhersage passt noch nicht.":"Noch nicht ganz.")+'</strong></p>'+lab+'<p>'+esc(good||mixed?why:msg)+'</p></div>';
}
function solutionDrawing(t){
 if(t.drawing!=="but2en")return "";
 return '<div class="stereo-solutions">'+["cis","trans"].map(form=>{
   const upper=form==="cis"?["CH₃","CH₃"]:["CH₃","H"];
   const labels=[...upper,...upper.map(s=>s==="H"?"CH₃":"H")];
   const points=[[42,33],[238,33],[42,127],[238,127]];
   const bonds=points.map(([x,y],j)=>modelRod(j%2?175:105,80,x,y,1,280,160)).join("");
   const ends=points.map(([x,y],j)=>modelBall(labels[j]==="H"?"H":"C",labels[j],x,y,280,160)).join("");
   return '<figure><figcaption>'+form+'-But-2-en</figcaption><div class="stereo-answer" role="img" aria-label="'+form+'-But-2-en: Die Methylgruppen liegen '+(form==="cis"?"auf derselben Seite":"auf entgegengesetzten Seiten")+' der Doppelbindung.">'+bonds+modelRod(105,80,175,80,2,280,160)+modelBall("C","C",105,80,280,160)+modelBall("C","C",175,80,280,160)+ends+'</div></figure>';
 }).join("")+'</div>';
}
function material(m){return '<section class="material"><h3>'+esc(m[0])+'</h3>'+m[1]+'</section>';}
const teacherSources = '<details class="panel"><summary>Für die Lehrkraft: geprüfte Aufgabenquellen</summary><ul class="rubric"><li><a href="https://www.bildung-mv.de/export/sites/bildungsserver/.galleries/dokumente/pruefungen/CHEMIE_Musterpruefung-Grundkurs.pdf#page=6">Musterabitur Mecklenburg-Vorpommern: Aufgabe 3.3</a>. Nur 3.3 mit M10 (PDF-Seite 14) einsetzen: Brennstoffzellen-Text und Schema fachlich vergleichen. Die anderen Teilaufgaben gehen über den Fokus hinaus.</li><li><a href="https://www.isb.bayern.de/fileadmin/user_upload/Gymnasium/IlluPA/C/IlluPA_Chemie_Beispielaufgaben_gA.pdf#page=2">ISB Bayern: A1.1 zu PEM-Elektrolyse</a>. Nur verwenden, wenn der PEM-Elektrolyseur oder der Transfer vom Hofmann-Apparat besprochen wurde. A1.2–4 hier weglassen.</li><li><a href="https://www.iqb.hu-berlin.de/media/exercise_files/Abituraufgaben_CHEMIE/2025GNOKmg2_Aufgabe.pdf#page=4">IQB 2025: „Die Chemie der Parfüme“, Material 1</a>. Nicht die Originalaufgabe übernehmen: Sie verlangt u. a. eine Erklärung über Wasserstoffbrücken. Als isolierten Impuls nur die Struktur aus M1 verwenden: Estergruppe markieren und Säure- und Alkoholrest zuordnen.</li></ul></details>';
function casesHome(){
 main.innerHTML=back("start","Zu den interaktiven Übungen")+'<p class="eyebrow">Selbstcheck mit Kriterien</p><h1>Klausurtraining</h1><div class="actions"><a class="button primary" href="#kurzprobe">Gemischte Kurzprobeklausur · 25–30 Min.</a><a class="button" href="#frei">Frei formulieren und zeichnen</a></div><p class="sub">'+CASES.length+' materialgestützte Übungsklausurfälle. Arbeite mit dem Material, notiere deine Antwort und vergleiche dann mit der Musterlösung. Die BE zeigen, wie stark die Teilaufgaben und Kriterien gewichtet sind.</p><div class="grid">'+CASES.map(c=>'<article class="case"><div class="chip">'+groups[c.group]+'</div><h2>'+esc(c.title)+'</h2><p>'+esc(c.intro)+'</p><p class="muted">'+c.min+' Min. · '+c.tasks.reduce((n,t)=>n+t.be,0)+' BE · '+c.tasks.filter((_,j)=>state.marks[c.id+"-"+j]?.reviewed).length+' / '+c.tasks.length+' verglichen</p><a class="button" href="#fall/'+c.id+'">Fall aufrufen</a></article>').join("")+'</div>'+(TEST?teacherSources:"");
}
function casePage(c){
 const total=c.tasks.reduce((n,t)=>n+t.be,0);
 main.innerHTML=back("klausur","Alle Klausurfälle")+'<p class="eyebrow">'+groups[c.group]+' · Eigene Übungsaufgabe</p><h1>'+esc(c.title)+'</h1><p class="sub">'+esc(c.intro)+'</p><p class="muted">'+c.min+' Min. · '+total+' BE · fiktiver Kontext mit didaktisch aufbereiteten Daten</p><div class="material-grid">'+c.materials.map(material).join("")+'</div>'+c.tasks.map((t,i)=>{
   const key=c.id+"-"+i,d=state.marks[key]||{reviewed:false,reveal:false};
   const canReveal=d.reveal||false;
   return '<section class="prompt" id="teilaufgabe-'+(i+1)+'" tabindex="-1"><p class="eyebrow">Teilaufgabe '+(i+1)+' · AFB '+esc(t.afb)+' · '+t.be+' BE</p><h2>'+esc(t.ask)+'</h2>'+field("write"+i,"Deine Antwort",'<textarea id="write'+i+'" autocomplete="off" spellcheck="false">'+esc(state.answers[key]||"")+'</textarea>')+'<div class="actions">'+act("reveal"+i,canReveal?"Musterlösung ausblenden":"Mit Musterlösung vergleichen","quiet")+'</div><p id="msg'+i+'" class="hint" aria-live="polite"></p><div id="solution'+i+'" class="feedback" '+(canReveal?"":"hidden")+'><h3>Musterlösung und Bewertungskriterien</h3>'+solutionDrawing(t)+'<ul class="rubric">'+t.rubric.map(([p,s])=>'<li>'+esc(s)+' <strong>('+p+' BE)</strong></li>').join("")+'</ul><label class="check" for="review'+i+'"><input id="review'+i+'" type="checkbox"'+(d.reviewed?" checked":"")+'> Ich habe meine Antwort verglichen.</label>'+'</div></section>';
 }).join("")+'<div class="panel"><h2>Dein Selbstcheck</h2><p id="scoring" aria-live="polite"></p><div class="actions"><a class="button" href="#klausur">Alle Klausurfälle</a>'+act("export","Meine Antworten als Text speichern","quiet")+'</div></div>';
 const summary=()=>{const checked=c.tasks.filter((_,i)=>state.marks[c.id+"-"+i]?.reviewed).length;read("scoring").textContent=checked+" von "+c.tasks.length+" Teilaufgaben verglichen.";};
 summary();
 c.tasks.forEach((t,i)=>{
   const key=c.id+"-"+i, d=state.marks[key]||={reviewed:false,reveal:false};
   read("write"+i).addEventListener("input",e=>{state.answers[key]=e.target.value;read("msg"+i).textContent="";
     if(d.reviewed||d.reveal){d.reviewed=false;d.reveal=false;read("solution"+i).hidden=true;read("review"+i).checked=false;read("reveal"+i).textContent="Mit Musterlösung vergleichen";summary();}save();});
   bind("reveal"+i,()=>{
     const el=read("solution"+i);
     if(el.hidden&&!TEST&&!(state.answers[key]||"").trim()){read("msg"+i).textContent="Schreib zuerst eine eigene Antwort oder einen konkreten Lösungsansatz.";read("write"+i).focus();return;}
     el.hidden=!el.hidden;d.reveal=!el.hidden;save();read("reveal"+i).textContent=d.reveal?"Musterlösung ausblenden":"Mit Musterlösung vergleichen";
   });
   read("review"+i).addEventListener("change",e=>{d.reviewed=e.target.checked;save();summary();});
 });
 bind("export",()=>{
   const data=[c.title,...c.tasks.flatMap((t,i)=>["", "Teilaufgabe "+(i+1)+": "+t.ask,state.answers[c.id+"-"+i]||"(leer)"])].join("\n");
   const u=URL.createObjectURL(new Blob([data],{type:"text/plain;charset=utf-8"}));
   const a=document.createElement("a");a.href=u;a.download=c.id+"-antworten.txt";a.click();setTimeout(()=>URL.revokeObjectURL(u),2000);
 });
}
function render(){
 const raw=(location.hash||"#start").slice(1),[id,param,step]=raw.split("/");
 if(TEST)read("student").href=location.pathname+location.hash;
 const m=MODULES.find(x=>x.id===id);
 if(m){const first=m.qs.findIndex((_,i)=>!qDone(m,i));const ix=param?Number(param)-1:Math.max(first,0);exercise(m,Number.isInteger(ix)&&ix>=0&&ix<m.qs.length?ix:0);}
 else if(id==="werk"){const w=WERKSTATT.find(x=>x.id===param);if(!w)werkHome();else{const first=w.tasks.findIndex((_,j)=>!werkState[wgKey(w,j)]?.done);const j=step?Number(step)-1:Math.max(first,0);werkPage(w,Number.isInteger(j)&&j>=0&&j<w.tasks.length?j:0);}}
 else if(id==="checkliste")checklistPage(); else if(id==="einstieg")checkPage(param); else if(id==="frei")freePage(param); else if(id==="kurzprobe")examPage(); else if(id==="klausur")casesHome(); else if(id==="fall"){const c=CASES.find(x=>x.id===param);if(c)casePage(c);else casesHome();}else if(id==="basis")home();else werkHome();
 const target=id==="fall" && step && read("teilaufgabe-"+step);
 if(target){target.focus({preventScroll:true});target.scrollIntoView({block:"start"});}else{window.scrollTo(0,0);main.focus({preventScroll:true});}
}
if(TEST){read("testbar").hidden=false;}
const skipLink=document.querySelector(".skip");
skipLink.addEventListener("click",event=>{event.preventDefault();main.focus();main.scrollIntoView({block:"start"});});
bind("reset",()=>{if(confirm("Fortschritt in dieser Ansicht wirklich zurücksetzen?")){state=blank();werkState={};wSave();save();render();}});
window.addEventListener("hashchange",render);
window.addEventListener("DOMContentLoaded",render,{once:true});
