const CASES = [
  {
    "id": "schullabor",
    "group": "e",
    "title": "Abnahme einer Wasserstoffanlage",
    "intro": "Vor der Inbetriebnahme prüft ein Serviceteam den Gasertrag eines kleinen Wasserelektrolyseurs. Ist die Anlage dicht genug für die Abnahme?",
    "min": "25–30",
    "materials": [
      [
        "M1 · Versuchsprotokoll",
        "<p>Angesäuertes Wasser wird bei konstanter Stromstärke elektrolysiert. Temperatur und Druck sind an beiden Messrohren gleich. Die beiden Rohrskalen starten bei 0 mL.</p><table><thead><tr><th>Zeit / min</th><th>Rohr A / mL</th><th>Rohr B / mL</th></tr></thead><tbody><tr><td>0</td><td>0</td><td>0</td></tr><tr><td>2</td><td>8</td><td>4</td></tr><tr><td>4</td><td>16</td><td>8</td></tr><tr><td>6</td><td>22</td><td>12</td></tr></tbody></table>"
      ],
      [
        "M2 · Beobachtungen",
        "<p>Rohr A liegt am Minuspol, Rohr B am Pluspol. Die Probe aus A reagiert bei der Knallgasprobe positiv. Bei der Probe aus B flammt ein glimmender Holzspan auf.</p><p>Das Serviceteam notiert außerdem: Gegen Ende entweichen an einem Anschluss von Rohr A vereinzelt Gasbläschen.</p>"
      ]
    ],
    "tasks": [
      {
        "afb": "I",
        "be": 4,
        "ask": "Benenne für beide Rohre die Elektrode und das nachgewiesene Gas. Nutze M2.",
        "rubric": [
          [
            2,
            "A: Kathode am Minuspol, Wasserstoff (H₂)."
          ],
          [
            2,
            "B: Anode am Pluspol, Sauerstoff (O₂)."
          ]
        ]
      },
      {
        "afb": "II",
        "be": 6,
        "ask": "Stelle für den sauren Elektrolyseur die beiden Teilgleichungen und die Gesamtgleichung auf.",
        "rubric": [
          [
            2,
            "Kathode: 2 H⁺ + 2 e⁻ → H₂ oder 2 H₃O⁺ + 2 e⁻ → H₂ + 2 H₂O. Für beide Teilgleichungen gelten auch ausgeglichene Vielfache."
          ],
          [
            2,
            "Anode: 2 H₂O → O₂ + 4 H⁺ + 4 e⁻ oder 6 H₂O → O₂ + 4 H₃O⁺ + 4 e⁻."
          ],
          [
            2,
            "Nach Elektronenausgleich und Kürzen: 2 H₂O → 2 H₂ + O₂."
          ]
        ]
      },
      {
        "afb": "II",
        "be": 5,
        "ask": "Werte die Volumina nach 2 und 4 Minuten aus und erkläre ihr Verhältnis mit der Gesamtgleichung.",
        "rubric": [
          [
            2,
            "Aus M1: 8 : 4 und 16 : 8 ergeben jeweils 2 : 1."
          ],
          [
            2,
            "Auf ein Mol O₂ entstehen laut Koeffizienten zwei Mol H₂."
          ],
          [
            1,
            "Bei gleicher Temperatur und gleichem Druck entspricht das Stoffmengenverhältnis dem Gasvolumenverhältnis."
          ]
        ]
      },
      {
        "afb": "III",
        "be": 5,
        "ask": "Beurteile die Aussage: „Bei Minute 6 muss sich die Reaktionsgleichung geändert haben.“ Nutze M1 und M2.",
        "rubric": [
          [
            2,
            "Aus 12 mL O₂ sind unter gleichen Bedingungen 24 mL H₂ zu erwarten; gemessen werden 22 mL."
          ],
          [
            2,
            "In A fehlen gegenüber der Erwartung 2 mL; die beobachteten Gasbläschen am Anschluss stützen Gasverlust in A als Erklärung."
          ],
          [
            1,
            "Die Aussage folgt nicht aus den Daten. Ein Wiederholungsversuch mit dichtem Anschluss könnte die Erklärung prüfen."
          ]
        ]
      }
    ]
  },
  {
    "id": "modellfahrzeug",
    "group": "e",
    "title": "Wenn der Gepäckschlepper stehen bleibt",
    "intro": "Ein Flughafen testet auf dem Betriebsgelände einen kleinen wasserstoffbetriebenen Gepäckschlepper. Die Werkstatt untersucht, was den Elektromotor zum Stillstand bringt.",
    "min": "25–30",
    "materials": [
      [
        "M1 · Brennstoffzelle und Antrieb",
        "<p>Kammer L wird mit H₂ versorgt, Kammer R mit O₂. Zwischen beiden sitzt eine protonenleitende PEM. Außen verbindet ein Kabel beide Elektroden über einen Motor. Am Ausgang von R wird Wasser beobachtet.</p><p>Die Spannungsquelle der vorherigen Wasserelektrolyse ist beim Betrieb des Gepäckschleppers nicht angeschlossen.</p>"
      ],
      [
        "M2 · Eingriffe",
        "<table><thead><tr><th>Zustand</th><th>Was wird verändert?</th><th>Beobachtung</th></tr></thead><tbody><tr><td>1</td><td>Unverändert</td><td>Motor läuft</td></tr><tr><td>2</td><td>Äußeres Kabel unterbrochen</td><td>Motor steht</td></tr><tr><td>3</td><td>Kabel geschlossen; PEM durch protonendichte Trennwand ersetzt</td><td>Motor läuft nicht dauerhaft</td></tr></tbody></table>"
      ]
    ],
    "tasks": [
      {
        "afb": "I",
        "be": 4,
        "ask": "Benenne die Elektroden in L und R. Gib jeweils an, ob Oxidation oder Reduktion stattfindet.",
        "rubric": [
          [
            2,
            "L: Anode; Oxidation von H₂."
          ],
          [
            2,
            "R: Kathode; Reduktion von O₂."
          ]
        ]
      },
      {
        "afb": "II",
        "be": 6,
        "ask": "Stelle die beiden Teilgleichungen und die Gesamtgleichung der PEM-Brennstoffzelle auf.",
        "rubric": [
          [
            2,
            "L: H₂ → 2 H⁺ + 2 e⁻ (äquivalente Vielfache gelten)."
          ],
          [
            2,
            "R: O₂ + 4 H⁺ + 4 e⁻ → 2 H₂O."
          ],
          [
            2,
            "Gesamt: 2 H₂ + O₂ → 2 H₂O."
          ]
        ]
      },
      {
        "afb": "II",
        "be": 6,
        "ask": "Erkläre die Beobachtungen in Zustand 2 und 3 über die Wege der Elektronen und Protonen.",
        "rubric": [
          [
            3,
            "In Zustand 2 können e⁻ nicht von L über den äußeren Leiter und den Motor nach R gelangen. Es fließt kein Strom durch den Motor."
          ],
          [
            3,
            "In Zustand 3 verhindert die Trennwand den Transport von H⁺ von L nach R. Die Kathodenreaktion kann trotz geschlossenem Kabel nicht dauerhaft ablaufen."
          ]
        ]
      },
      {
        "afb": "III",
        "be": 4,
        "ask": "Beurteile: „Wenn wir das Wasser wieder elektrolysieren und den Wasserstoff zurückführen, kann der Schlepper ohne Energiezufuhr immer weiterfahren.“",
        "rubric": [
          [
            1,
            "Elektrolyse braucht elektrische Energie, um H₂ herzustellen."
          ],
          [
            1,
            "Die Brennstoffzelle liefert aus chemischer Energie elektrische Energie; auch Wärme wird frei."
          ],
          [
            1,
            "Schon bei idealer Rückgewinnung bleibt keine zusätzliche Energie übrig, um den Schlepper anzutreiben; reale Verluste machen die Bilanz schlechter."
          ],
          [
            1,
            "Die Behauptung ist falsch: Ohne neue Energiezufuhr ist kein Dauerbetrieb möglich."
          ]
        ]
      }
    ]
  },
  {
    "id": "speicher",
    "group": "e",
    "title": "Prüfstand im Windpark",
    "intro": "Ein Windpark erprobt, wie sich überschüssiger Strom in Form von Wasserstoff zwischenspeichern lässt. Ein Schichtprotokoll zeigt, dass eine Messreihe nicht zur Stoffbilanz passt.",
    "min": "30–35",
    "materials": [
      [
        "M1 · Drei Messreihen am Elektrolyseur",
        "<p>Die Messungen beginnen jeweils bei null. Alle Gasvolumina wurden bei gleichem Druck und gleicher Temperatur gemessen.</p><table><thead><tr><th>Messreihe</th><th>H₂ / mL</th><th>O₂ / mL</th></tr></thead><tbody><tr><td>1</td><td>24</td><td>12</td></tr><tr><td>2</td><td>32</td><td>12</td></tr><tr><td>3</td><td>32</td><td>16</td></tr></tbody></table><p>Vor der dritten Messreihe wurde ausschließlich die Verbindung am O₂-Messrohr neu abgedichtet.</p>"
      ],
      [
        "M2 · Erwartung und Messung",
        "<figure class=\"measurement\"><figcaption>O₂-Volumen in mL · Sollwert aus dem H₂-Volumen und Messwert</figcaption><section><strong>Versuch 1</strong><div class=\"reading\"><span>Soll</span><i class=\"reading-bar\" style=\"--volume:75%\"></i><b>12 mL</b></div><div class=\"reading\"><span>Messung</span><i class=\"reading-bar\" style=\"--volume:75%\"></i><b>12 mL</b></div></section><section><strong>Versuch 2</strong><div class=\"reading\"><span>Soll</span><i class=\"reading-bar\" style=\"--volume:100%\"></i><b>16 mL</b></div><div class=\"reading\"><span>Messung</span><i class=\"reading-bar\" style=\"--volume:75%\"></i><b>12 mL</b></div></section><section><strong>Versuch 3</strong><div class=\"reading\"><span>Soll</span><i class=\"reading-bar\" style=\"--volume:100%\"></i><b>16 mL</b></div><div class=\"reading\"><span>Messung</span><i class=\"reading-bar\" style=\"--volume:100%\"></i><b>16 mL</b></div></section></figure><p>Der gespeicherte Wasserstoff versorgt anschließend die Anodenseite einer PEM-Zelle. Sie betreibt eine Kontrollleuchte.</p>"
      ]
    ],
    "tasks": [
      {
        "afb": "I",
        "be": 4,
        "ask": "Beschreibe für alle drei Messreihen, wie sich erwartetes und gemessenes O₂-Volumen zueinander verhalten.",
        "rubric": [
          [
            1,
            "Reihe 1: Erwartung und Messung liegen bei 12 mL."
          ],
          [
            2,
            "Reihe 2: Erwartet sind 16 mL, gemessen nur 12 mL; es fehlen 4 mL."
          ],
          [
            1,
            "Reihe 3: Erwartung und Messung liegen bei 16 mL."
          ]
        ]
      },
      {
        "afb": "II",
        "be": 5,
        "ask": "Erläutere anhand der Gesamtgleichung, wie der Sollwert von 16 mL O₂ zustande kommt und an welchen Elektroden die Gase auftreten.",
        "rubric": [
          [
            2,
            "2 H₂O → 2 H₂ + O₂; bei gleichen Messbedingungen folgt H₂ : O₂ = 2 : 1."
          ],
          [
            1,
            "32 mL H₂ : 2 = 16 mL O₂."
          ],
          [
            2,
            "H₂ an der Kathode (−), O₂ an der Anode (+)."
          ]
        ]
      },
      {
        "afb": "II",
        "be": 6,
        "ask": "Vergleiche bei Elektrolyseur und PEM-Zelle die Polung der Anode und erläutere, welche Rolle der Strom bei der jeweiligen Energieumwandlung spielt.",
        "rubric": [
          [
            2,
            "Anode des Elektrolyseurs positiv, Anode der PEM-Zelle negativ; an beiden findet Oxidation statt."
          ],
          [
            2,
            "Elektrolyseur braucht elektrische Energie; in den Produkten wird chemische Energie gespeichert."
          ],
          [
            2,
            "PEM-Zelle setzt chemische Energie um; die Kontrollleuchte nutzt die elektrische Energie, außerdem wird Wärme frei."
          ]
        ]
      },
      {
        "afb": "III",
        "be": 5,
        "ask": "Beurteile, ob die Ergebnisse eher eine undichte Messverbindung oder eine andere Bilanz der Wasserspaltung stützen.",
        "rubric": [
          [
            1,
            "Nur Reihe 2 zeigt eine Abweichung vom erwarteten Verhältnis."
          ],
          [
            2,
            "Nach Abdichtung des O₂-Messrohrs wird bei unverändertem H₂-Wert wieder das erwartete O₂-Volumen gemessen."
          ],
          [
            1,
            "Ein Leck erklärt die fehlende aufgefangene Menge ohne neue Reaktionsgleichung."
          ],
          [
            1,
            "Die Daten stützen die Erklärung; eine Wiederholung unter gleichen Bedingungen würde sie absichern."
          ]
        ]
      }
    ]
  },
  {
    "id": "proben",
    "group": "o",
    "title": "Vier Proben für das Duftlabor",
    "intro": "In einem Duftlabor sind Etiketten vertauscht. Bestimme Stoffklassen und Namen anhand der Strukturkarten und prüfe eine Zuordnung.",
    "min": "25–30",
    "materials": [
      [
        "M1 · Strukturkarten",
        "<table><thead><tr><th>Probe</th><th>Halbstrukturformel</th></tr></thead><tbody><tr><td>A</td><td>CH₃–CH₂–CH₂–CHO</td></tr><tr><td>B</td><td>CH₃–C(=O)–CH₂–CH₃</td></tr><tr><td>C</td><td>CH₃–CH₂–C(=O)–O–CH₃</td></tr><tr><td>D</td><td>CH₃–CH₂–CH₂–COOH</td></tr></tbody></table>"
      ],
      [
        "M2 · Zwei Zettel aus dem Labor",
        "<p>Zettel 1: „Probe C: Säurerest mit drei C-Atomen; Alkoholrest mit einem C-Atom.“</p><p>Zettel 2: „C und D können keine Isomere sein. Sie gehören zu verschiedenen Stoffklassen.“</p>"
      ]
    ],
    "tasks": [
      {
        "afb": "I",
        "be": 6,
        "ask": "Ordne A bis D jeweils die Stoffklasse zu. Benenne zusätzlich A und B.",
        "rubric": [
          [
            2,
            "A: Aldehyd; Butanal."
          ],
          [
            2,
            "B: Keton; Butan-2-on (auch Butanon)."
          ],
          [
            1,
            "C: Ester."
          ],
          [
            1,
            "D: Carbonsäure."
          ]
        ]
      },
      {
        "afb": "II",
        "be": 4,
        "ask": "Benenne C und D. Erkläre an der Formel von C, woran du den Säurerest und den Alkoholrest erkennst.",
        "rubric": [
          [
            1,
            "C: Propansäuremethylester (auch Methylpropanoat)."
          ],
          [
            1,
            "D: Butansäure."
          ],
          [
            1,
            "Der Säurerest CH₃–CH₂–C(=O)– enthält drei C-Atome, einschließlich Carbonyl-C."
          ],
          [
            1,
            "Hinter dem einfach gebundenen O folgt –CH₃ als Alkoholrest. Das bestätigt Zettel 1."
          ]
        ]
      },
      {
        "afb": "II",
        "be": 5,
        "ask": "Zeichne oder notiere ein Gerüstisomer zu A, das ein Aldehyd bleibt. Begründe, warum es ein Isomer zu A ist.",
        "rubric": [
          [
            2,
            "CH₃–CH(CH₃)–CHO (gleichwertige Halbstruktur- oder Strukturformel)."
          ],
          [
            1,
            "2-Methylpropanal ist durch –CHO weiterhin ein Aldehyd."
          ],
          [
            1,
            "Beide Verbindungen haben die Summenformel C₄H₈O."
          ],
          [
            1,
            "Die Verknüpfung unterscheidet sich: verzweigtes statt unverzweigtes C-Gerüst."
          ]
        ]
      },
      {
        "afb": "III",
        "be": 5,
        "ask": "Beurteile die Aussage auf Zettel 2 anhand der beiden Strukturformeln C und D.",
        "rubric": [
          [
            2,
            "Durch Abzählen ergibt sich für C und D jeweils C₄H₈O₂."
          ],
          [
            2,
            "Die Atome sind verschieden verknüpft: Estergruppe –C(=O)–O–C gegenüber Carboxygruppe –C(=O)–OH."
          ],
          [
            1,
            "Zettel 2 ist falsch. C und D sind Konstitutionsisomere aus unterschiedlichen Stoffklassen."
          ]
        ]
      }
    ]
  },
  {
    "id": "trennung",
    "group": "o",
    "title": "Lösungsmittel für die Restaurierung",
    "intro": "Eine Restaurierungswerkstatt braucht für einen Test eine einphasige Mischung mit Wasser. Eine Liste mit Lösungsmitteln und ihre Materialdaten helfen bei der Vorauswahl.",
    "min": "25–30",
    "materials": [
      [
        "M1 · Molekülmodelle und EN-Werte",
        "<p>CO₂ ist linear: O=C=O. H₂O ist gewinkelt: H–O–H mit einem Winkel von ca. 105°.</p><p>EN-Werte (Pauling): H = 2,20; C = 2,55; O = 3,44.</p><p>Ethanol: CH₃–CH₂–OH. Hexan-1-ol: CH₃–(CH₂)₅–OH. Hexan: CH₃–(CH₂)₄–CH₃.</p>"
      ],
      [
        "M2 · Mischproben bei Raumtemperatur",
        "<p>Jeweils gleiche Volumina werden gemischt und stehen gelassen.</p><table><thead><tr><th>Probe</th><th>Gemisch</th><th>Beobachtung</th></tr></thead><tbody><tr><td>1</td><td>Wasser + Ethanol</td><td>Eine Phase</td></tr><tr><td>2</td><td>Wasser + Hexan-1-ol</td><td>Zwei Phasen</td></tr><tr><td>3</td><td>Wasser + Hexan</td><td>Zwei Phasen</td></tr></tbody></table>"
      ]
    ],
    "tasks": [
      {
        "afb": "I–II",
        "be": 5,
        "ask": "Berechne aus M1 ΔEN für O–H und C=O. Ordne die Bindungsarten nach der Unterrichtsregel zu. Zeichne für jede Bindung die Partialladungen und den chemischen Dipolpfeil ein. Im Textfeld kannst du die Richtung mit einem Pfeil angeben.",
        "rubric": [
          [
            2,
            "O–H: 3,44 − 2,20 = 1,24; C=O: 3,44 − 2,55 = 0,89."
          ],
          [
            2,
            "Hδ⁺ → Oδ⁻ und Cδ⁺ → Oδ⁻. Der chemische Dipolpfeil zeigt jeweils vom positiven zum negativen Ende."
          ],
          [
            1,
            "Beide Bindungen sind kovalent polar (0,5 ≤ ΔEN < 1,7)."
          ]
        ]
      },
      {
        "afb": "II",
        "be": 5,
        "ask": "Erkläre mit den Molekülformen aus M1, welches Molekül ein Dipol ist: H₂O oder CO₂.",
        "rubric": [
          [
            2,
            "CO₂: linear; die gleich großen C=O-Bindungsdipole zeigen in entgegengesetzte Richtungen."
          ],
          [
            1,
            "Sie heben sich auf; CO₂ ist kein Dipolmolekül."
          ],
          [
            2,
            "H₂O: gewinkelt; die O–H-Bindungsdipole heben sich nicht auf. H₂O ist ein Dipolmolekül."
          ]
        ]
      },
      {
        "afb": "II",
        "be": 5,
        "ask": "Erkläre die unterschiedlichen Beobachtungen der Proben 1 und 2 mit den Strukturformeln. Beziehe die OH-Gruppe und die Länge des Kohlenwasserstoffrests ein. Sage anschließend voraus, ob für gleiche Volumina Hexan und Heptan (C₇H₁₆) eine oder zwei Phasen zu erwarten sind.",
        "rubric": [
          [
            1,
            "Beide Verbindungen haben eine polare OH-Gruppe."
          ],
          [
            2,
            "Der unpolare C-Rest ist bei Hexan-1-ol deutlich länger als bei Ethanol."
          ],
          [
            1,
            "Ethanol ist vollständig mit Wasser mischbar. Hexan-1-ol ist schlechter wasserlöslich und bildet hier zwei Phasen."
          ],
          [
            1,
            "Hexan und Heptan sind unpolare Kohlenwasserstoffe. Nach der Faustregel „Gleiches löst sich in Gleichem“ ist eine Phase zu erwarten."
          ]
        ]
      },
      {
        "afb": "III",
        "be": 5,
        "ask": "Beurteile: „Hexan-1-ol und Hexan sind gleich unpolar, weil beide mit Wasser zwei Phasen bilden.“ Nutze M1 und M2.",
        "rubric": [
          [
            1,
            "M2 zeigt bei beiden Proben zwei Phasen. Daraus lässt sich weder die gelöste Menge noch eine Rangfolge der Wasserlöslichkeit ablesen."
          ],
          [
            1,
            "Hexan enthält keine OH-Gruppe und ist unpolar."
          ],
          [
            2,
            "Hexan-1-ol hat eine polare OH-Gruppe und einen unpolaren C-Rest. Es hat deshalb nicht dieselbe Polarität wie Hexan."
          ],
          [
            1,
            "Das Phasenergebnis bei einem Mischungsverhältnis reicht nicht für die behauptete Gleichheit aus."
          ]
        ]
      }
    ]
  },
  {
    "id": "lieferung",
    "group": "o",
    "title": "Fehletiketten beim Duftstoffhersteller",
    "intro": "Eine Anlage soll zwei geruchsgebende Rohstoffe korrekt übernehmen. Der Lieferant hat auf einigen Tabellen nur Summenformeln eingetragen. Prüfe, welche Aussagen sich aus Struktur oder Mischprobe tatsächlich ableiten lassen.",
    "min": "30–35",
    "materials": [
      [
        "M1 · Strukturkarten",
        "<table><thead><tr><th>Signal</th><th>Halbstrukturformel</th></tr></thead><tbody><tr><td>P</td><td>CH₃–C(=O)–O–CH₂–CH₃</td></tr><tr><td>Q</td><td>CH₃–CH₂–CH₂–COOH</td></tr><tr><td>R</td><td>CH₃–CH(CH₃)–CH₂–OH</td></tr><tr><td>S</td><td>CH₃–CH₂–CH₂–CH₂–OH</td></tr></tbody></table><p>Die Produktion benötigt einen Ester. Das Einkaufssystem lässt jedoch nur Summenformeln als Suchkriterium zu.</p>"
      ],
      [
        "M2 · Aussage der Qualitätssicherung",
        "<p>Eine Probe gleichen Volumens aus P und Wasser ergibt nach dem Absetzen zwei Phasen. Dasselbe Bild erhält das Team bei einem anderen Versuch mit Hexan und Wasser.</p><p>In der Schichtübergabe steht: „Folglich sind P und Hexan gleichermaßen unpolar.“</p>"
      ]
    ],
    "tasks": [
      {
        "afb": "I",
        "be": 5,
        "ask": "Ordne P–S den Stoffklassen zu und gib die namensgebende Gruppe für P oder Q an.",
        "rubric": [
          [
            1,
            "P: Ester."
          ],
          [
            1,
            "Q: Carbonsäure."
          ],
          [
            2,
            "R und S: Alkohole."
          ],
          [
            1,
            "P: Estergruppe –C(=O)–O–C oder Q: Carboxygruppe –COOH."
          ]
        ]
      },
      {
        "afb": "II",
        "be": 5,
        "ask": "Benenne P, Q und R. Begründe bei P mit der Struktur, welcher Teil des Namens zum Rest auf der Sauerstoffseite gehört.",
        "rubric": [
          [
            1,
            "P: Ethansäureethylester bzw. Ethylethanoat."
          ],
          [
            1,
            "Q: Butansäure."
          ],
          [
            1,
            "R: 2-Methylpropan-1-ol."
          ],
          [
            2,
            "Begründung: Der an das einfach gebundene O gebundene Rest ist –CH₂–CH₃, also Ethyl."
          ]
        ]
      },
      {
        "afb": "II",
        "be": 5,
        "ask": "Erkläre, weshalb das Einkaufssystem P und Q nicht sicher unterscheiden kann. Zeige am Paar R und S, dass die gleiche Schwierigkeit auch innerhalb einer Stoffklasse auftreten kann.",
        "rubric": [
          [
            2,
            "P und Q haben beide C₄H₈O₂, aber eine unterschiedlich verknüpfte funktionelle Gruppe."
          ],
          [
            2,
            "R und S haben beide C₄H₁₀O und eine OH-Gruppe. R hat ein verzweigtes, S ein unverzweigtes C-Gerüst."
          ],
          [
            1,
            "Die Summenformel erfasst nur die Atomzahlen. Für eine sichere Entscheidung braucht man die Struktur."
          ]
        ]
      },
      {
        "afb": "III",
        "be": 5,
        "ask": "Beurteile die Aussage in M2. Nutze Strukturmerkmale und die Aussagekraft des Versuchs, ohne zwischenmolekulare Wechselwirkungen heranzuziehen.",
        "rubric": [
          [
            1,
            "Zwei Phasen bei gleichen Volumina zeigen, dass keine vollständige Mischbarkeit mit Wasser vorliegt."
          ],
          [
            2,
            "P hat polare Bindungen an der Estergruppe und unpolare Kohlenwasserstoffreste; Hexan hat keine Estergruppe und ist unpolar."
          ],
          [
            2,
            "Die Beobachtung quantifiziert weder die gelöste Menge noch die Polarität. Gleiche Phasenzahl rechtfertigt keine gleiche Einstufung."
          ]
        ]
      }
    ]
  }
];

CASES.push({
  id:"strukturkarten", group:"o", title:"Vier Strukturkarten im Gaslabor", min:"20–25",
  intro:"Ein Labor sortiert vier Kohlenwasserstoffe. Bei einer Probe reicht die Halbstrukturformel für ein eindeutiges Etikett nicht aus.",
  materials:[["M1 · Karten aus dem Labor",
    "<p>A　CH₃–CH₂–CH₂–CH₃<br>B　CH₂=CH–CH₂–CH₃<br>C　CH₃–CH=CH–CH₃<br>D　HC≡C–CH₂–CH₃</p>"],
    ["M2 · Eintrag im Laborbuch","<p>Zu C liegen zwei Etiketten vor: cis-But-2-en und trans-But-2-en. Eine Mitarbeiterin vermutet, durch Drehen einer Zeichnung auf dem Tisch werde aus der einen Form die andere.</p>"]],
  tasks:[
    {afb:"I",be:5,ask:"Ordne A bis D den Stoffklassen zu. Gib die Bindungsmerkmale an, an denen du die drei Klassen erkennst.",
     rubric:[[1,"A ist ein Alkan. Im C-Gerüst liegen ausschließlich Einfachbindungen vor."],[2,"B und C sind Alkene. Beide enthalten eine C=C-Doppelbindung."],[2,"D ist ein Alkin. Es enthält eine C≡C-Dreifachbindung."]]},
    {afb:"II",be:5,ask:"Prüfe für B und C getrennt, ob cis-trans-Isomerie möglich ist. Vergleiche an jedem Doppelbindungs-C die beiden gebundenen Gruppen.",
     rubric:[[1,"Voraussetzung: An jedem der beiden Doppelbindungs-C müssen zwei verschiedene Gruppen sitzen."],[2,"B: Am endständigen C sitzen H und H, am zweiten H und Ethyl. Das erste C erfüllt die Voraussetzung nicht. Es gibt kein cis-trans-Paar."],[2,"C: An jedem Doppelbindungs-C sitzen H und CH₃. Die Voraussetzung ist auf beiden Seiten erfüllt."]]},
    {afb:"II",be:5,drawing:"but2en",ask:"Zeichne zu den beiden Namen in M2 je eine beschriftete Strukturformel. Zeige an jedem Doppelbindungs-C die Lage von H und CH₃. Du kannst auf Papier zeichnen und die Anordnung im Antwortfeld beschreiben.",
     rubric:[[1,"Beide Formeln zeigen eine C=C-Doppelbindung und an jedem Doppelbindungs-C je ein H und ein CH₃."],[2,"cis-But-2-en: Beide CH₃-Gruppen liegen auf derselben Seite der C=C-Achse, beide H auf der anderen."],[2,"trans-But-2-en: Die CH₃-Gruppen liegen auf entgegengesetzten Seiten der C=C-Achse. Eine gedrehte Darstellung derselben Form ist gleichwertig."]]},
    {afb:"III",be:5,ask:"Beurteile die Vermutung aus M2. Erkläre, was beim Drehen des Blatts mit der relativen Lage der Gruppen geschieht und warum zwei Stoffe vorliegen.",
     rubric:[[1,"Beide Moleküle haben die Summenformel C₄H₈ und dieselbe Verknüpfung."],[2,"Beim Drehen des Blatts bleibt die relative Lage erhalten: gleichseitig bleibt gleichseitig, gegenüberliegend bleibt gegenüberliegend."],[2,"Eine C=C-Doppelbindung ist nicht frei drehbar. Die beiden räumlichen Anordnungen sind unterscheidbare Isomere."]]}
  ]
});
