"use strict";

const trainingLink = (route, label) => '<a class="button" href="#'+route+'">'+esc(label)+'</a>';
const attempt = key => state.work["training/"+key] ||= {};
function restartAttempt(key, route) {
  if (!confirm("Diesen Versuch mit allen zugehörigen Eingaben neu beginnen?")) return;
  delete state.work["training/"+key];
  save();
  go(route);
}
function practiceFor(q, answer) {
  return trainingLink(q.routes?.[answer] || q.route, q.labels?.[answer] || q.practice);
}
function checkPage(step) {
  const data = attempt("check");
  const pending = CHECK.findIndex((q,i) => data[q.key ?? i]?.ok === undefined);
  const index = step && /^[1-6]$/.test(step) ? Number(step)-1 : pending;
  if (index < 0 || step === "ergebnis" && pending < 0) {
    const gaps = CHECK.map((q,i)=>({q, a:data[q.key ?? i]})).filter(x=>!x.a.ok);
    main.innerHTML = back("start","Zur Startseite")+'<h1>Dein Übungsplan</h1><p>'+ (CHECK.length-gaps.length)+' von '+CHECK.length+' Themen im ersten Versuch sicher.</p>'+
      (gaps.length ? gaps.map(({q,a})=>'<section class="panel"><h2>'+esc(q.title)+'</h2><p>'+esc(q.why)+'</p>'+practiceFor(q,a.pick)+'</section>').join("") :
       '<p>Du hast alle sechs Aufgaben gelöst. Erprobe dein Wissen jetzt in der gemischten Kurzprobeklausur.</p>')+
      '<div class="actions">'+trainingLink("kurzprobe","Zur Kurzprobeklausur")+act("retry","Einstiegscheck wiederholen","quiet")+'</div>';
    bind("retry",()=>restartAttempt("check","einstieg"));
    return;
  }
  const q = CHECK[index], a = data[q.key ?? index] ||= {};
  const finished = a.ok !== undefined;
  const title = '<p class="eyebrow">Aufgabe '+(index+1)+' von '+CHECK.length+' · '+esc(q.title)+'</p>';
  let input;
  if (q.choices) {
    input = finished ? '<p>Deine erste Antwort: <strong>'+esc(q.choices[a.pick])+'</strong></p>' :
      '<div class="options">'+answerOrder(q.choices,"check/"+index).map(j=>act("option"+j,esc(q.choices[j]))).join("")+'</div>';
  } else {
    input = finished || a.compared ? '<p class="written-answer"><strong>Dein Ansatz</strong><br>'+esc(a.text)+'</p>' :
      field("draft","Dein Lösungsansatz",'<textarea id="draft">'+esc(a.text || "")+'</textarea>')+act("compare","Mit Kriterien vergleichen");
  }
  main.innerHTML = back("start","Zur Startseite")+'<h1>Einstiegscheck</h1><p class="muted">10–12 Minuten · Antworte zuerst ohne Hilfe.</p><section class="prompt">'+title+'<h2>'+esc(q.ask)+'</h2>'+input+
    ((finished || a.compared) ? '<div class="feedback"><strong>'+(finished?(a.ok?"Sicher gelöst":"Zum Wiederholen vorgemerkt"):"Vergleiche deinen Ansatz")+'</strong><p>'+esc(q.why)+'</p></div>':'')+
    (!finished && a.compared ? '<div class="actions">'+act("secure","Alle Kriterien erfüllt")+act("repeat","Noch üben")+'</div>':'')+
    (finished ? '<div class="actions">'+practiceFor(q,a.pick)+trainingLink(pending<0?"einstieg/ergebnis":"einstieg/"+(pending+1),pending<0?"Meinen Übungsplan ansehen":"Weiter im Check")+'</div>':'')+
    '<p class="hint" id="notice" role="status"></p></section>';
  function record(ok) { a.ok=ok; save(); checkPage(String(index+1)); }
  if (q.choices && !finished) q.choices.forEach((_,j)=>bind("option"+j,()=>{a.pick=j;record(j===q.right);}));
  read("draft")?.addEventListener("input",e=>{a.text=e.target.value;save();});
  bind("compare",()=>{
    if (!a.text?.trim() && !TEST) {read("notice").textContent="Notiere zuerst einen eigenen Ansatz.";read("draft").focus();return;}
    a.compared=true;save();checkPage(String(index+1));
  });
  bind("secure",()=>record(true));
  bind("repeat",()=>record(false));
}

function responseInput(id, answer, locked) {
  return field(id,"Dein Lösungsweg",'<textarea class="written-answer" id="'+id+'" '+(locked?'readonly':'')+'>'+esc(answer.text || "")+'</textarea>')+
    '<label class="check"><input id="'+id+'-paper" type="checkbox" '+(answer.paper?'checked ':'')+(locked?'disabled':'')+'> Auf Papier bearbeitet</label>';
}
function bindResponse(id, answer) {
  read(id).addEventListener("input",e=>{answer.text=e.target.value;save();});
  read(id+"-paper").addEventListener("change",e=>{answer.paper=e.target.checked;save();});
}
function needsAnswer(answer) { return !TEST && !answer.paper && !answer.text?.trim(); }
function criteriaList(items, answer) {
  return '<ul class="rubric">'+items.map((item,j)=>'<li><label class="check"><input type="checkbox" data-criterion="'+j+'" '+(answer.criteria?.[j]?'checked':'')+'> '+esc(item)+'</label></li>').join("")+'</ul>';
}
function freePage(id) {
  const q = FREE_TASKS.find(t=>t.id===id);
  if (!q) {
    main.innerHTML=back("start","Zur Startseite")+'<h1>Frei formulieren und zeichnen</h1><p>Arbeite ohne Vorgaben im Antwortfeld oder auf Papier. Vergleiche anschließend deinen Lösungsweg.</p><div class="grid">'+
      FREE_TASKS.map(t=>'<section class="case"><h2>'+esc(t.title)+'</h2><p>'+esc(t.ask)+'</p>'+trainingLink("frei/"+t.id,"Aufgabe öffnen")+'</section>').join("")+'</div>';
    return;
  }
  const key="frei/"+id, a=attempt(key);
  main.innerHTML=back("frei","Beide freien Aufgaben")+'<h1>'+esc(q.title)+'</h1>'+(q.material || "")+'<section class="prompt"><p>'+esc(q.ask)+'</p>'+
    responseInput("solution-draft",a,a.submitted)+
    (a.submitted?'<div class="feedback"><h2>Deinen Lösungsweg prüfen</h2><p>Markiere, welche Kriterien dein erster Ansatz erfüllt.</p>'+criteriaList(q.criteria,a)+'</div><div class="actions">'+trainingLink(q.route,q.practice)+trainingLink("frei","Zu beiden Aufgaben")+act("retry","Erneut versuchen","quiet")+'</div>':
    act("submit","Mit Musterlösung vergleichen","primary"))+'<p class="hint" id="notice" role="status"></p></section>';
  if (a.submitted) {
    main.querySelectorAll("[data-criterion]").forEach(box=>box.addEventListener("change",()=>{(a.criteria ||= {})[box.dataset.criterion]=box.checked;save();}));
    bind("retry",()=>restartAttempt(key,key));
  } else {
    bindResponse("solution-draft",a);
    bind("submit",()=>{
      if(needsAnswer(a)){read("notice").textContent="Trage deinen Ansatz ein oder bestätige die Bearbeitung auf Papier.";read("solution-draft").focus();return;}
      a.submitted=true;save();render();
    });
  }
}

function examPage() {
  const a=attempt("kurzprobe");
  // Finish started attempts with the materials their answers refer to.
  if (!a.version) a.version=(a.submitted || Object.values(a).some(x=>x?.text?.trim() || x?.paper)) ? 1 : 2;
  const blocksForAttempt=a.version===2?MINI_KURS:MINI;
  const sum = rubric=>rubric.reduce((n,[p])=>n+p,0);
  const blocks = blocksForAttempt.map((b,i)=>{
    const total=b.tasks.reduce((n,t)=>n+sum(t.rubric),0);
    const tasks=b.tasks.map((t,j)=>{
      const key=(i+1)+"."+(j+1), answer=a[key] ||= {};
      return '<section class="prompt"><p class="eyebrow">Aufgabe '+key+' · '+sum(t.rubric)+' BE</p><p><strong>'+esc(t.op)+'</strong> '+esc(t.rest)+'</p>'+
        responseInput("task-"+i+"-"+j,answer,a.submitted)+(a.submitted?'<div class="feedback"><h3>Musterlösung und Kriterien</h3>'+solutionDrawing(t)+'<ul class="rubric">'+
        t.rubric.map(([p,s])=>'<li>'+esc(s)+' <strong>('+p+' BE)</strong></li>').join("")+'</ul></div>':'')+'</section>';
    }).join("");
    return '<section><h2>'+ (i+1)+'. '+esc(b.title)+' · '+total+' BE</h2><div class="material">'+b.material+'</div>'+tasks+'</section>';
  }).join("");
  main.innerHTML=back("klausur","Zum Klausurtraining")+'<h1>Gemischte Kurzprobeklausur</h1><p class="sub">25–30 Minuten · 20 BE · Elektrochemie und Organik</p><p>'+
    (a.submitted?"Vergleichen Sie Ihren ersten Lösungsweg mit den Kriterien bei jeder Teilaufgabe.":"Bearbeiten Sie beide Blöcke im Antwortfeld oder auf Papier. Die Musterlösungen öffnen sich gemeinsam nach der Abgabe.")+'</p>'+blocks+
    '<div class="actions">'+(a.submitted?act("retry","Kurzprobe erneut bearbeiten","quiet")+trainingLink("frei","Weiter frei üben"):act("submit","Kurzprobe abgeben und Lösungen öffnen","primary"))+'</div><p class="hint" role="status" id="notice"></p>';
  if (a.submitted) {bind("retry",()=>restartAttempt("kurzprobe","kurzprobe"));return;}
  blocksForAttempt.forEach((b,i)=>b.tasks.forEach((_,j)=>bindResponse("task-"+i+"-"+j,a[(i+1)+"."+(j+1)])));
  bind("submit",()=>{
    for (const [i,b] of blocksForAttempt.entries()) for (const [j] of b.tasks.entries()) {
      const key=(i+1)+"."+(j+1);
      if(needsAnswer(a[key])) {
        read("notice").textContent="Für Aufgabe "+key+" fehlt ein Ansatz oder die Bestätigung der Papierbearbeitung.";
        const box=read("task-"+i+"-"+j);box.setCustomValidity(read("notice").textContent);box.reportValidity();box.setCustomValidity("");return;
      }
    }
    a.submitted=true;save();render();
  });
}

