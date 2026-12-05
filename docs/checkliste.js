"use strict";

const KOMPETENZEN = [
  ["Elektrolyse und Brennstoffzelle", [
    [1,"Ich kann beim Wasserelektrolyseur die Pole, Elektroden und entstehenden Gase in einem Schema zuordnen.","werk/anlage/1"],
    [2,"Ich kann die Teilgleichungen der sauren Wasserelektrolyse formulieren, Elektronen ausgleichen und die Gesamtgleichung bilden.","frei/elektrolyse"],
    [3,"Ich kann das Gasvolumenverhältnis H₂ : O₂ = 2 : 1 bei gleichem Druck und gleicher Temperatur herleiten, Sollwerte berechnen und Messabweichungen beurteilen.","werk/anlage/5"],
    [4,"Ich kann den äußeren Elektronenweg und den Protonenweg durch die PEM einzeichnen und erklären, wie eine Unterbrechung den Betrieb stört.","werk/diagnose/8"],
    [5,"Ich kann beide Teilgleichungen der PEM-Brennstoffzelle aufstellen und zur Gesamtgleichung zusammenfassen.","gleich/3"],
    [6,"Ich kann Elektrolyseur und Brennstoffzelle hinsichtlich Polung, Reaktionsrichtung und Energieumwandlung vergleichen. Ich kann Oxidation und Reduktion den Elektroden zuordnen.","werk/diagnose/3"]
  ]],
  ["Organische Stoffklassen", [
    [7,"Ich kann Alkane, Alkene und Alkine an den Bindungen im C-Gerüst unterscheiden.","klassen/1"],
    [8,"Ich kann die funktionellen Gruppen von Alkoholen, Aldehyden, Ketonen, Carbonsäuren und Estern in Strukturformeln erkennen und meine Zuordnung begründen.","klassen/4"],
    [9,"Ich kann aus einer Strukturformel den systematischen Namen ableiten und dabei Hauptkette, Nummerierung, Verzweigungen und funktionelle Gruppen berücksichtigen.","werk/etiketten/2"],
    [10,"Ich kann zu einem Namen die Strukturformel zeichnen und die H-Atome entsprechend den Bindigkeiten ergänzen.","werk/struktur/10"]
  ]],
  ["Isomerie", [
    [12,"Ich kann anhand der Summenformel und der Verknüpfung entscheiden, ob verschieden notierte Strukturformeln denselben Stoff oder Isomere darstellen.","werk/etiketten/4"],
    [13,"Ich kann Konstitutionsisomere zeichnen und Unterschiede in Gerüst, Stellung oder funktioneller Gruppe beschreiben.","werk/struktur/3"],
    [14,"Ich kann an beiden C-Atomen einer Doppelbindung prüfen, ob bei einem einfachen Alken cis-trans-Isomerie möglich ist.","werk/cistrans/1"],
    [15,"Ich kann cis- und trans-But-2-en zeichnen und die Namen anhand der Lage der beiden Methylgruppen zuordnen.","werk/cistrans/2"],
    [16,"Ich kann erklären, weshalb cis- und trans-But-2-en trotz gleicher Verknüpfung zwei Stoffe sind und welche Rolle die eingeschränkte Drehbarkeit der Doppelbindung spielt.","werk/cistrans/4"]
  ]],
  ["Elektronegativität und Polarität", [
    [17,"Ich kann Elektronegativität erklären und ΔEN als Betrag der Differenz zweier EN-Werte berechnen.","werk/en/1"],
    [18,"Ich kann Bindungen nach unserer Unterrichtsregel einteilen: ΔEN < 0,5 kovalent unpolar, 0,5 ≤ ΔEN < 1,7 kovalent polar, ΔEN ≥ 1,7 Ionenbindung.","werk/en/3"],
    [19,"Ich kann an einer polaren Bindung δ⁺ und δ⁻ zuordnen und den Bindungsdipol einzeichnen.","werk/ladung/1"],
    [20,"Ich kann für CO₂ und H₂O aus Molekülform und Richtung der Bindungsdipole ableiten, ob ein Gesamtdipol vorliegt.","werk/ladung/5"]
  ]],
  ["Löslichkeit und Mischbarkeit", [
    [21,"Ich kann mit der Faustregel „Gleiches löst sich in Gleichem“ für polare und unpolare Stoffpaare die Mischbarkeit vorhersagen.","werk/gemische/5"],
    [22,"Ich kann polare Gruppen und unpolare Reste vergleichen und die unterschiedliche Wasserlöslichkeit von Alkoholen anhand der Kettenlänge begründen.","werk/gemische/2"],
    [23,"Ich kann Ein- und Zweiphasenbefunde bei einem gegebenen Mischungsverhältnis auswerten und erklären, welche Aussagen über die gelöste Menge möglich sind.","werk/gemische/3"]
  ]]
];

// Jede Nummer verweist auf konkrete, einsbasierte Aufgaben im jeweiligen Fall.
const KLAUSURZIELE = {
  1:["schullabor/1"], 2:["schullabor/2"], 3:["schullabor/3","schullabor/4"],
  4:["modellfahrzeug/3"], 5:["modellfahrzeug/2"], 6:["speicher/3","modellfahrzeug/1"],
  7:["strukturkarten/1"], 8:["proben/1","lieferung/1"], 9:["lieferung/2"], 10:["strukturkarten/3"],
  12:["lieferung/3"], 13:["proben/3"], 14:["strukturkarten/2"],
  15:["strukturkarten/3"], 16:["strukturkarten/4"], 17:["trennung/1"], 18:["trennung/1"],
  19:["trennung/1"], 20:["trennung/2"], 21:["trennung/3"], 22:["trennung/3"], 23:["trennung/4"]
};
const WEITERE_UEBUNGEN = {
  2:["werk/anlage/4"], 3:["werk/anlage/6"], 4:["werk/diagnose/5"], 5:["gleich/4","gleich/6"],
  7:["klassen/2","klassen/3"], 8:["werk/etiketten/1"], 9:["werk/etiketten/3"],
  10:["frei/ester"], 13:["werk/struktur/5","werk/struktur/7"], 15:["werk/cistrans/3"],
  17:["werk/en/2"], 18:["werk/en/4"], 19:["werk/ladung/2"]
};
function exerciseLabel(route){
  const [page,id,step]=route.split("/");
  if(page==="werk")return WERKSTATT.find(m=>m.id===id).tasks[Number(step)-1].title;
  if(page==="frei")return FREE_TASKS.find(t=>t.id===id).title;
  if(page==="klassen")return "Stoffklasse erkennen · Formel "+id;
  return MODULES.find(m=>m.id===page).qs[Number(id)-1][1];
}
function competencyLinks(id,route){
  const practice=[route,...(WEITERE_UEBUNGEN[id]||[])].map(r=>'<a href="#'+r+'">'+esc(exerciseLabel(r))+'</a>');
  const cases=KLAUSURZIELE[id].map(r=>{
    const [caseId,step]=r.split("/");
    return '<a href="#fall/'+r+'">'+esc(CASES.find(c=>c.id===caseId).title)+' · Teilaufgabe '+step+'</a>';
  });
  return '<div class="kompetenz-ziele"><p><b>Üben</b> '+practice.join(" · ")+'</p><p><b>Klausurtraining</b> '+cases.join(" · ")+'</p></div>';
}
function checklistPage() {
  const ratings = attempt("kompetenzen");
  const levels = ["Offen","Noch üben","Mit Hilfe","Sicher"];
  main.innerHTML = back("start","Zur Startseite")+'<h1>Meine Selbst-Checkliste</h1><p class="sub">Schätze ein, was du schon kannst. Wähle zu jeder Kompetenz eine Übung oder springe direkt zur Teilaufgabe im Klausurtraining. Deine Einschätzung bleibt in diesem Browser gespeichert.</p><p id="k-stand" aria-live="polite"></p>'+
    KOMPETENZEN.map(([title,items])=>'<section class="panel"><h2>'+esc(title)+'</h2>'+items.map(([id,label,route])=>
      '<div class="kompetenz"><div><strong>Kompetenz '+id+'</strong><p>'+esc(label)+'</p>'+competencyLinks(id,route)+'</div><div class="actions">'+
      '<select aria-label="Selbsteinschätzung für Kompetenz '+id+'" data-kompetenz="'+id+'">'+levels.map(level=>'<option'+(ratings[id]===level?' selected':'')+'>'+level+'</option>').join("")+'</select>'+
      '</div></div>').join("")+'</section>').join("");
  const count=()=>{const values=KOMPETENZEN.flatMap(([,items])=>items.map(([id])=>ratings[id]));read("k-stand").textContent=values.filter(x=>x && x!=="Offen").length+" von "+values.length+" eingeschätzt · "+values.filter(x=>x==="Sicher").length+" sicher";};
  main.querySelectorAll("[data-kompetenz]").forEach(input=>input.addEventListener("change",()=>{ratings[input.dataset.kompetenz]=input.value;save();count();}));
  count();
}

