# Chemie-Klausurtrainer

[Trainer öffnen](https://r4menk4.github.io/Q2-Chemie-Klausurtrainer/) · [Selbst-Checkliste](https://r4menk4.github.io/Q2-Chemie-Klausurtrainer/#checkliste)

Eigenständige statische Lernseite, ohne Bibliotheken und ohne Server für Schülerantworten. Keine Daten werden übertragen.

- docs/werkstatt-daten.js und docs/werkstatt.js: Hauptpfad mit Kartenwerkstatt, Struktureditor, Dipolzeichnung und begründeten Fällen.
- docs/uebungen.js: Aufgabenbank, nach Modul-ID und Themenblock gruppiert.
- docs/klausurfaelle.js: sieben selbst erstellte Fälle inklusive Material, Operatoren und BE-Kriterien.
- docs/index.html: Startpunkt; docs/style.css und docs/app.js: Darstellung und Interaktion.
- Lehreransicht: URL mit ?test=1, auch direkt vor #klausur oder #fall/<Fall-ID>. Separater Lernstand, Lösungszugriff ohne eigene Eingabe, Auto-Ausfüllen der Übungsantworten, kommentierte Quellen.
- Schüleransicht: URL ohne ?test=1. Freitext wird nicht automatisch bewertet, Vergleichslösungen erfordern einen eigenen Eintrag.
- Technisch ist dies ein Lernangebot, keine vertrauliche Echtklausur: Lösungen sind Teil der statischen Anwendung. Testmodus ist eine separate Ansicht, kein Rollen- oder Geheimnisschutz.

## Ergänzungen zur Klausurvorbereitung

Für Chemie GK Q2 orientiert sich der Lernweg am Stoffumfang unter „Was kommt dran?“. Die vorhandene Werkstatt dient als gestalterisches Vorbild und als Ziel für individuelle Empfehlungen. Beim Gleichungsvergleich werden wie im vorhandenen Q2-GK-Erwartungshorizont gleichwertige Schreibweisen mit Oxoniumionen berücksichtigt.

- #einstieg: sechs Aufgaben mit Erstversuch, Kriterienvergleich bei Freitext und persönlichem Übungsplan.
- #frei: zwei frei zu bearbeitende Aufgaben mit Papieroption und Kriterien zum Abhaken.
- #kurzprobe: zwei Materialblöcke, sechs Teilaufgaben, 20 BE, gemeinsame Lösungsfreigabe nach der Abgabe. Die Gasvolumina sind didaktische Modelldaten.

Inhalte in docs/training-daten.js, Bedienlogik in docs/training.js. Fortschritte werden lokal und getrennt nach Ansicht gespeichert.
## Selbst-Checkliste für die kommende Klausur
Unter #checkliste sind die Kompetenzen 1–10 und 12–23 direkt mit einzelnen Übungen und Klausurteilaufgaben verknüpft. Die Fallroute #fall/<Fall-ID>/<Teilaufgabe> springt unmittelbar zur gewählten Aufgabe. Kompetenz 19 wird mit eigenständiger Ladungszuordnung und gezeichneten Bindungspfeilen trainiert. Für Kompetenz 20 gibt es einen kurzen Vergleich von CO₂ und H₂O und eine Transferfrage in einem Klausurfall. Die Einschätzung je Kompetenz bleibt lokal in der jeweiligen Schüler- oder Lehrkraftansicht. Die Werkstätten #werk/cistrans und #werk/en üben die räumliche Anordnung an Doppelbindungen und die Unterrichtsgrenzen für ΔEN. Neue Kurzproben verwenden den angepassten Organikblock. Bereits begonnene Kurzproben behalten ihre zugehörigen Aufgaben.


## Bildmaterial
Die lokal eingebundenen Laboransichten, Mischproben und die Kugeloberflächen in docs/bilder wurden für diesen Trainer mit ImageGen erstellt. Die Gerätebilder illustrieren Modellaufbauten. Zustände und Messwerte stammen aus den jeweiligen Aufgaben. Elementsymbole, Partialladungen, Bindungsordnungen und Dipolpfeile werden im Programm gesetzt.

## Molekülbaukasten
Die neun digitalen Strukturaufgaben übernehmen den Bedienweg aus dem Q2-Vorwissen-Programm „Organische Chemie“, Modul „Strukturformeln zeichnen“: vorgegebenes Gerüst, einstellbare Bindungsordnung und explizite H-Atome per Ziehen, Antippen oder Tastatur. Bei den verzweigten C₅H₁₂-Isomeren wird zusätzlich die Gerüstform gewählt. Die freie Zeichnung auf Papier bietet den anschließenden Transfer. Die neuen Bauversuche werden getrennt von den früheren Rasterzeichnungen gespeichert.
