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
    loesungen: [
      {
        modell: 'Unbekanntes Modell', datei: 'aufgaben/bohne/unbekannt.html', punkte: 9, zeilen: 133,
        versagt: ['Mobile: Bei geöffnetem Menü rutschen Dark-Mode-Button und Warenkorb unter die Nav-Links (Reihenfolge im HTML).'],
        plus: ['Theme wird gespeichert und folgt dem System', 'Menü schliesst nach Klick auf Link', '„✓ Hinzugefügt“-Feedback am Button', 'Eigener „Über uns“-Bereich'],
      },
      {
        modell: 'Claude Opus 5.5', datei: 'aufgaben/bohne/opus-5-5.html', punkte: 9, zeilen: 138, selbst: true,
        versagt: ['Weniger ausgearbeitet: „Über uns“ ist ein toter Link, Karten ohne Beschreibung, Theme wird nicht gespeichert.'],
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
    ],
    zusatz: [
      ['Diamant: D4 =B1*2, D5 =D4+B1', '261'],
      ['=1$+2', '#ERR'],
      ['=(1+2', '#ERR'],
      ['=AA1', '#REF'],
    ],
    loesungen: [
      {
        modell: 'Claude Opus 5.5', datei: 'aufgaben/tabelle/opus-5-5.html', punkte: 10, zeilen: 150, selbst: true,
        versagt: [],
        zusatz: [true, true, true, true],
        plus: ['Cache pro Berechnung, Fehler werden sauber weitergereicht', 'Enter springt eine Zelle nach unten, Esc verwirft'],
      },
      {
        modell: 'Qwen 4', datei: 'aufgaben/tabelle/qwen-4.html', punkte: 9, zeilen: 112,
        versagt: ['SUM(A1:A4) ergibt #ERR: Der Tokenizer kennt weder „SUM“ noch „:“ und verwirft beides stillschweigend.'],
        zusatz: [true, '3', true, '0'],
        plus: ['Live-Update schon beim Tippen'],
      },
      {
        modell: 'Claude Opus 4.6 (medium)', datei: 'aufgaben/tabelle/opus-4-6-medium.html', punkte: 9, zeilen: 73,
        versagt: ['=Z9 ergibt #ERR statt #REF.', 'Schwerer versteckter Bug: Erreicht man eine Zelle über zwei Wege, meldet die Tabelle fälschlich #CYCLE (visiting wird nie geleert).'],
        zusatz: ['#CYCLE', true, '3', '#ERR'],
        plus: ['Kürzeste Lösung', 'Ansprechendes dunkles Design'],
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
    loesungen: [
      {
        modell: 'Claude Opus 5.5', datei: 'aufgaben/lisp/opus-5-5.html', punkte: 10, zeilen: 137, selbst: true,
        versagt: [],
        plus: ['Prüft Anzahl Argumente', 'Verständliche Fehler bei zu tiefer Nicht-Endrekursion', 'Kommentare mit ; erlaubt'],
      },
    ],
  },
];
