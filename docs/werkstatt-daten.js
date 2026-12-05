"use strict";
// Each project can be moved to a subject bank with its own material, hint and answer.
const card = (title,brief,rows,hint,why,extra=[])=>({type:"board",title,brief,rows,hint,why,extra});
const graph = (title,brief,atoms,bonds,hint,why,layout)=>({type:"graph",title,brief,atoms,bonds,hint,why,layout});
const write = (title,brief,items,hint,why)=>({type:"entry",title,brief,items,hint,why});
const reflect = (title,brief,items,hint,why)=>({type:"reflect",title,brief,items,hint,why});
function bondDrawing(title, symbols, en, order, negative, why) {
 return {type:"bondDrawing",title,symbols,en,order,negative,why,
   brief:"Ordne jedem Atom seine Partialladung zu. Zeichne anschließend den Bindungsdipol, indem du Startatom und Zielatom antippst. Bei einer unpolaren Bindung wähle „Kein Pfeil“.",
   hint:"Vergleiche beide EN-Werte. Bei einer polaren Bindung zeigt der Pfeil vom partiell positiven zum partiell negativen Atom."};
}
const edge = (a,b,n=1)=>[a,b,n];
const chain = (n)=>Array.from({length:n-1},(_,i)=>edge(i,i+1));
const WERKSTATT = [
{id:"anlage",g:"e",title:"Wasserstoffanlage in Betrieb nehmen",time:"20–30 Min.",desc:"Ordne Messsonden, setze die Teilgleichungen zusammen und finde einen Fehler im Anlagenprotokoll.",tasks:[
card("Beschrifte den Elektrolyseur","Bei einer technischen Vorführung zerlegt ein Gleichstrom-Elektrolyseur angesäuertes Wasser. Die linke Elektrode ist mit dem −-Pol, die rechte mit dem +-Pol verbunden. Ziehe jede Karte in das passende Feld.",
[["−-Pol · Elektrodenname","Kathode"],["+-Pol · Elektrodenname","Anode"],["−-Pol · Vorgang","Reduktion"],["+-Pol · Vorgang","Oxidation"],["−-Pol · Gas","H₂"],["+-Pol · Gas","O₂"]],
"Elektronenaufnahme bedeutet Reduktion. Die Spannungsquelle stellt der negativen Elektrode Elektronen bereit.",
"Die Kathode ist bei der Elektrolyse negativ und bildet H₂; die Anode ist positiv und bildet O₂."),
card("Baue die Kathodengleichung","Bestücke die beiden Seiten. Benutze nur die erforderlichen Karten. Die Koeffizienten stehen bereits auf den Karten.",
[["Edukte · links",["2 H⁺","2 e⁻"]],["Produkte · rechts",["H₂"]]],
"Vergleiche Anzahl der H-Atome und Gesamtladung links und rechts.",
"2 H⁺ + 2 e⁻ → H₂. Links ist die Gesamtladung 0 und rechts ebenfalls.",["H⁺","4 e⁻","2 H₂O","O₂"]),
card("Baue die Anodengleichung","Jetzt brauchst du einen zweiten Satz Reaktionskarten. Prüfe, welche Seite die Elektronen enthält und warum.",
[["Edukte · links",["2 H₂O"]],["Produkte · rechts",["O₂","4 H⁺","4 e⁻"]]],
"Ein O₂-Molekül braucht zwei O-Atome. Woher kommen diese?",
"2 H₂O → O₂ + 4 H⁺ + 4 e⁻. Elektronen stehen hier auf der Produktseite: Oxidation.",["2 e⁻","H₂","2 H⁺"]),
card("Welche Karten kürzen sich?","Beide Teilgleichungen sind bereits auf vier Elektronen gebracht. Sortiere die Karten danach, was in der Gesamtgleichung links bzw. rechts steht und was sich herauskürzt.",
[["Gesamtgleichung · links",["2 H₂O"]],["Gesamtgleichung · rechts",["2 H₂","O₂"]],["Steht auf beiden Seiten · kürzen",["4 H⁺","4 e⁻"]]],
"Addiere 2 H₂O → O₂ + 4 H⁺ + 4 e⁻ und 4 H⁺ + 4 e⁻ → 2 H₂.",
"2 H₂O → 2 H₂ + O₂. Die Elektrolyse braucht elektrische Energie; in der Bilanz entstehen die beiden Gase im Stoffmengenverhältnis 2 : 1."),
write("Messprotokoll ergänzen","Im stabilen Betrieb sammelt das Team in 5 min 18 mL O₂. Druck und Temperatur sind überall gleich. Später misst es bei 42 mL H₂ nur 19 mL O₂.",
[["Erwartetes H₂-Volumen bei 18 mL O₂ / mL","36"],["Erwartetes O₂-Volumen bei 42 mL H₂ / mL","21"],["Fehlendes O₂-Volumen gegenüber der Erwartung / mL","2"]],
"Die Koeffizienten der Gesamtgleichung geben unter diesen Bedingungen das Volumenverhältnis an.",
"Es sind 36 mL H₂ bzw. 21 mL O₂ zu erwarten. 21 − 19 = 2 mL. Die Abweichung allein beweist noch kein Leck."),
reflect("Ein Leck oder ein Ablesefehler?","Bei gleichem Druck und gleicher Temperatur wurden 42 mL H₂ und 19 mL O₂ aufgefangen. Für 42 mL H₂ wären 21 mL O₂ zu erwarten. Das Team streitet darüber, ob das Rohr undicht ist oder der Messwert falsch abgelesen wurde.",
["Formuliere, was die Daten zeigen und was sie nicht zeigen.","Entwirf eine sinnvolle Kontrollmessung. Nenne eine Bedingung, die gleich bleiben soll."],
"Eine Beobachtung und ihre Erklärung sind nicht dasselbe.",
"Aufgefangen wurden 19 statt der erwarteten 21 mL O₂. Das belegt eine Abweichung, aber nicht ihre Ursache. Wiederhole die Messung mit dicht geprüftem Anschluss, gleicher Laufzeit und Stromstärke; kontrolliere die Skala auf Augenhöhe. Alternativ: parallel eine zweite geeignete Gasvolumenmessung zum Vergleich."),
]},
{id:"diagnose",g:"e",title:"Fehlersuche im Brennstoffzellen-Antrieb",time:"25–35 Min.",desc:"Baue die Wege von H⁺ und e⁻ auf und vergleiche zwei technische Störungen.",tasks:[
card("Plane zwei getrennte Wege","Ein Versorgungsfahrzeug wird im Depot mit einer PEM-Zelle getestet. Links strömt H₂ ein, rechts O₂. Ordne Ort und Rolle der Karten zu.",
[["Linke Elektrode",["Anode (−)","H₂ wird oxidiert"]],["Äußerer Weg",["e⁻ durch den Motorstromkreis"]],["Innerer Weg",["H⁺ durch die Membran"]],["Rechte Elektrode",["Kathode (+)","Wasser entsteht"]]],
"Protonen und Elektronen gelangen beide von der Wasserstoff- zur Sauerstoffseite, aber auf unterschiedlichen Wegen.",
"An der Anode entstehen H⁺ und Elektronen. Protonen wandern durch die PEM, Elektronen über den äußeren Leiter. An der Kathode reagieren beide mit Sauerstoff zu Wasser.",
["e⁻ durch die Membran","H⁺ durch den Metalldraht"]),
card("Vervollständige die Kathodenreaktion der PEM-Zelle","Ordne die Reaktionskarten. Nutze das saure Modell.",
[["Edukte · links",["O₂","4 H⁺","4 e⁻"]],["Produkte · rechts",["2 H₂O"]]],
"Zwei O-Atome ergeben zwei Wassermoleküle; woher kommen vier H-Atome?",
"O₂ + 4 H⁺ + 4 e⁻ → 2 H₂O. O₂ wird reduziert. Die Elektronenaufnahme findest du an der Kathode.",["2 H₂","2 e⁻","4 H₂O"]),
card("Zwei Anlagen, zwei Polungen","Sortiere Fachkarten in den Vergleich. In „beide“ gehören Aussagen, die für beide Anlagen zutreffen.",
[["Wasserelektrolyse",["Anode (+)","Elektrische Energie hinein","H₂ entsteht an der Kathode"]],["PEM-Brennstoffzelle",["Anode (−)","Elektrische Energie nutzbar","H₂ wird an der Anode umgesetzt"]],["Beide",["Anode: Oxidation","Kathode: Reduktion"]]],
"Die Elektrodennamen folgen dem Vorgang. Die Vorzeichen hängen davon ab, ob du Strom zuführst oder erzeugst.",
"Die Polung kehrt sich um, Oxidation an der Anode und Reduktion an der Kathode bleiben gleich."),
card("Drei Prüfprotokolle", "Das Team hat je einen Eingriff vorgenommen. Ordne jedem Eingriff die erste direkte Folge zu.",
[["Äußeren Stromkreis öffnen","Kein dauerhafter Elektronenweg zum Motor"],["PEM durch protonendichte Trennwand ersetzen","Kein Protonenweg zur Kathode"],["O₂-Zufuhr unterbrechen, Rest-O₂ verbraucht","Kathode ohne verfügbaren Reaktionspartner O₂"]],
"Verfolge Ladungsträger oder Reaktionspartner, bevor du über die Wirkung am Motor nachdenkst.",
"Bei allen drei Fehlern fällt die dauerhafte Stromlieferung aus, jedoch aus unterschiedlichen Gründen."),
reflect("Die Fehlerhypothese im Depot","Ein reparierter Motor steht trotz H₂- und O₂-Zufuhr. Der äußere Stromkreis ist geschlossen. Beim Einbau hat das Team die protonenleitende PEM durch eine für Protonen undurchlässige Trennwand ersetzt.",
["Erkläre die mögliche Störung auf Teilchenebene.","Begründe, warum eine neue Leitung allein die Störung nicht behebt."],
"Wer kann das Bauteil nicht passieren? Welche Teilgleichung benötigt dieses Teilchen?",
"Eine protonendichte Membran blockiert H⁺, obwohl der äußere Leiter funktionsfähig ist. Die Kathodenreaktion benötigt O₂, H⁺ und e⁻. Ein besseres Kabel ersetzt den inneren Protonenweg nicht."),
reflect("Wer liefert hier Energie?","Ein Betrieb setzt Solarstrom zur Wasserstofferzeugung ein und betreibt später eine PEM-Zelle. Jemand sagt: „Die Brennstoffzelle müsste beim Verbrauch des erzeugten Wasserstoffs doch mehr elektrische Energie liefern, als der Elektrolyseur für seine Herstellung aufgenommen hat.“",
["Vergleiche die Rolle der elektrischen Energie in beiden Geräten.","Beurteile die Behauptung ohne Wirkungsgradrechnung."],
"Unterscheide Speicherung, Rückumwandlung und Wärmeabgabe.",
"Bei der Elektrolyse fließt elektrische Energie hinein; ein Teil wird als chemische Energie gespeichert. Die Brennstoffzelle setzt chemische Energie in elektrische Energie und Wärme um. Die Rückumwandlung kann keine zusätzliche Energie schaffen; real fällt weniger nutzbare elektrische Energie an."),
]},
{id:"struktur",g:"o",title:"Moleküle zeichnen und Isomere bauen",time:"35–50 Min.",desc:"Stelle am Atomgerüst die Bindungen ein und baue Wasserstoff an. Bei den verzweigten Isomeren wählst du auch das Gerüst.",tasks:[
graph("But-2-en zusammensetzen","Die vier C-Atome für But-2-en liegen bereit. Setze die Doppelbindung an die richtige Stelle und ergänze die H-Atome.","CCCC",[edge(0,1),edge(1,2,2),edge(2,3)],"Die Doppelbindung liegt zwischen C-2 und C-3.","Eine Kette aus vier C-Atomen; nur die mittlere Bindung ist doppelt. Summenformel C₄H₈.","kette4"),
graph("Dreifachbindung setzen","Baue Pent-1-in. Markiere unterschiedliche Bindungstypen mit dem Werkzeug.","CCCCC",[edge(0,1,3),edge(1,2),edge(2,3),edge(3,4)],"Höre bei der Endung -in genau hin: Wo liegt die Mehrfachbindung?","Die Dreifachbindung sitzt am Kettenende: HC≡C–CH₂–CH₂–CH₃.","kette5"),
graph("C₅H₁₂: ein verzweigtes Isomer","Baue ein verzweigtes C₅H₁₂-Isomer, dessen längste Kette vier C-Atome hat.","CCCCC",[...chain(4),edge(1,4)],"Vier C-Atome in Reihe, ein weiteres als Seitenast. Achte auf die längste Kette.","2-Methylbutan. Ein Ast an einem inneren C-Atom statt einer zweiten endständigen Verlängerung.","ast"),
graph("C₅H₁₂: ein anderes Gerüst","Baue jetzt ein C₅H₁₂-Isomer, dessen längste Kette nur drei C-Atome hat.","CCCCC",[edge(0,1),edge(0,2),edge(0,3),edge(0,4)],"Welches C-Atom kann vier C-Nachbarn haben?","2,2-Dimethylpropan. Das mittlere C ist mit vier CH₃-Gruppen verbunden.","kreuz"),
graph("Stellungsisomer eines Alkohols","Baue zu Butan-1-ol das Stellungsisomer einer unverzweigten Kette, bei dem –OH nicht am Ende sitzt.","CCCCO",[...chain(4),edge(1,4)],"Die Kohlenstoffkette bleibt unverändert. Nur der Ort des O-Atoms ändert sich.","Butan-2-ol. Spiegelung oder eine andere Zeichnungsrichtung verändert die Verbindung nicht.","ast"),
graph("Aldehyd zeichnen","Ein Duftlabor braucht die Struktur von Propanal. Baue sie. Ergänze die H-Atome selbst.","CCCO",[...chain(3),edge(0,3,2)],"Aldehyde haben eine C=O-Gruppe am Ende. Am Carbonyl-C bleibt außerdem ein H-Atom.","CH₃–CH₂–CHO. Summenformel C₃H₆O.","aldehyd"),
graph("Funktionsisomer zeichnen","Baue aus denselben Atomen das Keton zu Propanal. Die Summenformel soll gleich bleiben.","CCCO",[...chain(3),edge(1,3,2)],"Bei einem Keton hat das C der Carbonylgruppe zwei C-Nachbarn.","Propanon: CH₃–C(=O)–CH₃. Die Summenformel C₃H₆O ist unverändert, aber die funktionelle Gruppe ist anders angeordnet.","keton"),
graph("Carbonsäure zeichnen","Baue Ethansäure als Ausgangspunkt für den Vergleich mit einem Ester derselben Summenformel.","CCOO",[edge(0,1),edge(1,2,2),edge(1,3)],"Das C der Carboxygruppe bindet zwei O-Atome: eines doppelt, eines einfach.","CH₃–C(=O)–OH, Summenformel C₂H₄O₂.","saeure"),
graph("Ester zeichnen","Baue ein Funktionsisomer zu Ethansäure, das ein Ester ist.","CCOO",[edge(0,2,2),edge(0,3),edge(3,1)],"Baue zuerst –C(=O)–O–C. Achte darauf, dass du insgesamt nur zwei C-Atome brauchst.","Methansäuremethylester (Methylmethanoat), H–C(=O)–O–CH₃. Die Summenformel C₂H₄O₂ bleibt gleich.","ester"),
]},
{id:"etiketten",g:"o",title:"Etiketten für das Analyselabor schreiben",time:"20–30 Min.",desc:"Sortiere Strukturkarten und gib bei der Benennung deine eigene Lösung ein.",tasks:[
card("Die Gruppe entscheidet","Ein Prüflabor bekommt die folgenden Strukturkarten ohne Namen. Ziehe jede Karte zum passenden Stoffklassenschild.",
[["Alkohol","CH₃–CH₂–OH"],["Aldehyd","CH₃–CH₂–CHO"],["Keton","CH₃–C(=O)–CH₃"],["Carbonsäure","CH₃–COOH"],["Ester","CH₃–C(=O)–O–CH₃"]],
"Vergleiche die Nachbarn des C-Atoms der Carbonylgruppe: H, C, OH oder O–C?",
"Die Abgrenzung geht nicht über die Zahl der O-Atome allein. Bei einem Ester verbindet ein O-Atom den Säurerest mit einem weiteren C-Rest."),
write("Namen ohne Antwortvorgaben", "Schreibe die systematischen Namen. Bei Mehrfachbindungen und OH-Gruppe brauchen wir die passende Positionszahl.",
[["CH₃–CH₂–CH=CH–CH₃","Pent-2-en|2-Penten"],["HC≡C–CH₂–CH₃","But-1-in|1-Butin"],["CH₃–CH₂–CH(OH)–CH₃","Butan-2-ol|2-Butanol"],["CH₃–C(=O)–CH₂–CH₂–CH₃","Pentan-2-on|2-Pentanon"]],
"Nummeriere von beiden Seiten. Für die namensgebende Gruppe bzw. Mehrfachbindung zählt die kleinere Position.",
"Pent-2-en, But-1-in, Butan-2-ol, Pentan-2-on. Vertauschte Schreibrichtung lässt den Namen unverändert."),
write("Verzweigungen und Ester benennen","Trage die Namen ein. Beim Ester sind die deutsche Säure-Alkylester-Form und der Alkylalkanoat-Name möglich.",
[["CH₃–CH(CH₃)–CH₂–CHO","3-Methylbutanal"],["CH₃–CH₂–CH(CH₃)–COOH","2-Methylbutansäure"],["CH₃–CH₂–C(=O)–O–CH₂–CH₃","Propansäureethylester|Ethylpropanoat"],["H–C(=O)–O–CH₃","Methansäuremethylester|Methylmethanoat"]],
"Bei Aldehyd und Säure zählt das C der funktionellen Gruppe mit und ist C-1. Beim Ester trennst du zwischen Carbonyl-C und dem einfach gebundenen O.",
"Bei den beiden Estern stammen 3 bzw. 1 C-Atom aus dem Säurerest; der Rest am O hat 2 bzw. 1 C-Atom."),
card("Anderer Aufbau oder andere Schreibweise?","Sortiere die Formelpaare. Jede Kategorie bekommt genau zwei Karten.",
[["Dasselbe Molekül",["CH₃–CH₂–CHO ↔ OHC–CH₂–CH₃","CH₃–CH(OH)–CH₂–CH₃ ↔ CH₃–CH₂–CH(OH)–CH₃"]],["Konstitutionsisomere",["CH₃–CH₂–CHO ↔ CH₃–C(=O)–CH₃","CH₃–CH₂–CH₂–CH₃ ↔ CH₃–CH(CH₃)–CH₃"]],["Verschiedene Summenformeln",["Ethanol ↔ Propan-1-ol","Butan ↔ But-1-en"]]],
"Zähle zuerst die Atome. Vergleiche dann, was womit verbunden ist.",
"Umgedreht notierte Formeln sind keine Isomere. Konstitutionsisomere haben gleiche Summenformeln und verschiedene Verknüpfungen."),
reflect("Fehletikett reklamieren","Auf einem Lieferschein steht „Butan-3-ol“. Die Strukturkarte zeigt CH₃–CH₂–CH(OH)–CH₃. Die Kollegin meint, es sei ein anderes Molekül als Butan-2-ol.",
["Korrigiere das Etikett und begründe die Positionszahl.","Erkläre den Unterschied zwischen dieser umgekehrten Nummerierung und einem echten Stellungsisomer."],
"Verändere zuerst nur die Leserichtung, dann versuche gedanklich die OH-Gruppe tatsächlich zu versetzen.",
"Butan-2-ol ist der korrekte Name, weil von der näheren Seite gezählt wird. Beide Nummerierungen bezeichnen bei dieser Struktur dasselbe Molekül. Bei Butan-1-ol ist die OH-Gruppe tatsächlich an ein anderes C-Atom gebunden."),
]},
{id:"ladung",revision:"bindung-2",g:"o",title:"Partialladungen setzen und Dipolpfeile zeichnen",time:"12–18 Min.",desc:"Markiere die beiden Bindungspartner, zeichne den Pfeil und vergleiche zum Schluss zwei Molekülformen.",tasks:[
bondDrawing("Bindungsdipol in Chlorwasserstoff",["H","Cl"],["2,20","3,16"],1,1,"Cl zieht die Bindungselektronen stärker an. H trägt δ⁺ und Cl trägt δ⁻. Der Bindungsdipol zeigt von H zu Cl."),
bondDrawing("Die Carbonylbindung im Aldehyd",["O","C"],["3,44","2,55"],2,0,"Gezeigt ist die C=O-Bindung aus der Aldehydgruppe. O trägt δ⁻, C trägt δ⁺. Der Pfeil zeigt im Bild nach links, von C zu O."),
bondDrawing("Die O–H-Bindung in Ethanol",["O","H"],["3,44","2,20"],1,0,"Am OH-Ende des Ethanols zieht O stärker an als H. Der Pfeil verläuft von H (δ⁺) zu O (δ⁻)."),
bondDrawing("Die Bindung im Chlormolekül",["Cl","Cl"],["3,16","3,16"],1,null,"Beide Atome ziehen gleich stark an. Bei ΔEN = 0 trägt keines eine Partialladung. Es gibt keinen Bindungsdipol."),
{figures:["CO₂","H₂O"],...reflect("Ein Vergleich: CO₂ und H₂O","CO₂ ist linear (O=C=O), H₂O ist gewinkelt (H–O–H). O ist jeweils das elektronegativste Atom.",
["Skizziere beide Moleküle mit ihren Bindungspfeilen. Erkläre für jedes, ob sich die Pfeile aufheben."],
"Betrachte die Richtungen der beiden gleich großen Bindungsdipole.",
"CO₂: Beide Pfeile zeigen vom C nach außen zu den O-Atomen. Sie heben sich auf. H₂O: Beide Pfeile zeigen von H zum O. Durch den Winkel heben sie sich nicht auf. H₂O hat einen Gesamtdipol.")}
]},
{id:"gemische",g:"o",title:"Unbekannte Lösungsmittel entlarven",time:"20–30 Min.",desc:"Nutze mehrere Mischproben als Belege und erkläre, was die Daten nicht beweisen.",tasks:[
card("Was zeigen die Mischproben?","Ein Wareneingang bekommt zwei verwechselte Flaschen: A und B sind Hexan oder Ethanol. Je gleiche Mengen: A + Wasser ergibt eine Phase, B + Wasser ergibt zwei, B + Heptan ergibt eine Phase. Sortiere die passende Identität und je einen stützenden Befund.",
[["A",["Ethanol","Mit Wasser eine Phase"]],["B",["Hexan","Mit Wasser zwei Phasen; mit Heptan eine"]]],
"Nutze die Regel „Gleiches löst sich in Gleichem“ und zwei unabhängige Beobachtungen.",
"A ist Ethanol; B ist Hexan. Der Vergleich mit Wasser grenzt die Flaschen ein, die Heptan-Probe stützt die Zuordnung zu einem unpolaren Alkan."),
card("Aus drei Einzelproben wird ein Trend","In drei Versuchen werden jeweils 10 mL Alkohol und 10 mL Wasser gemischt. A = Ethanol, B = Butan-1-ol, C = Hexan-1-ol. Ordne die Stoffe nach erwarteter Wasserlöslichkeit; bei B und C können unter diesen Bedingungen zwei Phasen sichtbar sein.",
[["Größte Wasserlöslichkeit","Ethanol"],["Mittlere Wasserlöslichkeit","Butan-1-ol"],["Geringste Wasserlöslichkeit","Hexan-1-ol"]],
"Alle drei Stoffe tragen eine OH-Gruppe. Nur der unpolare Anteil der Kette wächst.",
"Ethanol > Butan-1-ol > Hexan-1-ol (Wasserlöslichkeit). Zwei Phasen allein zeigen nicht, wie viel Alkohol sich bereits in der Wasserphase gelöst hat."),
card("Ordne Aussage und Beleg","Ein Prüfbericht für zwei Lösungsmittel soll zwischen Beobachtung, Schluss und Spekulation trennen.",
[["Direkt beobachtet",["Es bleiben zwei sichtbare Schichten."]],["Mit Struktur zusätzlich begründbar",["Der lange C-Rest spricht für eine geringere Wasserlöslichkeit."]],["Aus diesen Beobachtungen nicht ableitbar",["In der Wasserphase ist genau 0 g Alkohol.","Zwei verschiedene Stoffe sind exakt gleich polar."]]],
"Zwei Schichten zeigen begrenzte Mischbarkeit, nicht die genaue Zusammensetzung beider Schichten.",
"Die Phasenzahl ist eine Beobachtung. Eine Erklärung braucht die Struktur. Die gelöste Menge bzw. die exakte Polarität kann man ohne weitere Daten nicht daraus ablesen."),
reflect("Ein Betrieb schickt zwei Ersatzstoffe","Für einen wasserbasierten Versuch soll kurzzeitig statt Ethanol eines von zwei Lösungsmitteln eingesetzt werden: Hexan oder Hexan-1-ol. Beide ergeben bei gleichen Volumen mit Wasser zwei Phasen. Der Betrieb verlangt eine einzige Phase.",
["Beurteile, ob eine der beiden Alternativen beim angegebenen Mischungsverhältnis die Anforderung erfüllt.","Erkläre an den Strukturmerkmalen, warum das beobachtete Ergebnis nicht bedeutet, die Stoffe seien gleich unpolar."],
"Die Fragestellung bezieht sich auf das getestete Mischungsverhältnis, nicht auf völlige Unlöslichkeit.",
"Bei diesen Mengen erfüllt keine Alternative die Anforderung. Hexan ist unpolar; Hexan-1-ol hat zusätzlich eine polare OH-Gruppe, aber der große unpolare C-Rest begrenzt die Wasserlöslichkeit. Die gleiche Phasenzahl ist kein Maß für gleiche Polarität."),
]}
];
WERKSTATT.find(m=>m.id==="diagnose").tasks.splice(4,0,{
 type:"circuit",title:"Prüfstand: Wann läuft der Motor?",
 brief:"Stelle nacheinander jede der vier Prüfungen ein. Gib zuerst eine Vorhersage ab. Starte dann die Simulation und vergleiche vorhergesagtes und beobachtetes Verhalten. Nach einem falschen Versuch darfst du neu entscheiden.",
 hint:"Zum dauerhaften Betrieb müssen beide Gase verfügbar sein und die beiden Ladungswege funktionieren.",
 why:"Der Motor läuft im Modell nur dann dauerhaft, wenn beide Gase verfügbar sind, der äußere Stromkreis geschlossen ist und die PEM Protonen durchlässt.",
 trials:[
 ["Alle Verbindungen funktionieren",[true,true,true,true],"e⁻ können außen fließen und H⁺ kann die Membran passieren. Beide Gase stehen zur Verfügung."],
 ["Unterbrochene Leitung",[false,true,true,true],"Die Elektronen erreichen die Kathode nicht dauerhaft über den äußeren Leiter."],
 ["Falsche Trennwand",[true,false,true,true],"Der äußere Leiter ist zwar geschlossen, aber H⁺ kommt nicht zur Kathode."],
 ["Leerer Sauerstoffvorrat",[true,true,true,false],"Nach Verbrauch des Restgases fehlt O₂ als Reaktionspartner an der Kathode."]
 ]
});
WERKSTATT.push({
 id:"cistrans", g:"o", title:"cis-trans-Isomerie an der Doppelbindung", time:"12–18 Min.",
 desc:"Prüfe die Substituenten und zeichne die beiden räumlichen Anordnungen von But-2-en.",
 tasks:[
   card("Bei welchen Alkenen gibt es zwei Anordnungen?", "Prüfe bei jedem Molekül die beiden Gruppen am linken und am rechten Doppelbindungs-C.",
     [["cis-trans-Isomerie möglich",["CH₃–CH=CH–CH₃","CH₃–CH=CH–CH₂–CH₃"]],["Nur eine Anordnung",["CH₂=CH–CH₂–CH₃","(CH₃)₂C=CH–CH₃"]]],
     "Vergleiche die Gruppen an jedem Doppelbindungs-C einzeln.",
     "Bei But-2-en und Pent-2-en hat jedes Doppelbindungs-C ein H und einen Alkylrest. Beim terminalen CH₂ sitzen zwei H am selben C. Bei (CH₃)₂C= sitzen dort zwei gleiche Methylgruppen."),
   ...["cis","trans"].map(form=>({type:"stereo",form,title:form+"-But-2-en zeichnen",brief:"Ergänze H und CH₃ an den vier freien Bindungen, sodass "+form+"-But-2-en entsteht.",
     hint:"Jedes C der Doppelbindung trägt ein H und eine Methylgruppe. Vergleiche die Lage der Methylgruppen.",
     why:form==="cis"?"Bei cis-But-2-en liegen beide Methylgruppen auf derselben Seite der C=C-Achse.":"Bei trans-But-2-en liegen die Methylgruppen auf entgegengesetzten Seiten der C=C-Achse."})),
   reflect("Zwei Zeichnungen oder zwei Stoffe?", "Bei Zeichnung A stehen beide Methylgruppen oberhalb der C=C-Achse, bei B steht eine oberhalb und eine unterhalb. Alle übrigen Gruppen an der Doppelbindung sind H.",
     ["Benenne beide Formen und vergleiche Summenformel und Verknüpfung.","Kann eine Drehung des ganzen Moleküls A in B überführen? Begründe mit der Doppelbindung."],
     "Drehe die gesamte Zeichnung gedanklich um 180°. Verändert das die Lage der Methylgruppen zueinander?",
     "A ist cis-But-2-en, B ist trans-But-2-en. Beide haben C₄H₈ und dieselbe Verknüpfung. Bei einer Drehung des ganzen Moleküls bleibt die relative Lage erhalten. Um die C=C-Bindung ist keine freie Drehung möglich. So bleiben die verschiedenen räumlichen Anordnungen unterscheidbar.")
 ]});
WERKSTATT.push({
 id:"en", g:"o", title:"Elektronegativität und Bindungsart",time:"8–12 Min.",
 desc:"Deute EN, berechne ΔEN und wende die Grenzwerte aus dem Unterricht an.",
 tasks:[
   reflect("Welches Atom zieht stärker?", "Für H gilt EN = 2,20, für Cl gilt EN = 3,16.",
     ["Erkläre in einem Satz, was die Elektronegativität eines gebundenen Atoms angibt.","In welche Richtung verschiebt sich das gemeinsame Elektronenpaar bei H–Cl? Begründe."],
     "Vergleiche die Anziehung auf die gemeinsamen Bindungselektronen.",
     "Die EN beschreibt die Fähigkeit eines gebundenen Atoms, die Bindungselektronen anzuziehen. Cl hat die höhere EN. Die Elektronendichte ist zu Cl verschoben."),
   write("ΔEN berechnen", "Nutze H = 2,20, C = 2,55, O = 3,44, Na = 0,93 und Cl = 3,16.",
     [["C–H","0.35"],["H–O","1.24"],["Na und Cl","2.23"],["Cl–Cl","0"]],
     "Ziehe den kleineren Wert vom größeren ab.","ΔEN ist der Betrag der EN-Differenz: C–H 0,35, H–O 1,24, Na/Cl 2,23 und Cl–Cl 0."),
   card("Wo liegen die Grenzen?", "Ordne die ΔEN-Werte nach der im Unterricht verwendeten Einteilung zu.",
     [["Kovalent unpolar",["ΔEN = 0,00","ΔEN = 0,49"]],["Kovalent polar",["ΔEN = 0,50","ΔEN = 1,69"]],["Ionenbindung",["ΔEN = 1,70","ΔEN = 2,23"]]],
     "Bei 0,50 beginnt der kovalent polare Bereich. Bei 1,70 beginnt der Bereich der Ionenbindung.",
     "Unter 0,5: kovalent unpolar. Von 0,5 bis unter 1,7: kovalent polar. Ab 1,7: Ionenbindung. Dies sind die Richtwerte unseres Unterrichts."),
   card("Vom Atompaar zur Bindungsart", "Berechne die Differenz aus jedem Wertepaar und ordne es nach den Unterrichtsgrenzen zu.",
     [["Kovalent unpolar","C und H (2,55 und 2,20)"],["Kovalent polar","H und Cl (2,20 und 3,16)"],["Ionenbindung","Na und Cl (0,93 und 3,16)"]],
     "ΔEN ist immer positiv oder null.","C–H: 0,35. H–Cl: 0,96. Na/Cl: 2,23. Bei der polaren kovalenten Bindung ist das gemeinsame Elektronenpaar verschoben. Im Ionenmodell ziehen sich entgegengesetzt geladene Ionen an.")
 ]});
WERKSTATT.find(m=>m.id==="gemische").tasks.push(card("Mischbarkeit vorhersagen","Wasser und Ethanol bilden ein polares Stoffpaar, Hexan und Heptan ein unpolares. Ordne die erwarteten Befunde bei gleichen Volumen und Raumtemperatur zu.",
 [["Eine Phase",["Wasser + Ethanol","Hexan + Heptan"]],["Zwei Phasen","Wasser + Hexan"]],
 "Nutze die Faustregel „Gleiches löst sich in Gleichem“.",
 "Polar mit polar und unpolar mit unpolar ergibt bei diesen Beispielen eine Phase. Wasser und Hexan bilden bei gleichen Volumen zwei Phasen."));

WERKSTATT.find(m=>m.id==="diagnose").tasks.push(reflect("Zwei Wege in einer Skizze",
 "Skizziere auf Papier eine PEM-Zelle: links die H₂-Elektrode, in der Mitte die Membran, rechts die O₂-Elektrode. Verbinde die Elektroden außen über einen Motor. Zeichne zwei beschriftete Pfeile ein.",
 ["Notiere die beiden Pfeilwege aus deiner Zeichnung mit Start, Weg und Ziel.","Erkläre die Folge, wenn die Membran protonenundurchlässig wird."],
 "Welcher Weg führt durch den Motor, welcher durch die Membran?",
 "e⁻: von der H₂-Elektrode (Anode) über den äußeren Leiter und den Motor zur O₂-Elektrode (Kathode). H⁺: von der Anode durch die Membran zur Kathode. Ohne Protonennachschub kann die Wasserbildung an der Kathode nicht dauerhaft weiterlaufen."));
WERKSTATT.find(m=>m.id==="struktur").tasks.push(reflect("Vom Namen zur vollständigen Struktur",
 "Zeichne 2-Methylpropan-1-ol auf Papier mit allen C-, O- und H-Atomen. Gib anschließend die Halbstrukturformel ein.",
 ["Wie lautet deine Halbstrukturformel?","Wie viele H sitzen an den einzelnen C-Atomen, wie viele am O? Prüfe die Bindigkeiten."],
 "Die Hauptkette hat drei C. Zähle vom OH-Ende und setze an C-2 eine Methylgruppe.",
 "HO–CH₂–CH(CH₃)–CH₃. Das C am OH-Ende trägt zwei H, das mittlere C ein H und die beiden Methylgruppen jeweils drei H. Das O trägt ein H. Damit ergeben sich C₄H₁₀O und die Bindigkeiten C: 4, O: 2, H: 1."));

