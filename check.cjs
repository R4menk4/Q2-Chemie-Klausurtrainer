const vm=require("node:vm"),fs=require("node:fs"),a=require("node:assert/strict");
const read=n=>fs.readFileSync("docs/"+n,"utf8");
const ctx=vm.createContext({URLSearchParams,location:{search:""},document:{querySelector(){return {};}}});
vm.runInContext(read("uebungen.js")+read("klausurfaelle.js")+read("app.js").split("\nif(TEST){read(\"testbar\")")[0]+"\nthis.x={MODULES,CASES,evaluation,feedbackHTML,polDiagram};",ctx);
const {MODULES,CASES,evaluation,feedbackHTML,polDiagram}=ctx.x;
let n=0;
for(const m of MODULES)for(const q of m.qs){
 n++;const [type,,correct,opts]=q;
 let right=correct,wrong="";
 if(type==="class"){right=[correct.split(",").map(Number),opts];wrong=[[99],opts];}
 if(type==="polar"){right=correct.split("|");right[0]=right[0].replace(".",",");wrong=[...right];wrong[3]="falsch";}
 if(type==="eq"){right=correct.split("|");wrong=[...right];wrong[0]="6"; a.equal(evaluation(q,right.map(x=>String(+x*2)))[1],"Atome und Ladungen stimmen. Gib die kleinsten ganzen Koeffizienten an.");}
 if(type==="build"){right=correct.split("|");wrong=[...right];wrong[0]="Falsch";}
 if(type==="multi"){right=correct.split("|").map(Number).reverse();wrong=[1];}
 if(type==="choice"||type==="mix"){a.ok(opts.split("|").includes(correct));wrong=opts.split("|").find(v=>v!==correct);}
 a.equal(evaluation(q,right)[0],"good",JSON.stringify(q));a.equal(evaluation(q,wrong)[0],"bad",JSON.stringify(q));
 a.ok(feedbackHTML(q,"good","").includes("Richtig"));
}
a.equal(n,43);a.equal(MODULES.length,8);a.equal(CASES.length,7);let be=0,sub=0;
for(const c of CASES)for(const t of c.tasks){a.equal(t.be,t.rubric.reduce((acc,[x])=>acc+x,0));be+=t.be;sub++;}
a.equal(be,140);a.equal(sub,28);a.ok(polDiagram("CO₂").includes('data-order="2"'));
console.log(n+" korrekte und "+n+" falsche Eingaben geprüft, "+sub+" Rubriken / "+be+" BE.");
const second=vm.createContext({URLSearchParams,location:{search:""},document:{querySelector(){return {};}}});
vm.runInContext(read("uebungen.js")+read("klausurfaelle.js")+read("app.js").split("\nif(TEST){read(\"testbar\")")[0]+"\n"+read("werkstatt-daten.js")+read("molekuelbau.js")+read("werkstatt.js")+"\nthis.x={WERKSTATT,boardCards,initialW,musterBausatz,wgEvaluate,circuitRuns,sameEntry,fmtFormula,bausatzUI,bondDrawingUI,boardUI,circuitUI};",second);
const w=second.x;
let wc=0;
for(const m of w.WERKSTATT)for(const q of m.tasks){
 wc++;
 const start=w.initialW(q);
 if(q.type!=="reflect")a.equal(w.wgEvaluate(q,start).ok,false,q.title);
 let answer;
 if(q.type==="board"){
   answer=w.boardCards(q).map(c=>c.row);
   a.match(w.boardUI(q,answer,null,null),/draggable="true"/);
 }else if(q.type==="graph"){
   answer=w.musterBausatz(q);
   a.match(w.bausatzUI(q,start,false),/H hinzufügen/);
   a.equal(w.wgEvaluate(q,{...answer,hs:answer.hs.map(()=>0)}).ok,false);
   if(q.layout==="kette5" || q.layout==="kette4"){
     a.equal(w.wgEvaluate(q,{...answer,orders:[...answer.orders].reverse(),hs:[...answer.hs].reverse()}).ok,true);
   }
 }else if(q.type==="stereo"){
   const cis=["H","H","CH₃","CH₃"], trans=["H","CH₃","CH₃","H"];
   answer=q.form==="cis"?cis:trans;
   a.equal(w.wgEvaluate(q,answer.slice().reverse()).ok,true);
   a.equal(w.wgEvaluate(q,q.form==="cis"?trans:cis).ok,false);
   a.equal(w.wgEvaluate(q,["H","H","H","H"]).ok,false);
 }else if(q.type==="entry"){answer=q.items.map(([,x])=>x.split("|").at(-1));}
 else if(q.type==="bondDrawing"){
   answer={charges:q.symbols.map((_,j)=>q.negative===null?"keine":j===q.negative?"δ⁻":"δ⁺"),direction:q.negative===null?"none":String(q.negative),start:null};
   a.equal(w.wgEvaluate(q,{...answer,charges:["",""]}).ok,false);
   a.equal(w.wgEvaluate(q,{...answer,direction:q.negative===null?"0":String(1-q.negative)}).ok,false);
   a.match(w.bondDrawingUI(q,answer),/data-endpoint="1"/);
 }else if(q.type==="circuit"){
   a.deepEqual(Array.from(q.trials,([,cfg])=>w.circuitRuns(cfg)),[true,false,false,false]);answer={i:0,pred:["ja","nein","nein","nein"],pass:[true,true,true,true],results:[]};
   a.match(w.circuitUI(q,answer),/Motorstromkreis/);
 }else{answer=q.items.map(()=>"Probeansatz");}
 a.equal(w.wgEvaluate(q,answer).ok,true,q.title);
}
a.equal(wc,47);a.ok(w.sameEntry("ETHYLPROPANOAT","Propansäureethylester|Ethylpropanoat"));a.ok(w.sameEntry("1,24","1.24"));a.ok(!w.sameEntry("0abc","0"));
a.doesNotMatch(read("app.js"),/Selbstbewertung|selbst vergeben/);a.doesNotMatch(read("klausurfaelle.js"),/chloridfrei/i);
console.log(wc+" Werkstattaufgaben, Molekülbau mit manuell ergänztem H und spiegelbildlichen Lösungen, alle Kartensets sowie Simulation und Polung geprüft.");

const training = vm.runInContext(read("training-daten.js")+"\n;({CHECK, FREE_TASKS, MINI})", second);
a.equal(training.CHECK.length, 6);
a.equal(training.FREE_TASKS.length, 2);
for (const task of [...training.CHECK, ...training.FREE_TASKS]) {
  for (const route of [task.route, ...(task.routes || [])]) {
    const [page, id, step] = route.split("/");
    a.equal(page, "werk");
    const workshop = w.WERKSTATT.find(module => module.id === id);
    a.ok(workshop?.tasks[Number(step)-1], "Ungültiges Übungsziel: "+route);
  }
  if (task.choices) a.ok(task.choices[task.right]);
}
a.deepEqual(Array.from(training.MINI, block =>
  block.tasks.flatMap(task => task.rubric).reduce((points,[value]) => points+value,0)
), [10,10]);
console.log("Einstiegscheck, beide freien Aufgaben, Übungsziele und BE der Kurzprobe geprüft.");
const list=vm.runInContext(read("checkliste.js")+"\nKOMPETENZEN",second);
const rows=Array.from(list).flatMap(([,items])=>Array.from(items));
a.deepEqual(rows.map(row=>row[0]),Array.from({length:23},(_,i)=>i+1).filter(id=>id!==11));
a.ok(rows.every(row=>row.length===3));
for (const [id,,route] of rows){
 const [page, item, step]=route.split("/");
 if(page==="werk")a.ok(w.WERKSTATT.find(m=>m.id===item)?.tasks[Number(step)-1], "Werkstattziel "+id);
 else if(page==="frei")a.ok(training.FREE_TASKS.some(t=>t.id===item));
 else if(page==="fall")a.ok(CASES.some(c=>c.id===item));
 else a.ok(MODULES.find(m=>m.id===page)?.qs[Number(item)-1]);
}
const currentMini=vm.runInContext("MINI_KURS",second);
a.deepEqual(Array.from(currentMini, b=>b.tasks.flatMap(t=>t.rubric).reduce((n,[p])=>n+p,0)),[10,10]);
console.log("Alle 22 Kompetenznummern, Sprungziele und die neue Kurzprobe geprüft.");


const polarityWorkshop=w.WERKSTATT.find(m=>m.id==="ladung");
a.equal(polarityWorkshop.tasks.filter(t=>t.type==="bondDrawing").length,4);
a.equal(polarityWorkshop.tasks.filter(t=>t.figures).length,1);
a.equal(rows.find(([n])=>n===19)[2],"werk/ladung/1");
a.equal(rows.find(([n])=>n===20)[2],"werk/ladung/5");

const targets=vm.runInContext("({KLAUSURZIELE,WEITERE_UEBUNGEN,competencyLinks})",second);
for(const [id,,route] of rows){
 const links=targets.competencyLinks(id,route);
 for(const target of targets.KLAUSURZIELE[id]){
   const [key,step]=target.split("/");
   a.ok(CASES.find(c=>c.id===key)?.tasks[Number(step)-1],target);
   a.ok(links.includes('href="#fall/'+target+'"'));
 }
 for(const r of [route,...(targets.WEITERE_UEBUNGEN[id]||[])])a.ok(links.includes('href="#'+r+'"'));
}
const selection=MODULES.flatMap(m=>m.qs).find(q=>q[0]==="multi");
a.equal(evaluation(selection,[4,3,0])[0],"good");
a.equal(evaluation(selection,[0,2,3,4])[0],"bad");
const chlorine=MODULES.flatMap(m=>m.qs).find(q=>q[0]==="polar"&&q[1].startsWith("Cl|Cl"));
for(const raw of [" ","0x0","abc"])a.notEqual(evaluation(chlorine,[raw,...chlorine[2].split("|").slice(1)])[0],"good");
for(const c of CASES)a.equal(c.tasks.reduce((n,t)=>n+t.be,0),20,c.title);
console.log("Alle Kompetenzlinks, gleichwertige Isomerzeichnungen und ungültige ΔEN-Eingaben geprüft.");
