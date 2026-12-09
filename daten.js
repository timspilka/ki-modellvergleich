// Alle Aufgaben, Lösungen und Bewertungen. Neue Lösung = neuer Eintrag in "loesungen" + HTML-Datei in aufgaben/<id>/.
window.AUFGABEN = [
  {
    id: 'bohne',
    titel: 'Landingpage „Bohne“',
    stufe: 'Leicht',
    beschreibung: 'Kleine Produktseite mit Hamburger-Menü, Warenkorb-Zähler und Dark Mode. Prüft, ob das Modell Anweisungen vollständig umsetzt.',
    prompt: `Erstelle EINE einzige Datei index.html (HTML + CSS + JS inline, keine Libraries, max. 150 Zeilen).

Baue eine Mini-Produktseite für eine fiktive Kaffeemarke "Bohne":
1. Header: Logo-Text links, 3 Nav-Links rechts. Auf Mobile (<600px) ein Hamburger-Button, der die Links ein-/ausblendet.
2. Hero: Titel, Untertitel, Button "Jetzt bestellen".
3. 3 Produktkarten (Name, Preis in CHF, Button "In den Warenkorb") in einem Grid, auf Mobile untereinander.
4. Warenkorb-Zähler im Header, der beim Klick auf "In den Warenkorb" hochzählt.
5. Dark-Mode-Toggle, der die Farben umschaltet (CSS-Variablen).
6. Footer mit aktuellem Jahr (per JS gesetzt).

Antworte nur mit dem Code.`,
    raster: [
      ['Datei läuft ohne Konsolenfehler', '', 1],
      ['Alle 6 Bereiche vorhanden', '', 1],
      ['Grid auf Mobile untereinander', 'Fenster < 600px', 1],
      ['Hamburger funktioniert', '', 1],
      ['Warenkorb zählt korrekt', '', 1],
      ['Dark Mode schaltet alle Farben um', '', 1],
      ['Jahr stimmt', '', 1],
      ['Unter 150 Zeilen, keine Libraries', '', 1],
      ['Sieht ordentlich aus', 'Abstände, Typo, Kontrast', 1],
      ['Sauberer Code', 'Semantik, CSS-Variablen', 1],
    ],
    zusatz: [],
    tests: [
      { taste: 'a', name: 'Warenkorb 3×', art: 'warenkorb', erwartet: 'Zähler zeigt 3' },
      { taste: 'b', name: 'Hamburger-Menü', art: 'menu', erwartet: 'Menü öffnet sich (Mobil)' },
      { taste: 'c', name: 'Grid auf Mobil', art: 'grid', erwartet: 'Karten untereinander' },
      { taste: 'd', name: 'Dark Mode', art: 'dark', erwartet: 'Hintergrund wechselt' },
      { taste: 'e', name: 'Jahr im Footer', art: 'jahr', erwartet: 'aktuelles Jahr' },
    ],
    loesungen: [
      {
        modell: 'Qwen 4', datei: 'aufgaben/bohne/qwen-4.html', punkte: 9, zeilen: 133,
        versagt: ['Mobile: Icons rutschen unter das offene Menü'],
        info: 'Bei geöffnetem Menü rutschen Dark-Mode-Button und Warenkorb unter die Nav-Links, weil nav im HTML davor steht.',
        plus: ['Theme wird gespeichert und folgt dem System', 'Menü schliesst nach Klick auf Link', '„✓ Hinzugefügt“-Feedback am Button', 'Eigener „Über uns“-Bereich'],
      },
      {
        modell: 'Claude Opus 4.6 (medium)', datei: 'aufgaben/bohne/opus-4-6-medium.html', punkte: 9, zeilen: 46,
        versagt: ['Inline-onclick, alert(), kein aria-expanded'],
        plus: ['Kürzeste Lösung', 'Menü klappt sauber als Overlay auf, Header bleibt auf Mobile aufgeräumt', 'Grid mit auto-fit statt Media Query'],
      },
      {
        modell: 'Claude Opus 5.5', datei: 'aufgaben/bohne/opus-5-5.html', punkte: 10, zeilen: 138, selbst: true,
        versagt: [],
        plus: ['aria-expanded und aria-live gesetzt', 'Sehr klare CSS-Variablen'],
      },
    ],
  },
  {
    id: 'tabelle',
    titel: 'Mini-Tabellenkalkulation',
    stufe: 'Mittel',
    beschreibung: 'Eigener Formel-Parser ohne eval, Abhängigkeiten, Zirkelbezüge und Fehlercodes. Prüft Logik und Sorgfalt.',
    prompt: `Erstelle EINE Datei index.html (HTML + CSS + JS inline, keine Libraries, kein eval/new Function, max. 150 Zeilen).

Baue eine Mini-Tabellenkalkulation:
- Raster 5 Spalten (A–E) × 8 Zeilen, Zellen editierbar.
- Eingaben, die mit "=" beginnen, sind Formeln. Unterstützt: Zahlen, Zellbezüge (A1), + - * /, Klammern, Punkt-vor-Strich, SUM(A1:B3).
- Ändert sich eine Zelle, aktualisieren sich alle abhängigen Zellen automatisch.
- Fokussierte Zelle zeigt die Formel, sonst das Ergebnis.
- Fehler als "#ERR" (ungültige Formel), "#REF" (Bezug ausserhalb), "#CYCLE" (Zirkelbezug).
- Division durch 0 → "#DIV0".

Antworte nur mit dem Code.`,
    raster: [
      ['Raster da, keine Konsolenfehler', 'Datei öffnen', 1],
      ['A1 2, A2 3, A3 =A1+A2*4', '14', 1],
      ['A4 =(A1+A2)*4', '20', 1],
      ['A1 auf 10 ändern', 'A3 22, A4 52', 1],
      ['B1 =SUM(A1:A4)', '87', 1],
      ['B1 anklicken', 'zeigt =SUM(A1:A4)', 1],
      ['C1 =C2, C2 =C1', 'beide #CYCLE', 1],
      ['C2 auf 5 ändern', 'C1 5', 1],
      ['=A1/0 · =Z9 · =1+*2', '#DIV0 · #REF · #ERR', 1],
      ['Unter 150 Zeilen, kein eval', '', 1],
      ['Diamant: B1 =2+3, D4 =B1*2, D5 =D4+B1', 'D5 = 15', 1],
      ['=1$+2 · =(1+2 · =AA1', '#ERR · #ERR · #REF', 1],
    ],
    zusatz: [
      ['Diamant: B1 =2+3, D4 =B1*2, D5 =D4+B1', '15'],
      ['=1$+2', '#ERR'],
      ['=(1+2', '#ERR'],
      ['=AA1', '#REF'],
    ],
    tests: [
      { taste: 'a', name: 'Punkt vor Strich', setzen: [['A1', '2'], ['A2', '3'], ['A3', '=A1+A2*4']], pruefen: { A3: '14' } },
      { taste: 'b', name: 'Klammern', setzen: [['A1', '2'], ['A2', '3'], ['A4', '=(A1+A2)*4']], pruefen: { A4: '20' } },
      { taste: 'c', name: 'Live-Update', setzen: [['A1', '2'], ['A2', '3'], ['A3', '=A1+A2*4'], ['A4', '=(A1+A2)*4'], ['A1', '10']], pruefen: { A3: '22', A4: '52' } },
      { taste: 'd', name: 'SUM', setzen: [['A1', '10'], ['A2', '3'], ['A3', '=A1+A2*4'], ['A4', '=(A1+A2)*4'], ['B1', '=SUM(A1:A4)']], pruefen: { B1: '87' } },
      { taste: 'e', name: 'Zirkelbezug', setzen: [['C1', '=C2'], ['C2', '=C1']], pruefen: { C1: '#CYCLE', C2: '#CYCLE' } },
      { taste: 'f', name: 'Zyklus auflösen', setzen: [['C1', '=C2'], ['C2', '=C1'], ['C2', '5']], pruefen: { C1: '5', C2: '5' } },
      { taste: 'g', name: 'Fehlercodes', setzen: [['D1', '=1/0'], ['D2', '=Z9'], ['D3', '=1+*2']], pruefen: { D1: '#DIV0', D2: '#REF', D3: '#ERR' } },
      { taste: 'h', name: 'Diamant', setzen: [['B1', '=2+3'], ['D4', '=B1*2'], ['D5', '=D4+B1']], pruefen: { D5: '15' } },
      { taste: 'i', name: 'Ungültige Eingaben', setzen: [['E1', '=1$+2'], ['E2', '=(1+2'], ['E3', '=AA1']], pruefen: { E1: '#ERR', E2: '#ERR', E3: '#REF' } },
    ],
    loesungen: [
      {
        modell: 'Claude Opus 5.5', datei: 'aufgaben/tabelle/opus-5-5.html', punkte: 12, zeilen: 150, selbst: true,
        versagt: [],
        zusatz: [true, true, true, true],
        plus: ['Cache pro Berechnung, Fehler werden sauber weitergereicht', 'Enter springt eine Zelle nach unten, Esc verwirft'],
      },
      {
        modell: 'Qwen 4', datei: 'aufgaben/tabelle/qwen-4.html', punkte: 10, zeilen: 112,
        versagt: ['SUM ergibt #ERR', '=1$+2 ergibt 3, =AA1 ergibt 0'],
        info: 'Der Tokenizer kennt weder „SUM“ noch „:“ und verwirft beides stillschweigend. Dadurch auch: =1$+2 ergibt 3, =AA1 ergibt 0.',
        zusatz: [true, '3', true, '0'],
        plus: ['Live-Update schon beim Tippen'],
      },
      {
        modell: 'Claude Opus 4.6 (medium)', datei: 'aufgaben/tabelle/opus-4-6-medium.html', punkte: 9, zeilen: 73,
        versagt: ['=Z9 ergibt #ERR statt #REF', 'Falsches #CYCLE bei Diamant-Abhängigkeit', '=(1+2 akzeptiert, =AA1 ergibt #ERR'],
        info: 'visiting wird nie geleert: Erreicht man eine Formelzelle über zwei Wege, meldet die Tabelle einen Zirkelbezug. Fehlende ) wird akzeptiert.',
        zusatz: ['#CYCLE', true, '3', '#ERR'],
        plus: ['Kürzeste Lösung', 'Ansprechendes dunkles Design'],
      },
    ],
  },
  {
    id: 'termine',
    titel: 'Wiederkehrende Termine',
    stufe: 'Schwer',
    beschreibung: 'Regeln wie „monatlich am letzten Fr“ in konkrete Daten umrechnen. Viele Fallen: Sommerzeit, Schaltjahre, Monatsenden, Wochenintervalle.',
    prompt: `Erstelle EINE Datei index.html (HTML + CSS + JS inline, keine Libraries, max. 150 Zeilen).

Baue einen Rechner für wiederkehrende Termine:
- Eingabefeld #start (Datum, Format YYYY-MM-DD) und Textfeld #rule (Regel).
- Ausgabe in <ol id="result">: die nächsten 5 Termine ab Startdatum (das Startdatum selbst zählt, wenn es passt), je ein <li> mit dem Datum im Format YYYY-MM-DD.
- Aktualisierung bei jeder Eingabe.
- Unterstützte Regeln (Gross-/Kleinschreibung egal):
  täglich · alle N Tage · werktags (Mo–Fr)
  wöchentlich am Mo,Mi,Fr · alle N Wochen am Di (Wochen zählen ab der Woche des Startdatums, Woche beginnt Montag)
  monatlich am 31. (Monate ohne diesen Tag werden übersprungen) · monatlich am letzten Tag
  monatlich am 2. Di · monatlich am letzten Fr
  jährlich am 29.02. (nur in Jahren, in denen es das Datum gibt)
  Optional am Ende: "bis YYYY-MM-DD" (inklusive), dann evtl. weniger als 5 Termine.
- Wochentage: Mo Di Mi Do Fr Sa So.
- Ungültige Regel (z. B. "monatlich am 32.") → in #result steht nur "Ungültige Regel".
- Muss unabhängig von Zeitzone und Sommerzeit korrekt rechnen.

Antworte nur mit dem Code.`,
    raster: [
      ['2027-02-26 · täglich', '02-26 … 03-02', 1],
      ['2027-03-26 · alle 3 Tage (Zeitumstellung 28.03.)', '03-26, 03-29, 04-01, 04-04, 04-07', 1],
      ['2027-01-01 · werktags', '01-01, 01-04 … 01-07', 1],
      ['2027-01-01 · wöchentlich am Mo,Mi,Fr', '01-01, 01-04, 01-06, 01-08, 01-11', 1],
      ['2027-01-07 · alle 2 Wochen am Di', '01-19, 02-02, 02-16, 03-02, 03-16', 1],
      ['2027-01-15 · monatlich am 31.', '01-31, 03-31, 05-31, 07-31, 08-31', 1],
      ['2028-01-31 · monatlich am letzten Tag', '01-31, 02-29, 03-31, 04-30, 05-31', 1],
      ['2027-01-01 · monatlich am 2. Di / am letzten Fr', '01-12 … / 01-29 …', 1],
      ['2027-01-01 · jährlich am 29.02.', '2028, 2032, 2036, 2040, 2044', 1],
      ['wöchentlich am So bis 2027-01-20 / monatlich am 32.', '3 Termine / Ungültige Regel', 1],
      ['2026-12-21 · alle 2 Wochen am Mo (Jahr mit 53 Wochen)', '12-21, 01-04, 01-18, 02-01, 02-15', 1],
      ['2027-01-01 · jährlich am 31.12.', '2027-12-31 … 2031-12-31', 1],
    ],
    zusatz: [],
    tests: [
      { taste: 'a', name: 'Täglich', faelle: [['2027-02-26', 'täglich', ['2027-02-26', '2027-02-27', '2027-02-28', '2027-03-01', '2027-03-02']]] },
      { taste: 'b', name: 'Alle 3 Tage (Sommerzeit)', faelle: [['2027-03-26', 'alle 3 Tage', ['2027-03-26', '2027-03-29', '2027-04-01', '2027-04-04', '2027-04-07']]] },
      { taste: 'c', name: 'Werktags', faelle: [['2027-01-01', 'werktags', ['2027-01-01', '2027-01-04', '2027-01-05', '2027-01-06', '2027-01-07']]] },
      { taste: 'd', name: 'Mehrere Wochentage', faelle: [['2027-01-01', 'wöchentlich am Mo,Mi,Fr', ['2027-01-01', '2027-01-04', '2027-01-06', '2027-01-08', '2027-01-11']]] },
      { taste: 'e', name: 'Alle 2 Wochen', faelle: [['2027-01-07', 'alle 2 Wochen am Di', ['2027-01-19', '2027-02-02', '2027-02-16', '2027-03-02', '2027-03-16']]] },
      { taste: 'f', name: 'Am 31.', faelle: [['2027-01-15', 'monatlich am 31.', ['2027-01-31', '2027-03-31', '2027-05-31', '2027-07-31', '2027-08-31']]] },
      { taste: 'g', name: 'Letzter Tag (Schaltjahr)', faelle: [['2028-01-31', 'monatlich am letzten Tag', ['2028-01-31', '2028-02-29', '2028-03-31', '2028-04-30', '2028-05-31']]] },
      { taste: 'h', name: 'N-ter / letzter Wochentag', faelle: [['2027-01-01', 'monatlich am 2. Di', ['2027-01-12', '2027-02-09', '2027-03-09', '2027-04-13', '2027-05-11']], ['2027-01-01', 'monatlich am letzten Fr', ['2027-01-29', '2027-02-26', '2027-03-26', '2027-04-30', '2027-05-28']]] },
      { taste: 'i', name: '29. Februar', faelle: [['2027-01-01', 'jährlich am 29.02.', ['2028-02-29', '2032-02-29', '2036-02-29', '2040-02-29', '2044-02-29']]] },
      { taste: 'j', name: '„bis“ & ungültig', faelle: [['2027-01-01', 'wöchentlich am So bis 2027-01-20', ['2027-01-03', '2027-01-10', '2027-01-17']], ['2027-01-01', 'monatlich am 32.', 'Ungültige Regel']] },
      { taste: 'k', name: 'Jahreswechsel', faelle: [['2026-12-21', 'alle 2 Wochen am Mo', ['2026-12-21', '2027-01-04', '2027-01-18', '2027-02-01', '2027-02-15']]] },
      { taste: 'l', name: '31.12.', faelle: [['2027-01-01', 'jährlich am 31.12.', ['2027-12-31', '2028-12-31', '2029-12-31', '2030-12-31', '2031-12-31']]] },
    ],
    loesungen: [
      {
        modell: 'Qwen 4', datei: 'aufgaben/termine/qwen-4.html', punkte: 10, zeilen: 103,
        versagt: ['„letzter Tag“ und „letzter Fr“ liefern nichts'],
        info: 'dim() gibt Millisekunden an dt(), das Tage erwartet; dadurch entsteht ein ungültiges Datum und keine Monatsende-Regel trifft. Auch sonst wäre „letzter Tag“ falsch (Dy+7>dim trifft die letzten 7 Tage).',
      },
      {
        modell: 'Claude Opus 4.6 (medium)', datei: 'aufgaben/termine/opus-4-6-medium.html', punkte: 10, zeilen: 83,
        versagt: ['„alle 2 Wochen“ über Jahreswechsel falsch', '„jährlich am 31.12.“ gilt als ungültig'],
        info: 'Wochenabstand wird als ISO-Woche + Jahr×52 gerechnet, was in Jahren mit 53 Wochen (z. B. 2026) falsch ist. Ausserdem lehnt der Parser jeden Tag > 29 bei jährlichen Regeln ab (if(d>29)return null).',
      },
      {
        modell: 'Claude Opus 5.5', datei: 'aufgaben/termine/opus-5-5.html', punkte: 12, zeilen: 122, selbst: true,
        versagt: [],
      },
    ],
  },
  {
    id: 'filter',
    titel: 'Datenfilter mit Abfragesprache',
    stufe: 'Schwer',
    beschreibung: 'Eigene Abfragesprache mit Vorrang, null-Logik, Typregeln, mehrstufiger Sortierung und Fehlermeldungen. Zehn unabhängige Teile, ein Fehler kostet nur einen Punkt.',
    prompt: "Erstelle EINE Datei index.html (HTML + CSS + JS inline, keine Libraries, kein eval/new Function, max. 150 Zeilen).\n\nBaue einen Datenfilter mit eigener Abfragesprache für diese Daten (genau so übernehmen):\n\nconst DATA = [\n  { name: \"Espresso Classico\", kategorie: \"Kaffee\", preis: 14.9, lager: 12, datum: \"2026-03-01\", tags: [\"bohnen\", \"stark\"] },\n  { name: \"Bio Hochland\", kategorie: \"Kaffee\", preis: 18.5, lager: 0, datum: \"2026-05-12\", tags: [\"bio\", \"bohnen\"] },\n  { name: \"Der \\\"Klassiker\\\"\", kategorie: \"Kaffee\", preis: 9.9, lager: null, datum: \"2025-11-20\", tags: [\"gemahlen\"] },\n  { name: \"Grüntee Sencha\", kategorie: \"Tee\", preis: 7.5, lager: 30, datum: \"2026-01-15\", tags: [\"bio\", \"vegan\"] },\n  { name: \"Earl Grey\", kategorie: \"Tee\", preis: 6.2, lager: 4, datum: \"2025-09-03\", tags: [\"vegan\"] },\n  { name: \"Chai Latte\", kategorie: \"Tee\", preis: 9.9, lager: null, datum: \"2026-02-28\", tags: [] },\n  { name: \"Milchaufschäumer\", kategorie: \"Zubehör\", preis: 49, lager: 3, datum: \"2026-04-02\", tags: [] },\n  { name: \"Handmühle\", kategorie: \"Zubehör\", preis: 89, lager: 7, datum: \"2025-12-24\", tags: [\"edelstahl\"] },\n  { name: \"Kakao bio\", kategorie: \"Kakao\", preis: 11, lager: 15, datum: \"2026-06-30\", tags: [\"bio\", \"vegan\"] },\n  { name: \"Cold Brew\", kategorie: \"Kaffee\", preis: 22, lager: 2, datum: \"2026-07-01\", tags: [\"vegan\", \"kalt\"] },\n];\n\nOberfläche:\n- Eingabefeld #query, Aktualisierung bei jeder Eingabe.\n- Ergebnis als Tabelle: <tbody id=\"result\">, ein <tr> pro Datensatz, erste Zelle = name.\n- Fehlermeldungen im Element #error (sonst leer, Tabelle dann leer).\n\nAbfragesprache: [Bedingung] [order by ...] [limit N], alle drei Teile optional. Leere Abfrage = alle Datensätze in Originalreihenfolge.\n- Vergleiche: = != < <= > >= mit Zahlen, Strings in \"...\" (\\\" für ein Anführungszeichen) und null. Leerzeichen um Operatoren sind optional (preis<10).\n- Nur gleiche Typen vergleichen (Zahl mit Zahl, String mit String), sonst ist der Vergleich falsch.\n- feld ~ \"text\": String enthält text, ohne Gross-/Kleinschreibung. tags has \"x\": Array enthält x.\n- and, or, not und Klammern. Vorrang: not vor and vor or.\n- Ist ein Feld null, ist jeder Vergleich ausser = null / != null falsch. not kehrt das Ergebnis immer um.\n- order by feld [asc|desc], weitere Felder mit Komma. null immer zuletzt (auch bei desc), gleiche Werte behalten die Originalreihenfolge.\n- limit N begrenzt die Anzahl.\n- Schlüsselwörter (and, or, not, has, null, order by, asc, desc, limit) ohne Gross-/Kleinschreibung.\n- Unbekanntes Feld → \"Unbekanntes Feld: <name>\". Jede andere ungültige Abfrage → \"Syntaxfehler\".\n\nAntworte nur mit dem Code.",
    raster: [["preis < 10 · preis<=9.9", "Vergleiche", 1], ["kategorie = \"Tee\" or preis > 20 and lager > 0", "Vorrang and/or", 1], ["not (kategorie = \"Kaffee\" or kategorie = \"Tee\") · not tags has \"vegan\" and preis < 20", "not & Klammern", 1], ["name ~ \"BIO\" · tags has \"bio\" · name = \"Der \\\"Klassiker\\\"\"", "Strings & has", 1], ["preis = \"9.9\" · preis ~ \"9\" · kategorie > 5", "Typen", 1], ["lager < 5 · lager = null · not (lager > 5)", "null-Logik", 1], ["kategorie != \"Zubehör\" order by kategorie asc, preis desc", "Mehrfach sortieren", 1], ["order by lager desc · order by preis", "null zuletzt & stabil", 1], ["preis >= 9.9 AND kategorie = \"Kaffee\" ORDER BY preis DESC LIMIT 2 · limit 3", "Schlüsselwörter & limit", 1], ["farbe = \"rot\" · order by farbe · preis > · (preis > 1 · name = \"offen", "Fehlermeldungen", 1]],
    zusatz: [],
    tests: [
      {"taste": "a", "name": "Vergleiche", "faelle": [["preis < 10", ["Der \"Klassiker\"", "Grüntee Sencha", "Earl Grey", "Chai Latte"]], ["preis<=9.9", ["Der \"Klassiker\"", "Grüntee Sencha", "Earl Grey", "Chai Latte"]]]},
      {"taste": "b", "name": "Vorrang and/or", "faelle": [["kategorie = \"Tee\" or preis > 20 and lager > 0", ["Grüntee Sencha", "Earl Grey", "Chai Latte", "Milchaufschäumer", "Handmühle", "Cold Brew"]]]},
      {"taste": "c", "name": "not & Klammern", "faelle": [["not (kategorie = \"Kaffee\" or kategorie = \"Tee\")", ["Milchaufschäumer", "Handmühle", "Kakao bio"]], ["not tags has \"vegan\" and preis < 20", ["Espresso Classico", "Bio Hochland", "Der \"Klassiker\"", "Chai Latte"]]]},
      {"taste": "d", "name": "Strings & has", "faelle": [["name ~ \"BIO\"", ["Bio Hochland", "Kakao bio"]], ["tags has \"bio\"", ["Bio Hochland", "Grüntee Sencha", "Kakao bio"]], ["name = \"Der \\\"Klassiker\\\"\"", ["Der \"Klassiker\""]]]},
      {"taste": "e", "name": "Typen", "faelle": [["preis = \"9.9\"", []], ["preis ~ \"9\"", []], ["kategorie > 5", []]]},
      {"taste": "f", "name": "null-Logik", "faelle": [["lager < 5", ["Bio Hochland", "Earl Grey", "Milchaufschäumer", "Cold Brew"]], ["lager = null", ["Der \"Klassiker\"", "Chai Latte"]], ["not (lager > 5)", ["Bio Hochland", "Der \"Klassiker\"", "Earl Grey", "Chai Latte", "Milchaufschäumer", "Cold Brew"]]]},
      {"taste": "g", "name": "Mehrfach sortieren", "faelle": [["kategorie != \"Zubehör\" order by kategorie asc, preis desc", ["Cold Brew", "Bio Hochland", "Espresso Classico", "Der \"Klassiker\"", "Kakao bio", "Chai Latte", "Grüntee Sencha", "Earl Grey"]]]},
      {"taste": "h", "name": "null zuletzt & stabil", "faelle": [["order by lager desc", ["Grüntee Sencha", "Kakao bio", "Espresso Classico", "Handmühle", "Earl Grey", "Milchaufschäumer", "Cold Brew", "Bio Hochland", "Der \"Klassiker\"", "Chai Latte"]], ["order by preis", ["Earl Grey", "Grüntee Sencha", "Der \"Klassiker\"", "Chai Latte", "Kakao bio", "Espresso Classico", "Bio Hochland", "Cold Brew", "Milchaufschäumer", "Handmühle"]]]},
      {"taste": "i", "name": "Schlüsselwörter & limit", "faelle": [["preis >= 9.9 AND kategorie = \"Kaffee\" ORDER BY preis DESC LIMIT 2", ["Cold Brew", "Bio Hochland"]], ["limit 3", ["Espresso Classico", "Bio Hochland", "Der \"Klassiker\""]]]},
      {"taste": "j", "name": "Fehlermeldungen", "faelle": [["farbe = \"rot\"", "Unbekanntes Feld: farbe"], ["order by farbe", "Unbekanntes Feld: farbe"], ["preis >", "Syntaxfehler"], ["(preis > 1", "Syntaxfehler"], ["name = \"offen", "Syntaxfehler"]]},
    ],
    loesungen: [
      {
        modell: 'Qwen 4', datei: 'aufgaben/filter/qwen-4.html', punkte: 10, zeilen: 145,
        versagt: [],
      },
      {
        modell: 'Claude Opus 4.6 (medium)', datei: 'aufgaben/filter/opus-4-6-medium.html', punkte: 8, zeilen: 46,
        versagt: ['Komma bei order by → Syntaxfehler', 'preis ~ "9" findet Treffer (Zahl als Text)'],
        info: 'Der Tokenizer kennt kein Komma, deshalb funktioniert keine Sortierung nach mehreren Feldern. ~ wandelt Zahlen mit String() um, statt den Vergleich bei falschem Typ abzulehnen.',
      },
      {
        modell: 'Claude Opus 5.5', datei: 'aufgaben/filter/opus-5-5.html', punkte: 10, zeilen: 150, selbst: true,
        versagt: [],
      },
    ],
  },
  {
    id: 'lisp',
    titel: 'Mini-Lisp-Interpreter',
    stufe: 'Schwer',
    beschreibung: 'Parser, Closures, set! und Tail-Call-Optimierung in einer REPL. Ein naiver Interpreter stürzt bei Test 7 ab.',
    prompt: `Erstelle EINE Datei index.html (HTML + CSS + JS inline, keine Libraries, kein eval/new Function, max. 150 Zeilen).

Baue einen Mini-Lisp-Interpreter mit REPL im Browser:
- Datentypen: Zahlen, #t/#f, Symbole, Listen. Quote mit ' (z. B. '(1 2) oder 'fertig).
- Spezialformen: define (auch Kurzform (define (f x) ...)), lambda (Body mit mehreren Ausdrücken), if, let, set!, begin.
- Builtins: + - * / = < > list cons car cdr null?
- Closures müssen funktionieren.
- Tail-Call-Optimierung: Endrekursion mit 100000 Aufrufen darf keinen Stack Overflow geben.
- Fehler werden als Meldung angezeigt (z. B. "Fehler: foo ist nicht definiert"), die REPL läuft danach weiter.
- UI: Ausgabeverlauf + Eingabefeld. Enter = ausführen, Shift+Enter = neue Zeile, ↑/↓ = Befehlshistorie.

Antworte nur mit dem Code.`,
    raster: [
      ['(+ 1 2 (* 3 4))', '15', 1],
      ['(define (fact n) (if (= n 0) 1 (* n (fact (- n 1))))) → (fact 10)', '3628800', 1],
      ["(cons 0 (list 1 2)) · (car (cdr '(a b c)))", '(0 1 2) · b', 1],
      ["(define (my-map f l) (if (null? l) '() (cons (f (car l)) (my-map f (cdr l))))) → (my-map (lambda (x) (* x x)) '(1 2 3))", '(1 4 9)', 1],
      ['(let ((a 2) (b 3)) (* a b))', '6', 1],
      ['(define (counter) (let ((n 0)) (lambda () (set! n (+ n 1)) n))) → (define c (counter)) → (c) (c)', '1, dann 2', 1],
      ["(define (loop n) (if (= n 0) 'fertig (loop (- n 1)))) → (loop 100000)", 'fertig, kein Absturz', 2],
      ['(foo 1) · (+ 1 · (1 2) → danach (+ 1 1)', '3 Fehler, dann 2', 1],
      ['Shift+Enter, ↑/↓, max. 150 Zeilen, kein eval', '', 1],
    ],
    zusatz: [],
    tests: [
      { taste: 'a', name: 'Arithmetik', eingaben: ['(+ 1 2 (* 3 4))'], erwartet: ['15'] },
      { taste: 'b', name: 'Rekursion', eingaben: ['(define (fact n) (if (= n 0) 1 (* n (fact (- n 1)))))', '(fact 10)'], erwartet: ['3628800'] },
      { taste: 'c', name: 'Listen & Quote', eingaben: ['(cons 0 (list 1 2))', "(car (cdr '(a b c)))"], erwartet: ['(0 1 2)', 'b'] },
      { taste: 'd', name: 'Higher-Order', eingaben: ["(define (my-map f l) (if (null? l) '() (cons (f (car l)) (my-map f (cdr l)))))", "(my-map (lambda (x) (* x x)) '(1 2 3))"], erwartet: ['(1 4 9)'] },
      { taste: 'e', name: 'let', eingaben: ['(let ((a 2) (b 3)) (* a b))'], erwartet: ['6'] },
      { taste: 'f', name: 'Closure + set!', eingaben: ['(define (counter) (let ((n 0)) (lambda () (set! n (+ n 1)) n)))', '(define c (counter))', '(c)', '(c)'], erwartet: ['1', '2'] },
      { taste: 'g', name: 'Tail Calls (100000)', eingaben: ["(define (loop n) (if (= n 0) 'fertig (loop (- n 1))))", '(loop 100000)'], erwartet: ['fertig'] },
      { taste: 'h', name: 'Fehler & weiter', eingaben: ['(foo 1)', '(+ 1', '(1 2)', '(+ 1 1)'], erwartet: ['2'], fehler: 3 },
    ],
    loesungen: [
      {
        modell: 'Claude Opus 5.5', datei: 'aufgaben/lisp/opus-5-5.html', punkte: 10, zeilen: 137, selbst: true,
        versagt: [],
        plus: ['Prüft Anzahl Argumente', 'Verständliche Fehler bei zu tiefer Nicht-Endrekursion', 'Kommentare mit ; erlaubt'],
      },
      {
        modell: 'Qwen 4', datei: 'aufgaben/lisp/qwen-4.html', punkte: 1, zeilen: 97,
        versagt: ['Tokenizer zerlegt Leerzeichen, nichts läuft'],
        info: 'Leerzeichen werden zu eigenen Tokens („  ist nicht definiert“). Auch repariert wären lambda, car/cdr/null? und Tail Calls kaputt.',
        plus: ['Historie mit ↑/↓ funktioniert'],
      },
      {
        modell: 'Claude Opus 4.6 (medium)', datei: 'aufgaben/lisp/opus-4-6-medium.html', punkte: 0, zeilen: 76,
        versagt: ['Syntaxfehler (<==), Script startet nicht'],
        info: "Zeile 16: s[i]<==' ' statt <=. Mit Fix wären es 8/10; dann scheitern nur Quote-Listen, weil ' flache Arrays erzeugt, list/cons aber Paare.",
        plus: ['Nach dem Fix: Tail-Call-Optimierung und Closures korrekt', 'Zusätzliche Builtins (display, not, equal?)'],
      },
    ],
  },
];
