const MODULES = [
  {
    "id": "wasser",
    "group": "e",
    "title": "Wasser zerlegen",
    "desc": "Gasvolumina auswerten, Pole und Elektroden zuordnen.",
    "qs": [
      [
        "choice",
        "Am Minuspol eines Wasserelektrolyseurs nimmt ein Teilchen Elektronen auf. Wie heißt diese Elektrode?",
        "Kathode",
        "Anode|Kathode|Membran",
        "Elektronenaufnahme ist eine Reduktion.",
        "Die Kathode ist der Ort der Reduktion. Bei der Elektrolyse ist sie der Minuspol."
      ],
      [
        "choice",
        "Bei der idealisierten Wasserelektrolyse (gleiche Messbedingungen) entstehen 12 mL Gas an der Anode. Welches Volumen erwartest du an der Kathode?",
        "24 mL",
        "6 mL|12 mL|24 mL|36 mL",
        "Lies die Koeffizienten von H₂ und O₂ aus 2 H₂O → 2 H₂ + O₂ ab.",
        "Wasserstoff entsteht an der Kathode und hat unter gleichen Bedingungen das doppelte Volumen."
      ],
      [
        "choice",
        "Wie prüfst du in einer theoretischen Versuchsauswertung, ob das Gas an der Anode Sauerstoff ist?",
        "Glimmspanprobe",
        "Knallgasprobe|Glimmspanprobe|Kalkwasserprobe",
        "Sauerstoff unterstützt die Verbrennung.",
        "In Sauerstoff flammt ein glimmender Holzspan auf."
      ]
    ]
  },
  {
    "id": "zelle",
    "group": "e",
    "title": "PEM-Brennstoffzelle",
    "desc": "Folge Protonen und Elektronen durch das Modell.",
    "qs": [
      [
        "choice",
        "Was gelangt im PEM-Modell durch die Membran von der Anode zur Kathode?",
        "Protonen (H⁺)",
        "Elektronen|Protonen (H⁺)|Sauerstoffmoleküle|Wassermoleküle als Ladungsträger",
        "PEM steht hier für Protonenaustauschmembran.",
        "Protonen durchqueren die Membran. Elektronen gelangen außen über den Verbraucher zur Kathode."
      ],
      [
        "choice",
        "An welcher Elektrode reagiert Sauerstoff mit Protonen und Elektronen zu Wasser?",
        "Kathode",
        "Anode|Kathode|Am Verbraucher",
        "Sauerstoff nimmt Elektronen auf.",
        "Die Sauerstoffreduktion findet an der Kathode statt. Sie ist hier der Pluspol."
      ],
      [
        "choice",
        "Was haben die Anoden von Elektrolyseur und Brennstoffzelle gemeinsam?",
        "Dort findet Oxidation statt.",
        "Sie sind beide positiv.|Sie sind beide negativ.|Dort findet Oxidation statt.|Dort findet Reduktion statt.",
        "Der Name Anode bezeichnet den Reaktionsort, nicht ein festes Vorzeichen.",
        "Oxidation an der Anode in beiden Zellen. Bei Elektrolyse ist die Anode positiv, bei der stromliefernden PEM-Zelle negativ."
      ],
      [
        "choice",
        "Welche Energieumwandlung beschreibt den Betrieb der Brennstoffzelle?",
        "Chemische Energie → elektrische Energie und Wärme",
        "Elektrische Energie → chemische Energie|Chemische Energie → elektrische Energie und Wärme|Mechanische Energie → chemische Energie",
        "Die Reaktion von Wasserstoff mit Sauerstoff liefert Strom.",
        "Bei der Brennstoffzelle wird ein Teil der chemischen Energie elektrisch nutzbar; außerdem wird Wärme frei."
      ]
    ]
  },
  {
    "id": "gleich",
    "group": "e",
    "title": "Teilgleichungen bauen",
    "desc": "Setze Koeffizienten im sauren Modell. Erhalte Rückmeldung zu Atomen und Ladungen.",
    "qs": [
      [
        "eq",
        "Elektrolyse · Kathode: Stelle die Reduktion von H⁺ zu H₂ auf.",
        "2|2|1",
        "H⁺|e⁻>H₂",
        "Gleiche zuerst die Anzahl der H-Atome aus, dann die Ladung.",
        "2 H⁺ + 2 e⁻ → H₂"
      ],
      [
        "eq",
        "Elektrolyse · Anode: Stelle die Oxidation von Wasser zu Sauerstoff auf.",
        "2|1|4|4",
        "H₂O>O₂|H⁺|e⁻",
        "Beginne mit zwei Wassermolekülen für ein O₂-Molekül.",
        "2 H₂O → O₂ + 4 H⁺ + 4 e⁻"
      ],
      [
        "eq",
        "Brennstoffzelle · Anode: Stelle die Oxidation von H₂ auf.",
        "1|2|2",
        "H₂>H⁺|e⁻",
        "H₂ gibt insgesamt zwei Elektronen ab.",
        "H₂ → 2 H⁺ + 2 e⁻"
      ],
      [
        "eq",
        "Brennstoffzelle · Kathode: Stelle die Reduktion von O₂ zu Wasser auf.",
        "1|4|4|2",
        "O₂|H⁺|e⁻>H₂O",
        "O₂ liefert den Sauerstoff für zwei Wassermoleküle.",
        "O₂ + 4 H⁺ + 4 e⁻ → 2 H₂O"
      ],
      [
        "eq",
        "Elektrolyse: Bilde die Gesamtgleichung mit kleinsten ganzen Koeffizienten.",
        "2|2|1",
        "H₂O>H₂|O₂",
        "Multipliziere die Kathodengleichung mit 2 und kürze H⁺ und e⁻.",
        "2 H₂O → 2 H₂ + O₂"
      ],
      [
        "eq",
        "Brennstoffzelle: Bilde die Gesamtgleichung mit kleinsten ganzen Koeffizienten.",
        "2|1|2",
        "H₂|O₂>H₂O",
        "Multipliziere die Teilgleichung der Anode mit 2.",
        "2 H₂ + O₂ → 2 H₂O"
      ]
    ]
  },
  {
    "id": "klassen",
    "group": "o",
    "title": "Stoffklassen erkennen",
    "desc": "Tippe zuerst das entscheidende Strukturmerkmal an und ordne dann die Stoffklasse zu.",
    "qs": [
      [
        "class",
        "CH₃|–|CH₂|–|CH₃",
        "1,3",
        "Alkan",
        "Bei einem Alkan gibt es im Kohlenstoffgerüst nur C–C-Einfachbindungen.",
        "Propan ist ein Alkan. Hier sind beide Bindungen des C-Gerüsts Einfachbindungen."
      ],
      [
        "class",
        "CH₂|=|CH|–|CH₃",
        "1",
        "Alken",
        "Suche eine Mehrfachbindung zwischen zwei C-Atomen.",
        "Propen ist ein Alken; entscheidend ist C=C."
      ],
      [
        "class",
        "HC|≡|C|–|CH₃",
        "1",
        "Alkin",
        "Achte auf die Zahl der Bindungsstriche zwischen zwei C-Atomen.",
        "Propin ist ein Alkin; entscheidend ist C≡C."
      ],
      [
        "class",
        "CH₃|–|CH₂|–|OH",
        "4",
        "Alkohol",
        "Hier ist die OH-Gruppe an ein gesättigtes C-Atom gebunden.",
        "Ethanol ist ein Alkohol. Kennzeichnend ist die Hydroxygruppe."
      ],
      [
        "class",
        "CH₃|–|CH₂|–|C(=O)H",
        "4",
        "Aldehyd",
        "Am C-Atom der C=O-Gruppe sitzt ein H-Atom.",
        "Propanal ist ein Aldehyd; entscheidend ist die endständige Gruppe –CHO."
      ],
      [
        "class",
        "CH₃|–|C(=O)|–|CH₃",
        "2",
        "Keton",
        "Das C-Atom der C=O-Gruppe ist mit zwei C-Atomen verbunden.",
        "Propanon ist ein Keton; die Carbonylgruppe liegt innerhalb der C-Kette."
      ],
      [
        "class",
        "CH₃|–|C(=O)OH",
        "2",
        "Carbonsäure",
        "C=O und OH sitzen am selben C-Atom.",
        "Ethansäure ist eine Carbonsäure; entscheidend ist –COOH."
      ],
      [
        "class",
        "CH₃|–|C(=O)O|–|CH₂|–|CH₃",
        "2",
        "Ester",
        "Auf C=O folgt ein einfach gebundenes O-Atom, danach ein weiterer C-Rest.",
        "Das ist Ethansäureethylester, auch Ethylethanoat. Entscheidend ist –C(=O)–O–C."
      ]
    ]
  },
  {
    "id": "namen",
    "group": "o",
    "title": "Namen bauen und lesen",
    "desc": "Setze Namen aus Bausteinen zusammen und übersetze Namen zurück in Strukturen.",
    "qs": [
      [
        "build",
        "Benenne: CH₃–CH(OH)–CH₂–CH₃",
        "Butan|2|-ol",
        "Propan,Butan,Pentan|1,2,3|-al,-on,-ol",
        "Die OH-Gruppe bekommt die kleinste mögliche Positionszahl.",
        "Butan-2-ol: vier C-Atome, OH an C-2."
      ],
      [
        "build",
        "Benenne: CH₃–CH=CH–CH₂–CH₃",
        "Pent|2|-en",
        "But,Pent,Hex|1,2,3|-an,-en,-in",
        "Finde die längste Kette mit der Doppelbindung und nummeriere vom näheren Ende.",
        "Pent-2-en: fünf C-Atome, Doppelbindung zwischen C-2 und C-3."
      ],
      [
        "build",
        "Benenne: CH₃–CH₂–C(=O)–CH₂–CH₃",
        "Pentan|3|-on",
        "Butan,Pentan,Hexan|1,2,3|-al,-on,-ol",
        "Die Carbonylgruppe liegt mitten in einer fünfgliedrigen C-Kette.",
        "Pentan-3-on ist ein Keton."
      ],
      [
        "choice",
        "Welche Halbstrukturformel gehört zu 2-Methylbutan?",
        "CH₃–CH(CH₃)–CH₂–CH₃",
        "CH₃–CH₂–CH₂–CH₂–CH₃|CH₃–CH(CH₃)–CH₃|CH₃–CH(CH₃)–CH₂–CH₃|CH₃–C(CH₃)₂–CH₃",
        "Butan ist die Stammkette; Methyl steht an C-2.",
        "Vier C-Atome bilden die Hauptkette. Das fünfte sitzt als CH₃-Seitengruppe an C-2."
      ],
      [
        "choice",
        "Welche Halbstrukturformel gehört zu 3-Methylbutanal?",
        "CH₃–CH(CH₃)–CH₂–CHO",
        "CH₃–CH₂–CH(CH₃)–CHO|CH₃–CH(CH₃)–CH₂–CHO|CH₃–C(=O)–CH(CH₃)–CH₃|CH₃–CH(CH₃)–CH₂–CH₂OH",
        "Das C-Atom der –CHO-Gruppe ist C-1.",
        "Vom Aldehydende aus liegt die Methylgruppe an C-3."
      ],
      [
        "choice",
        "Wie heißt H–C(=O)–O–CH₂–CH₃?",
        "Methansäureethylester (Ethylmethanoat)",
        "Ethansäuremethylester (Methylethanoat)|Methansäureethylester (Ethylmethanoat)|Propansäure|Ethanal",
        "Trenne gedanklich an der Bindung zwischen dem C der Carbonylgruppe und dem einfach gebundenen O.",
        "Der Säurerest hat ein C-Atom (Methansäure), der Alkoholrest zwei (Ethyl)."
      ]
    ]
  },
  {
    "id": "isomer",
    "group": "o",
    "title": "Isomerie-Detektiv",
    "desc": "Vergleiche Verknüpfungen, nicht nur die Schreibrichtung.",
    "qs": [
      [
        "choice",
        "CH₃–CH₂–CH₂–CH₃ und CH₃–CH(CH₃)–CH₃: Wie hängen sie zusammen?",
        "Konstitutionsisomere",
        "Dasselbe Molekül|Konstitutionsisomere|Unterschiedliche Summenformeln",
        "Zähle zuerst C und H, betrachte dann die Verzweigung.",
        "Beide C₄H₁₀, aber Butan ist unverzweigt und 2-Methylpropan verzweigt."
      ],
      [
        "choice",
        "CH₃–CH(OH)–CH₂–CH₃ und CH₃–CH₂–CH(OH)–CH₃: Wie hängen sie zusammen?",
        "Dasselbe Molekül",
        "Dasselbe Molekül|Konstitutionsisomere|Unterschiedliche Summenformeln",
        "Lies eine Formel von der anderen Seite.",
        "In beiden Fällen ist es Butan-2-ol: Die OH-Gruppe hat die kleinste Zahl 2."
      ],
      [
        "choice",
        "CH₃–CH₂–CHO und CH₃–C(=O)–CH₃: Wie hängen sie zusammen?",
        "Konstitutionsisomere",
        "Dasselbe Molekül|Unterschiedliche Summenformeln|Konstitutionsisomere",
        "Zähle die Atome und bestimme beide Stoffklassen.",
        "Beide C₃H₆O, aber Propanal ist ein Aldehyd und Propanon ein Keton."
      ],
      [
        "multi",
        "Wähle alle drei unterschiedlichen C-Gerüste zur Summenformel C₅H₁₂ aus. Nimm keine zweite Schreibweise desselben Moleküls.",
        "0|2|4",
        "CH₃–CH₂–CH₂–CH₂–CH₃|CH₃–CH₂–CH₂–CH₃|CH₃–CH(CH₃)–CH₂–CH₃|CH₃–CH₂–CH(CH₃)–CH₃|CH₃–C(CH₃)₂–CH₃",
        "Suche eine Kette mit fünf C-Atomen, eine mit vier und eine mit drei C-Atomen.",
        "Pentan, 2-Methylbutan und 2,2-Dimethylpropan. Die beiden Schreibweisen von 2-Methylbutan sind gleichwertig.",
        ["0|3|4"]
      ],
      [
        "choice",
        "Welches Paar zeigt Stellungsisomerie innerhalb derselben Stoffklasse?",
        "Butan-1-ol und Butan-2-ol",
        "Butan-1-ol und Butan-2-ol|Propanal und Propanon|Butan und Pentan|Pentan und 2-Methylbutan",
        "Gleiche die Summenformel und Stoffklasse ab. Nur die Position der Gruppe soll sich ändern.",
        "Beide sind Alkohole mit C₄H₁₀O; nur die Position der OH-Gruppe ändert sich."
      ]
    ]
  },
  {
    "id": "dipol",
    "revision": "bindung-basis-2",
    "group": "o",
    "title": "Bindungspolarität und Partialladungen",
    "desc": "Berechne ΔEN und ordne den Bindungspartnern ihre Partialladungen zu.",
    "qs": [
      [
        "polar",
        "H|Cl|Geradlinig; zwei verschiedene Atome.|H 2,20 · Cl 3,16",
        "0.96|polar|Cl|H",
        "",
        "Das stärker elektronegative Atom trägt δ⁻. Das andere Atom trägt δ⁺.",
        "H δ⁺, Cl δ⁻. Die Bindungselektronen sind zum Cl verschoben."
      ],
      [
        "polar",
        "C|O|CO₂: O=C=O, linear und symmetrisch. Werte die C–O-Bindung aus.|C 2,55 · O 3,44",
        "0.89|polar|O|C",
        "",
        "Vergleiche die EN-Werte der beiden Bindungspartner.",
        "C–O ist polar (O δ⁻, C δ⁺). Der Bindungsdipol zeigt von C zu O."
      ],
      [
        "polar",
        "H|O|H₂O: gewinkelt. Werte die O–H-Bindung aus.|H 2,20 · O 3,44",
        "1.24|polar|O|H",
        "",
        "O zieht die gemeinsamen Elektronen stärker an als H.",
        "O ist δ⁻, H ist δ⁺. Die beiden O–H-Bindungsdipole heben sich nicht auf."
      ],
      [
        "polar",
        "Cl|Cl|Cl₂: zwei identische Atome.|Cl 3,16",
        "0|unpolar|keins|keins",
        "",
        "Vergleiche die beiden EN-Werte.",
        "Bei ΔEN = 0 ziehen beide Bindungspartner die Elektronen gleich stark an."
      ],
      [
        "choice",
        "Eine C=O-Bindung ist mit C δ⁺ und O δ⁻ beschriftet. Welche Pfeilrichtung passt dazu?",
        "Von C zu O",
        "Von O zu C|Von C zu O|Kein Pfeil",
        "Die Pfeilspitze liegt auf der partiell negativen Seite.",
        "Der Bindungsdipol zeigt von C (δ⁺) zu O (δ⁻)."
      ]
    ]
  },
  {
    "id": "mix",
    "group": "o",
    "title": "Mischlabor",
    "desc": "Sage das Ergebnis voraus, bevor du den simulierten Versuch startest.",
    "qs": [
      [
        "mix",
        "Wasser + Hexan",
        "zwei Phasen",
        "gut mischbar|zwei Phasen",
        "Wasser ist polar, Hexan ist unpolar.",
        "Hexan und Wasser bilden zwei Phasen."
      ],
      [
        "mix",
        "Wasser + Ethanol",
        "gut mischbar",
        "gut mischbar|zwei Phasen",
        "Ethanol hat eine OH-Gruppe und einen kurzen unpolaren C-Rest.",
        "Ethanol ist mit Wasser mischbar. Der Einfluss der OH-Gruppe ist bei der kurzen C-Kette deutlich."
      ],
      [
        "mix",
        "Hexan + Heptan",
        "gut mischbar",
        "gut mischbar|zwei Phasen",
        "Beide Stoffe sind Alkane.",
        "Beide sind unpolar und gut miteinander mischbar."
      ],
      [
        "mix",
        "Wasser + Hexan-1-ol (gleiche Volumina)",
        "zwei Phasen",
        "gut mischbar|zwei Phasen",
        "Vergleiche die C-Kettenlänge mit Ethanol.",
        "Hexan-1-ol ist in Wasser nur begrenzt löslich. Der längere unpolare C-Rest fällt stärker ins Gewicht; bei gleichen Volumina bleiben zwei Phasen."
      ],
      [
        "choice",
        "Wie ändert sich die Wasserlöslichkeit in der Reihe Ethanol → Butan-1-ol → Hexan-1-ol?",
        "Sie nimmt ab.",
        "Sie nimmt zu.|Sie nimmt ab.|Sie bleibt gleich.",
        "In allen drei Molekülen gibt es eine OH-Gruppe, aber der C-Rest wird länger.",
        "Bei gleichem polaren Strukturmerkmal nimmt der unpolare Anteil mit längerer C-Kette zu. Die Wasserlöslichkeit nimmt ab."
      ],
      [
        "choice",
        "Ethylacetat (Ethansäureethylester) enthält polare Bindungen. Bei gleichen Volumina mit Wasser siehst du zwei Phasen. Welche Folgerung passt?",
        "Polare Bindungen allein garantieren keine vollständige Mischbarkeit mit Wasser.",
        "Der Ester enthält doch keine polaren Bindungen.|Polare Bindungen allein garantieren keine vollständige Mischbarkeit mit Wasser.|Jeder Ester ist völlig unlöslich in Wasser.",
        "Zwei Phasen bedeuten nicht, dass gar nichts ineinander löslich ist.",
        "Ein Stoff kann polare Bindungen haben und mit Wasser nur begrenzt mischbar sein. Betrachte die ganze Struktur und die Beobachtung."
      ]
    ]
  }
];
