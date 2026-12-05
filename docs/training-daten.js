"use strict";

const CHECK = [
  { title:"Elektroden und Polung", ask:"An der Wasserstoffelektrode einer PEM-Zelle wird H₂ oxidiert. Welche Beschriftung stimmt im stromliefernden Betrieb?",
    choices:["Kathode (−)", "Anode (−)", "Anode (+)"], right:1,
    why:"Die Oxidation bestimmt den Namen Anode. Die Wasserstoffelektrode liefert Elektronen an den äußeren Leiter und ist der Minuspol.",
    route:"werk/diagnose/3", practice:"Die Polung beider Anlagen vergleichen" },
  { title:"Teilgleichungen", ask:"Formuliere die Teilgleichung für die Sauerstoffbildung bei der Elektrolyse von angesäuertem Wasser.",
    why:"2 H₂O → O₂ + 4 H⁺ + 4 e⁻. Mit Oxoniumionen gilt 6 H₂O → O₂ + 4 H₃O⁺ + 4 e⁻. Prüfe, ob die Elektronen rechts stehen und Atome und Ladungen ausgeglichen sind. Gleichwertige Vielfache zählen.",
    route:"werk/anlage/3", practice:"Die Anodengleichung aufbauen" },
  { title:"Ladungsträgerwege", ask:"Der äußere Leiter einer PEM-Zelle ist intakt. Eine neue Trennwand lässt keine Protonen durch. Warum kann der Motor nur kurz oder gar nicht laufen?",
    choices:["An der Kathode fehlen H⁺ für die Wasserbildung.", "Elektronen können die Membran nicht mehr passieren.", "H⁺ können den Motor im äußeren Leiter nicht mehr erreichen."], right:0,
    why:"Die Kathodenreaktion benötigt O₂, H⁺ und e⁻. Nur die Protonen gelangen durch die PEM zur Kathode. Die Elektronen nehmen den Weg über den Motor.",
    route:"werk/diagnose/5", practice:"Die getrennten Ladungsträgerwege am Prüfstand testen" },
  { key:"bindungen",title:"Elektronegativität und Bindungsart", ask:"Zwei Modellatome haben EN-Werte von 2,75 und 1,05. Berechne ΔEN und ordne die Bindung nach eurer Unterrichtsregel ein.",
    why:"ΔEN = |2,75 − 1,05| = 1,70. Ab 1,7 gilt in unserer Unterrichtseinteilung Ionenbindung.",
    route:"werk/en/3",practice:"Die Grenzwerte anwenden" },
  { key:"stereoisomerie",title:"cis-trans-Isomerie", ask:"Warum lässt sich But-2-en in einer cis- und einer trans-Form zeichnen, But-1-en dagegen nur in einer Anordnung an der Doppelbindung?",
    why:"Bei But-2-en trägt jedes Doppelbindungs-C ein H und eine Methylgruppe. Die beiden CH₃-Gruppen können auf derselben oder auf entgegengesetzten Seiten liegen. Die C=C-Bindung ist nicht frei drehbar. Bei But-1-en trägt das endständige Doppelbindungs-C zwei H. Ein Vertauschen dieser H ergibt denselben Stoff.",
    route:"werk/cistrans/1",practice:"Die Voraussetzung für cis-trans-Isomerie prüfen" },
  { title:"Polarität und Löslichkeit", ask:"Butan-1-ol und Hexan-1-ol bilden bei gleichen Volumenanteilen mit Wasser jeweils zwei Phasen. Welcher Schluss ist fachlich begründet?",
    choices:["Beide sind gleich gut wasserlöslich.", "Beim kürzerkettigen Alkohol ist eine höhere Wasserlöslichkeit zu erwarten.", "In der Wasserphase ist bei beiden kein Alkohol enthalten."], right:1,
    why:"Beide Moleküle tragen eine polare OH-Gruppe. Bei Butan-1-ol ist der unpolare Rest kleiner. Zwei sichtbare Phasen geben keine gelöste Menge an.",
    route:"werk/gemische/2", practice:"Den Löslichkeitstrend einer Alkoholreihe begründen" }
];

const ELECTRODE_SCHEMA='<figure class="equipment"><img class="equipment-photo" src="bilder/elektrolyse.webp" alt="Zwei Graphitelektroden tauchen in angesäuertes Wasser. A links ist mit dem Minuspol, B rechts mit dem Pluspol der Gleichspannungsquelle verbunden."><figcaption class="electrode-labels"><b>A · Minuspol (−)</b><b>B · Pluspol (+)</b></figcaption></figure>';

const FREE_TASKS = [
  { id:"elektrolyse", title:"Vom Elektrolyseur zur Reaktionsgleichung",
    material:'<div class="visual">'+ELECTRODE_SCHEMA+'</div>',
    ask:"Beschrifte A und B mit Elektrodenname und Gas. Formuliere beide Teilgleichungen und leite die Gesamtgleichung her.",
    criteria:["A ist die Kathode (−). Hier entsteht H₂. B ist die Anode (+). Hier entsteht O₂.",
      "A: 2 H⁺ + 2 e⁻ → H₂. Mit Oxoniumionen: 2 H₃O⁺ + 2 e⁻ → H₂ + 2 H₂O.",
      "B: 2 H₂O → O₂ + 4 H⁺ + 4 e⁻. Mit Oxoniumionen: 6 H₂O → O₂ + 4 H₃O⁺ + 4 e⁻.",
      "Verdopple die hier angegebene Kathodengleichung. Beim Addieren kürzen sich vier Elektronen und die Ionen. Gesamt: 2 H₂O → 2 H₂ + O₂. Äquivalente Vielfache der Teilgleichungen sind richtig."],
    route:"werk/anlage/4", practice:"Den Elektronenausgleich nachvollziehen" },
  { id:"ester", title:"Vom Esternamen zu zwei Strukturformeln",
    ask:"Zeichne die Halbstrukturformel von Propansäureethylester. Kennzeichne den Säurerest und den Rest am einfach gebundenen O. Zeichne eine unverzweigte Carbonsäure mit derselben Summenformel und begründe die Isomerie.",
    criteria:["Ester: CH₃–CH₂–C(=O)–O–CH₂–CH₃. Die umgekehrte Zeichenrichtung ist gleichwertig.",
      "Zum Säurerest gehört CH₃–CH₂–C(=O)–. Am einfach gebundenen Sauerstoff sitzt –CH₂–CH₃ (Ethyl).",
      "Pentansäure: CH₃–CH₂–CH₂–CH₂–COOH. Beide Stoffe haben die Summenformel C₅H₁₀O₂.",
      "Beim Ester ist das einfach gebundene O mit einem weiteren C verbunden, bei der Säure mit H. Die verschiedene Verknüpfung bei gleicher Summenformel begründet die Konstitutionsisomerie."],
    route:"werk/etiketten/3", practice:"Säure- und Alkoholrest zuordnen" }
];

const MINI = [
 { title:"Sauerstoff am Messverteiler", material:'<p>Ein Elektrolyseur zerlegt angesäuertes Wasser. Das Gas aus dem Minuspolrohr wird vollständig erfasst. Das Gas aus dem Pluspolrohr wird auf zwei Messbeutel verteilt. Beide Beutel sitzen hinter dem Abzweig. Druck und Temperatur sind überall gleich.</p><table><caption>Material 1 · Aufgefangene Gasvolumina (Modelldaten)</caption><thead><tr><th>Lauf</th><th>Minuspol</th><th>Beutel A</th><th>Beutel B</th></tr></thead><tbody><tr><th>1</th><td>40 mL</td><td>14 mL</td><td>6 mL</td></tr><tr><th>2</th><td>40 mL</td><td>10 mL</td><td>6 mL</td></tr></tbody></table>',
   tasks:[
   { op:"Benennen", rest:"Sie die Gase an beiden Polen und formulieren Sie die Gesamtgleichung.", rubric:[[2,"Minuspol: H₂. Pluspol: O₂."],[1,"2 H₂O → 2 H₂ + O₂."]] },
   { op:"Werten", rest:"Sie beide Läufe in Material 1 aus. Leiten Sie den O₂-Sollwert her und vergleichen Sie ihn mit der jeweils erfassten Gesamtmenge.",rubric:[[2,"Aus 40 mL H₂ folgen bei gleichen Bedingungen wegen des Verhältnisses 2 : 1 jeweils 20 mL O₂."],[1,"Lauf 1: 14 + 6 = 20 mL, wie erwartet."],[1,"Lauf 2: 10 + 6 = 16 mL, also 4 mL weniger als erwartet."]] },
   { op:"Beurteilen", rest:"Sie die Aussage „In Lauf 2 hat die Zelle weniger Sauerstoff gebildet“. Beziehen Sie die Lage der Messstellen ein.",rubric:[[1,"Die Aussage ist durch die Daten nicht belegt."],[1,"Die beiden Beutel erfassen nur das Gas, das sie hinter dem Abzweig erreicht."],[1,"Ein Gasverlust auf dem Weg oder ein Messfehler kann die geringere erfasste Menge erklären."]] }
 ]},
 { title:"Etiketten im Duftlabor", material:'<p>Material 2 · Das Labor prüft zwei Strukturkarten aus einer Lieferung.</p><p><strong>P</strong>　CH₃–C(=O)–O–CH₂–CH₃<br><strong>Q</strong>　CH₃–CH₂–CH₂–COOH</p><p>Eine Probe von P und Wasser bildet bei gleichen Volumina zwei Phasen. Eine Vergleichsprobe von Hexan und Wasser zeigt ebenfalls zwei Phasen.</p>',
   tasks:[
   { op:"Benennen",rest:"Sie P und Q. Erläutern Sie für P, wie beide Reste den Namen bestimmen.",rubric:[[1,"P: Ethansäureethylester (Ethylethanoat)."],[1,"Q: Butansäure."],[1,"CH₃–C(=O)– ist der Säurerest mit zwei C-Atomen."],[1,"–CH₂–CH₃ am einfach gebundenen O ist der Ethylrest."]] },
   { op:"Begründen",rest:"Sie anhand beider Strukturkarten, ob P und Q Konstitutionsisomere sind.",rubric:[[1,"Beide haben die Summenformel C₄H₈O₂."],[1,"Die Verknüpfung unterscheidet sich (Estergruppe bzw. Carboxygruppe). Damit sind P und Q Konstitutionsisomere."]] },
   { op:"Beurteilen",rest:"Sie die Behauptung „P und Hexan sind gleich unpolar“. Nutzen Sie Struktur und Mischproben aus Material 2.",rubric:[[1,"Beide Mischungen zeigen bei den gewählten Mengen begrenzte Mischbarkeit."],[1,"P besitzt polare Bindungen an der Estergruppe."],[1,"Hexan ist ein unpolarer Kohlenwasserstoff."],[1,"Die gleiche Phasenzahl belegt keine gleiche Polarität und liefert keinen Zahlenwert für die Löslichkeit."]] }
 ]}
];

const MINI_KURS = [MINI[0], {
 title:"Zwei Proben aus dem Stofflabor",
 material:'<p>Material 2 · Probe A trägt das Etikett „But-2-en“. Zur Identifikation der räumlichen Form fehlt die Zeichnung. Probe B ist Ethanol (CH₃–CH₂–OH). Beim Mischen gleicher Volumina Ethanol und Wasser beobachtet das Labor eine Phase. Hexan (C₆H₁₄) und Wasser bilden unter denselben Bedingungen zwei Phasen.</p><p>EN-Werte: H = 2,20, C = 2,55, O = 3,44.</p>',
 tasks:[
 {op:"Zeichnen",drawing:"but2en",rest:"Sie für A beide cis-trans-Isomere. Beschriften Sie jede Zeichnung und erklären Sie, warum die Formen unterscheidbar bleiben.",rubric:[[2,"Beide C=C-Gerüste sind korrekt: jedes Doppelbindungs-C trägt ein H und ein CH₃."],[1,"cis: beide Methylgruppen auf derselben Seite. trans: auf entgegengesetzten Seiten. Beide Zeichnungen sind entsprechend benannt."],[1,"Die Doppelbindung ist nicht frei drehbar. Gleiche Summenformel und gleiche Verknüpfung lassen hier zwei räumliche Anordnungen zu."]]},
 {op:"Berechnen",rest:"Sie ΔEN für die C–H- und die O–H-Bindung in B. Ordnen Sie beide nach den Grenzwerten aus dem Unterricht ein.",rubric:[[1,"C–H: |2,55 − 2,20| = 0,35."],[1,"O–H: |3,44 − 2,20| = 1,24."],[1,"C–H ist kovalent unpolar, O–H kovalent polar."]]},
 {op:"Erklären",rest:"Sie die unterschiedlichen Mischbefunde anhand der Strukturmerkmale. Beurteilen Sie die Aussage „In der Wasserphase der Hexanprobe ist überhaupt kein Hexan gelöst“.",rubric:[[1,"Ethanol besitzt eine polare OH-Gruppe und einen kurzen unpolaren Rest. Mit polarem Wasser entsteht eine Phase."],[1,"Hexan ist unpolar. Die Faustregel „Gleiches löst sich in Gleichem“ passt zur beobachteten Phasentrennung."],[1,"Zwei Phasen zeigen begrenzte Mischbarkeit bei diesem Mengenverhältnis. Eine gelöste Menge von genau null lässt sich daraus nicht ableiten."]]}
 ]
}];

