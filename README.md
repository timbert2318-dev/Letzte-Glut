# Letzte Glut

Mini Game by TO

**Jetzt spielen:** https://timbert2318-dev.github.io/Letzte-Glut/ (am PC und am Handy, als App auf den Startbildschirm legbar)

Kleines Überlebens- und Aufbauspiel im ewigen Eis, angelehnt an das Genre von
Mobile-Spielen wie *Whiteout Survival*. Figuren, Grafik, Name und Ablauf sind eigene Entwürfe.

**Starten:** `index.html` im Browser öffnen (Doppelklick). Keine Installation, keine Internetverbindung,
alles steckt in einer einzigen Datei. Läuft am PC und am Handy.

**Als App aufs Handy:** Das Spiel ist eine installierbare Web-App mit eigenem Symbol (`icon-*.png`),
`manifest.webmanifest` und Offline-Speicher (`sw.js`). Dafür muss der Ordner öffentlich über https erreichbar
sein, z. B. per GitHub Pages. Seite dann am Handy öffnen und „Zum Home-Bildschirm“ wählen.

## Steuerung

| Gerät | Bewegen |
|---|---|
| PC | WASD oder Pfeiltasten · `P`/`Esc` = Pause · `G` Wache folgt/bewacht · `E` Ausrüstung · `Q` Schwert/Bogen · `K` Fertigkeiten · `T` Forschung · `M` Meilensteine · `I` Handbuch · Mausrad oder `+`/`−` = Zoom |
| Handy/Tablet | irgendwo auf den Bildschirm tippen und ziehen (virtueller Joystick) |
| Zu zweit am PC | Spieler 1 (rot) mit WASD, Spieler 2 (blau) mit den Pfeiltasten |
| Zu zweit am Handy/Tablet | linke Bildschirmhälfte steuert Rot, rechte Hälfte Blau (Zoom dann nur über ＋/−) |

Alles andere läuft automatisch, sobald man nah genug dran ist: Bäume fällen, Kohle schlagen,
Tiere bekämpfen, Erfrorene auftauen, Beute einsammeln. Gebaut und ausgebaut wird per Antippen
oder Klick auf das Gebäude (in der Nähe auch 🔨 oder Taste U): Das Fenster zeigt die Kosten, und erst wenn alles
da ist, wird mit „Ausbauen“ bezahlt. Über Bauplätze zu laufen kostet nichts.

## Spielprinzip

* **Der Ofen ist alles.** Er verbrennt automatisch Kohle aus dem Lager, und wenn sie knapp wird, auch Holz.
  Sein Wärmekreis schmilzt den Schnee weg. Außerhalb davon sinkt deine Körperwärme.
  Brennt er 45 Sekunden lang nicht, ist das Spiel verloren.
* **Tag und Nacht.** Nachts verbraucht der Ofen doppelt so viel und Wölfe greifen an.
  In Nacht 3 und 6 tobt ein Schneesturm (vierfacher Verbrauch, die Leute drängen sich ans Feuer).
  In Nacht 5 kommt ein Eisbär.
* **Überlebende retten.** Im Eis eingefrorene Menschen auftauen. Sie folgen dir ans Feuer,
  brauchen einen Schlafplatz im Zelt und arbeiten dann selbstständig als Holzfäller, Bergleute oder Jäger.
  Bei jedem Morgengrauen isst jede Person ein Fleisch. Fehlt es, arbeiten sie langsamer.
  Wer zu lange in der Kälte arbeitet, unterbricht die Arbeit und wärmt sich am Ofen auf.
* **Ausbauen.** Ofen (4 Stufen, jede vergrößert den Wärmekreis), Zelte, Holzfällerhütte, Kohlemine,
  Jagdhütte, Wachtürme (schießen auf Wölfe), Schmiede (stärkere Axt, mehr Tragplatz, wärmere Kleidung).
* **Futterstelle am Zaun (Norden).** Nach der ersten Nacht stürmen Hungrige an einen Zaun.
  Man angelt Fische an Eislöchern, zerlegt sie an der Schneidebank zu Portionen und füttert die Menge
  an der Ausgabe. Das bringt Münzen, und jeder 8. Gefütterte bleibt in der Siedlung. Wer zu lange wartet,
  wird wütend und drückt gegen den Zaun. Bricht er, plündert die Menge die Futterstelle.
* **Automatisierung in Stufen:** erst den Angler einstellen, dann den Koch (zerlegt), dann den Ausgeber
  (trägt und füttert). Danach wird skaliert: Jede Kraft bis Stufe 3, dazu der Zaun mit mehr Andrang
  und mehr Münzen pro Mahlzeit.
* **Fertigkeitenbaum** (Taste K): Erfahrung aus Sammeln, Angeln, Retten, Bauen, Füttern und Kämpfen bringt
  Heldenstufen und Punkte; jede Stufe braucht deutlich mehr Erfahrung als die vorige. Drei Äste (Kraft, Ausdauer,
  Geschick) mit je vier Rängen: Rang 2 braucht 2 Punkte im Ast und Heldenstufe 3, Rang 3 braucht 5 Punkte und
  Stufe 6, Rang 4 braucht 9 Punkte und Stufe 10 und kostet 2 Punkte je Stufe. Dazu kommen Voraussetzungen innerhalb
  des Astes (z. B. Magnet → Ofen-Magnet, Ruhige Hand → Adlerauge). Meisterschaften ab 22 Punkten oder Stufe 20.
* **Technologiebaum** (Taste T, ab Forschungszentrum): Siedlung, Fischerei und Verteidigung,
  bezahlt mit Münzen und Rohstoffen.
* **Meilensteine** (Taste M): dauerhafte Boni für den Durchgang, etwa ab 100 Gefütterten +15 % Münzen.
* **Erbe (Prestige):** Am Ende jedes Durchgangs gibt es Glutsplitter, gerechnet mit der Wurzel aus der Leistung
  (früher Tod etwa 7, Durchgang bis Nacht 14 etwa 24). Im Startmenü gibt es 12 Erbe-Boni mit kleinen Wirkungen
  und je Stufe stark steigenden Kosten.
* **Speichern und Pause:** Das Spiel speichert automatisch. Mit „Weiterspielen“ geht es genau dort weiter. Solange
  das Spiel geschlossen oder im Hintergrund ist, steht die Welt still (kein Offline-Ertrag), und es pausiert von selbst.
* **Lagerzaun:** Ein Ring um das ganze Lager mit vier Toren. Stufe 1 ist ein Holzzaun, Stufe 2 ein verstärkter
  Zaun, Stufe 3 eine Steinmauer. Wölfe und Bären müssen sich durchbeißen. Durchbrüche reparierst du mit Holz,
  ein roter Pfeil zeigt die nächste Lücke. Für dich und deine Leute öffnen sich die Tore immer, Siedler finden
  den Weg durchs nächste Tor selbst.
* **Kapitel 2 – aufeinander aufbauende Ketten:**

  | Grundstoff | Verarbeitung | Nächste Stufe |
  |---|---|---|
  | Holzfäller → Holz | Sägewerk: 2 Holz → 1 Brett | Bretter für Zelte St. 3, Ofen St. 5, Steinmauer, Bauhütte |
  | Jagdhütte → Fleisch | Räucherei: 2 Fleisch → 3 Vorräte | 1 Vorrat macht beim Frühstück 2 Leute satt |
  | Fischerei → Münzen | Handelsposten: kauft knappes Holz und Kohle, verkauft Überschuss | Münzen fließen zurück in den Ausbau |
  | Mine → Kohle | Kohlelore: +60 % Kohle | Ofen Stufe 5 mit größter Wärme |
  | Bretter + Lagerzaun | Bauhütte: Baumeister reparieren den Zaun automatisch | Stufe 2 flickt auch den Futterzaun |

* **Weitere Rohstoffe und Waren:**

  | Rohstoff (wer sammelt) | Verarbeitung | Ware und Nutzen |
  |---|---|---|
  | Stein (Steinbruch, Felder im Südwesten) | wird direkt verbaut | Steinmauer, Schmelzhütte, Ofenstufen ab 6 |
  | Eisenerz (Erzmine, weit im Osten) | Schmelzhütte: 2 Erz + 1 Kohle | Eisen für Türme, Werkzeug und Ofenstufen ab 7 |
  | Eisen + Bretter | Werkzeugmacher | Werkzeug: jedes Stück +1 % Arbeitstempo (bis 20 %) |
  | Felle (Wölfe, Bären, Hasen, Jäger) | Gerberei: 3 Felle | Pelzmantel: reicht es für alle, frieren Siedler halb so schnell |

  Seltene Waren stehen im aufklappbaren **Lager** in der Rohstoffleiste. Eine **Minikarte** zeigt Welt,
  Wärmekreis, Zaun, Vorkommen, Erfrorene, Gegner und das aktuelle Ziel.
* **Werkzeuge und Waffen** (Taste E, hergestellt in der Schmiede, jede Linie in vier Stufen von Stein bis Stahl):
  Axt (Fälltempo), Spitzhacke (Abbautempo, Erz erst ab der geschmiedeten Hacke), Angel (Angeltempo),
  Nahkampf (Kurzschwert, Langschwert und Stahlklinge, die beiden letzten treffen im Umkreis) und Fernkampf
  (Armbrust, Flinte, Repetiergewehr). Fernwaffen schießen selbstständig auf Wölfe und Bären, auch während
  du arbeitest. Gewehre brauchen Munition aus der Munitionswerkstatt (2 Kohle + 1 Eisen → 6 Patronen).
  Die Figur hält jeweils das passende Werkzeug, Farbe je Stufe.
* **Wohnraum und Holz:** Ab Ofen Stufe 3 bringt jede Ofenstufe zwei neue Zeltplätze (bis zu 19 Zelte), Zelte haben
  vier Stufen (2 bis 8 Betten). Eine zweite Holzfällerhütte lässt sich jederzeit an einem anderen Wald bauen, beide Hütten gehen bis Stufe 4
  (5 Arbeiter), Holzfäller liefern an ihrer Hütte ab. Die Kohlemine geht bis Stufe 3.
* **Lieferverträge am Handelsposten:** Steht der Held am Handelsposten, erscheint oben rechts der Knopf 📜 (oder
  Taste H). Dort schließt man Verträge ab: Händler liefern alle 30 Sekunden 5, 10 oder 20 Bretter, Holz oder Kohle
  (ab Handelsposten Stufe 2 auch Stein, Eisen, Erz, Fleisch, Werkzeug und Pelzmäntel, dazu Lieferungen von 50 Stück)
  und kassieren bei jeder Lieferung Münzen. Ab dem Dampfzeitalter gibt es Lieferungen von 100 und 250 Stück und
  einen zusätzlichen Vertrag (im Stromzeitalter noch einen). Größere Mengen sind günstiger, Stufe 2 senkt die Preise.
  Stufe 1 erlaubt 2 Verträge gleichzeitig, Stufe 2 drei. Reichen die Münzen nicht, fällt die Lieferung aus. Das
  Fenster zeigt Kosten und Münzeinnahmen pro Minute. So wird der Münzvorrat im späten Spiel zum Rohstoffnachschub.
* **Engpass-Hinweis:** Fehlt einem angefangenen Bau (zum Beispiel dem Weltwunder) ein Rohstoff, der im Lager leer ist
  und nicht schnell genug nachkommt, meldet das Spiel alle 1,5 Minuten den Engpass mit Tipps: Verbraucher im Lager
  anhalten (etwa Sägewerke, die alles Holz fressen), mehr Erzeuger bauen oder einen Liefervertrag abschließen.
* **Handbuch (📖, Taste I):** Unten rechts oder im Pausenmenü. Es hat mehrere Abschnitte:
  * „Jetzt wichtig“ ist eine Live-Diagnose deines Spielstands: Engpässe mit Verbrauch pro Minute, wartende
    Betriebe, fehlende Zelte oder Leute, freie Bauplätze, Ofen am Zeitalter-Limit, freie Fertigkeitspunkte,
    ungenutzte Münzen.
  * „Rohstoffe“ zeigt für jeden Rohstoff Lager, Bilanz pro Minute, Herkunft, Verwendung und Reservierungen.
  * Dazu kommen Produktionsketten, häufige Fragen, alle Tipps zum Nachlesen und die Steuerung.
* **Hinweisfenster:** Beim ersten passenden Anlass erscheint einmal eine Tippkarte, die das Spiel nicht anhält.
  Anlässe sind etwa: freie Bauplätze, die erste Nacht, der erste Betrieb, reserviertes Material, ein Engpass,
  Fertigkeitspunkte, Arbeiter ohne Zelt, die Schmiede, die Forsthütte, Lieferverträge, der Bogen, ein neues Zeitalter
  und viele Münzen. Zwischen zwei Karten liegen mindestens 45 Sekunden. Gesehene Tipps merkt sich das Spiel über alle
  Durchgänge. „Tipps aus“ schaltet die Karten ab, im Handbuch lassen sie sich wieder einschalten oder neu zeigen.
  Engpass-Hinweise gibt es erst ab Ofen Stufe 3, davor führen die Aufgaben.
* **Vorrang in der Produktionskette:** Braucht ein angefangener Bau (Ofen, Weltwunder …) ein Zwischenprodukt,
  dürfen die Betriebe dafür auch reserviertes Material verarbeiten und arbeiten über ihr Lagerziel hinaus. Beispiel:
  Der Ofen braucht Maschinenteile, also bekommen Stahlwerk und Maschinenfabrik Eisen, Stahl und Werkzeug, auch wenn das
  Weltwunder ebenfalls Eisen reserviert hat. Betriebe auf „ohne Grenze“, deren Ware schon doppelt über dem Lagerziel
  liegt (etwa Munition), lassen hungernden Betrieben den Vortritt. Ab dem Dampfzeitalter gibt es Stahl, ab dem
  Stromzeitalter Maschinenteile auch als Liefervertrag.
* **Weitere Bauplätze:** Vor dem Lagerzaun kommen ab Ofen Stufe 10 bis 13 zwölf zusätzliche Bauplätze dazu
  (insgesamt 46).
* **Zelt-Warnung und Herkunft neuer Bewohner:** Haben mindestens 2 Bewohner kein Zelt, während mindestens
  2 Arbeitsplätze leer bleiben, kommt alle gut 1 Minute eine Warnung, und die Bewohner-Anzeige oben zeigt „⛺!“.
  In der Bewohner-Übersicht (Personen-Knopf oben) wählt man, woher neue Leute kommen: **Beides**, **Nur vom Zaun**
  (Erfrorene bleiben im Eis, außer eine Aufgabe verlangt die Rettung) oder **Nur Gerettete** (Gefütterte ziehen
  weiter und bringen nur Münzen).
* **Größere Angriffswellen:** Ab Nacht 8 kommen mehr Wölfe, und zwar in Rudeln von 3 aus einer Richtung. Alle drei
  Nächte (Nacht 8, 11, 14, …) gibt es einen **Großangriff** mit 30 % mehr Wölfen in Rudeln von 5. Im Endlosspiel
  kommen in jeder zweiten Nacht Bären. Die Plünderzüge der Frostklingen wachsen mit den Nächten und der Zahl
  bisheriger Überfälle (bis zu 28 Krieger).
* **Namensschilder und Produktion:** Unter jedem gebauten Gebäude steht ein Schild mit Name und Stufe (★ = voll
  ausgebaut), dazu die aktuelle Produktion pro Minute (gleitend über die letzte Minute), z. B. „+120 Holz/min“,
  „+24 Portionen/min“ oder „+3 Setzlinge/min“. Steht der Held am Ausbauplatz, zeigt das Ausbau-Schild die Produktion.
* **Bogen als Alternative zum Schwert:** In der Schmiede gibt es Jagdbogen, Langbogen und Kompositbogen. Im
  Ausrüstungs-Menü (oder mit Taste Q) wählt man die Hauptwaffe: Das Schwert ist stark aus der Nähe, der Bogen schießt
  schwächer, aber auf Abstand (Beutetiere nur aus der Nähe). Passende Fertigkeiten: Ruhige Hand (Bogenschaden) und
  Adlerauge (Reichweite, Pfeile durchbohren weitere Ziele).
* **Münzen:** Eine Mahlzeit bringt 1 Münze, je Zaunstufe und je Stufe „Gewürze“ +0,6. Voll beladene LKW zahlen das
  1,4-fache, halb leere das 0,7-fache.
* **Sagenhafte Schätze:** In drei Ruinen draußen im Eis liegen einzigartige Stücke: die Axt „Frostbiss“ (fällt Bäume
  3,2× so schnell, Schaden 30), die Spitzhacke „Glutherz“ (baut 3,2× so schnell ab, auch Erz) und das Schwert
  „Nordlicht“ (Schaden 80, trifft im Umkreis und stößt Gegner zurück). Je wertvoller der Schatz, desto weiter draußen
  liegt die Ruine. Schatzruinen senden einen goldenen Lichtstrahl aus und sind auf der Minikarte als Stern markiert,
  im Ausrüstungs-Menü (Taste E) stehen Hinweise zu Richtung und Entfernung. Funde werden gespeichert.
* **Forsthütte und Aufforsten:** Gefällte Bäume wachsen nicht von selbst nach, es bleiben Stümpfe. Holzfäller
  suchen dann immer weiter entfernte Bäume. Die Forsthütte (ab Holzfällerhütte Stufe 2 oder Nacht 2, 3 Stufen, 1 bis 3 Förster) setzt
  auf Stümpfe und freie Flächen in ihrer Nähe neue Setzlinge, die nach etwa einer Minute (mit höherer Stufe schneller)
  zu fällbaren Bäumen heranwachsen. Setzlinge und gepflanzte Bäume bleiben im Spielstand erhalten. Die Hütte kann
  auch auf einem freien Bauplatz errichtet werden.
* **Weltwunder „Die Ewige Glut“:** Ab Ofen Stufe 6 im zweiten Kapitel entsteht vor dem Osttor ein monumentaler
  Turm in 10 Abschnitten, die große Mengen aller Materialien verschlingen. Jeder Abschnitt gibt +4 % Arbeitstempo,
  +5 % Münzen und +3 % Wärmekreis; die Vollendung bringt 60 Glutsplitter.
* **Endlose Meilensteine:** sieben Kategorien mit Stufen ohne Ende (z. B. 1.000, 2.000, 4.000 Gefütterte),
  jede Stufe bringt einen Fertigkeitspunkt und einen kleinen Bonus.
* **Rohstoffe in Gruppen:** Bäume stehen in Wäldchen, Kohle, Stein und Erz in eigenen Feldern. Zwischen
  den Gruppen bleiben mindestens 120 Einheiten freie Wege, damit man durch die Welt laufen kann, ohne
  im Vorbeigehen ungewollt Holz oder Kohle einzusammeln. Auch neue Weltringe werden so angelegt.
* **Rotwild:** Auf Lichtungen außerhalb des Lagers grasen Herden mit 4 bis 6 Hirschen (braune Punkte
  auf der Minikarte, mit jeder Ofenstufe kommen in den neuen Gebieten weitere dazu). Sie fliehen, wenn
  man näher als etwa 150 kommt, sind aber etwas langsamer als die Spielfigur. Ein Hirsch bringt 4 Fleisch
  und 1 Fell. Herden wachsen langsam nach, solange niemand in der Nähe ist.
* **Zweite Jagdhütte (Rotwild):** Ab Ofenstufe 3, sobald die erste Jagdhütte steht, östlich des Lagers.
  Beide Jagdhütten schicken ihre Jäger zur nächsten Herde (4 + 2 × Stufe Fleisch und 2 Felle pro Gang).
  Ist keine Herde in Reichweite, jagen sie wie bisher Kleinwild. Mit beiden Hütten auf Stufe 2 kommen
  rund 60 Fleisch pro Minute zusammen, mit einer etwa 30.
* **Mehrere Ausgabestellen am Zaun:** Mit „Ausgabestellen“ (ab Zaun Stufe 2, Ausgeber nötig) kommen eine
  zweite und dritte Ausgabe dazu. Jede Ausgabe hat ihre eigene Warteschlange und zieht eigene Kundschaft an;
  jede neue Stelle bringt einen weiteren Angler und Koch mit (zwei zusätzliche Eislöcher). Gemessen:
  1 Ausgabe 76, 2 Ausgaben 116, 3 Ausgaben 158 Gefütterte pro Minute.
* **Versorgungs-LKWs:** Die Verladestation östlich der Futterstelle (ab Nacht 6, nach der zweiten Ausgabe)
  lockt tagsüber LKWs an, die große Ladungen Essen kaufen (25 bis 160, wächst mit jeder Lieferung). Verlader
  bringen Portionen vom Schneidetisch zur Station, Vorräte (zählen doppelt) kommen automatisch aus dem
  Lager, wobei das Frühstück für alle zurückbleibt. Der Held kann Portionen auch direkt am LKW abladen.
  Voll beladen zahlt der LKW 1,6 × den Münzwert, fährt er nach Ablauf der Zeit halb leer ab, nur 0,8 ×.
* **Anzeige Bewohner und Arbeitsplätze:** Ein Tipp auf die Personen-Anzeige oben zeigt Bewohner, Betten,
  Arbeitsplätze (besetzt/frei), Helfer und Leute ohne Zelt, dazu jede Werkstatt mit Belegung und einen
  Hinweis, was als Nächstes fehlt. Das kleine Abzeichen ⚒ besetzt/gesamt wird rot, wenn es weniger
  Arbeitsplätze als Leute mit Zelt gibt.
* **Größere Welt mit Ruinen:** Die Welt ist von Anfang an deutlich größer (Radius 299 m statt 221 m, jede
  Ofenstufe +68 m). Draußen stehen Ruinen (orange Quadrate auf der Minikarte). Kurz davor stehen bleiben
  durchsucht sie: drei zufällige Funde (Holz, Kohle, Fleisch, Stein, Felle, Münzen, Bretter, Vorräte, später
  Eisen, Erz, Werkzeug, Munition), je weiter draußen, desto mehr, manchmal ein altes Tagebuch mit
  +1 Fertigkeitspunkt. Jede Ruine einmal; mit jedem neuen Weltring kommen neue dazu.
* **Ofen-Magnet (Fertigkeit, Rang 4, 3 Stufen, je 2 Punkte, braucht Magnet):** wirkt nur auf den Helden.
  St. 1 Tierbeute fliegt ins Lager · St. 2 ein voller Rucksack leert sich von selbst · St. 3 der Rucksack leert
  sich laufend, Fische fliegen zur Schneidebank, Portionen zur Ausgabe. Bewohner tragen ihre Ladung immer selbst
  zurück.
* **Helfer statt Herumstehen:** Wer keinen freien Platz in einem Betrieb findet, wird automatisch Helfer
  und sammelt den gerade knappsten Rohstoff (Holz, Kohle, später Stein und Erz) und bringt ihn zum Lager
  am Ofen. Wird ein Platz frei oder ein Betrieb ausgebaut, wechseln Helfer dorthin. Arbeiten (auch als
  Helfer) darf nur, wer einen Schlafplatz im Zelt hat.
* **Material für Bauten zurücklegen:** Sobald ein Bau angezahlt ist (alte Spielstände) oder man an seinem Bauplatz steht,
  verarbeiten Betriebe die noch fehlenden Rohstoffe nicht mehr weiter. Der Werkzeugmacher frisst also
  kein Eisen mehr weg, auf das ein Bau wartet. Das Lagerfenster zeigt, was zurückgelegt ist.
* **Betriebe anhalten:** Im Lagerfenster lässt sich jeder Betrieb (Sägewerk, Räucherei, Schmelzhütte,
  Werkzeugmacher, Gerberei, Munitionswerkstatt) per Antippen anhalten und wieder starten. Die Einstellung
  wird mitgespeichert.
* **Erz-Gleichgewicht:** Eine Erzader trägt 8 Erz und wächst nach 50 s nach, Bergleute der Erzmine
  bringen 4 Erz pro Gang, nördlich der Erzmine liegt eine zweite Ader, und die Erzmine hat eine dritte
  Stufe mit 5 Bergleuten. Rund 32 Erz pro Minute auf Stufe 2 und 51 auf Stufe 3 (vorher 12).
* **Holz-Gleichgewicht:** Holz wird weit mehr gebraucht als Kohle (fast jedes Gebäude, Bretter, Ofen,
  Zaunreparatur). Deshalb trägt ein Baum 8 Holz, Holzfäller bringen 6 Holz pro Gang, und beide
  Holzfällerhütten haben ein eigenes Wäldchen direkt nebenan. Ein Holzfäller schafft so rund 26 Holz pro
  Minute, ein Bergmann 12 Kohle. Der Rucksack fasst von Anfang an 12 statt 10 Teile.
* **Endlos skalieren:** Der Ofen hat keine Höchststufe. Ab Stufe 5 bringt jede weitere Stufe mehr Wärme,
  einen neuen Ring Welt (Radius +42 m, mit Bäumen, Kohle, Stein, Erz und neuen Erfrorenen), +2 Betten und
  +3 % Arbeitstempo. Die Kosten steigen mit jeder Stufe und verlangen nach und nach Stein, Eisen, Werkzeug
  und Pelzmäntel. Die Rudel wachsen mit.
* **Ziel:** Kapitel 1 endet nach sieben Nächten, Kapitel 2 nach vierzehn Nächten mit dem Eisbärenkönig.
  Danach geht es endlos weiter: Die letzte Aufgabe ist immer die nächste Ofenstufe.

## Gemeinsame Bestenliste

Am Spielende (oder im Pausenmenü als Zwischenstand) trägt man sich mit einem Spitznamen ein; im
Startmenü zeigt „🏆 Bestenliste“ die besten 25 Siedlungen (je Spiel der beste Eintrag, Filter Geschichte/frei).
Punkte: Nächte × 100, Ofenstufe × 60, Gefütterte, Gerettete × 15, Weltwunder × 250, zerstörte Lager × 150,
Häuptling 600, Sieg 1000, Epoche × 500, mal Schwierigkeitsfaktor. Gespeichert wird nur Spitzname, Punkte
und Spielwerte, keine Geräte- oder Personendaten.

Einrichtung (einmalig, kostenlos): Projekt bei supabase.com anlegen, im SQL Editor `bestenliste.sql`
ausführen, dann Project URL und den öffentlichen Schlüssel (anon/publishable key) oben im Spiel bei
`const LB = { url: '', key: '' }` eintragen. Der Schlüssel ist für die Veröffentlichung gedacht; die
Tabellenregeln erlauben nur Lesen und neue Einträge. Ohne Eintrag bleibt die Bestenliste ausgeblendet.
Hinweis: Da das Spiel im Browser läuft, lassen sich Punkte grundsätzlich fälschen; die Liste ist für
den Spaß unter Bekannten gedacht.

## Grafik: Kenney-Paket

Standard ist die gezeichnete Grafik. Gebäude und Natur können wahlweise das *RTS Pack: Medieval* von Kenney (CC0, kenney.nl), nutzen, abgelegt in
`assets/kenney/` (mit Lizenzdatei). Dächer, Bäume und Felsen bekommen beim Laden automatisch eine
Schneekappe, Kohlefelsen werden dunkel eingefärbt. Ofen, Zäune, Futterstelle, Weltwunder und Figuren bleiben
gezeichnet. Im Pausenmenü schaltet „Grafik: Kenney / Gezeichnet“ um; fehlen die Bilddateien, nutzt das
Spiel automatisch die gezeichnete Grafik.

## Zufällige Karten und aufgeräumtes Lager

* **Zufällige Karte:** Jedes neue Spiel erzeugt eine eigene Welt (Wälder, Kohle-, Stein- und Erzfelder,
  Rotwild, Ruinen, Lager der Frostklingen, Erfrorene). Das Lager in der Mitte bleibt gleich. Bei
  „Neues Spiel“ lässt sich auch die klassische Karte wählen; die Kartennummer steht im Pausenmenü und
  wird mit dem Spielstand gespeichert.
* **Standort selbst wählen:** Bei einer Zufallskarte zeigt das Spiel vor dem Start die ganze Welt
  (Wald, Kohle, Stein, Erz, Rotwild, Ruinen, Erfrorene, Lager der Frostklingen). Man tippt an, wo die Siedlung
  stehen soll (innerhalb des gestrichelten Kreises), und sieht dazu, was im Umkreis liegt und wie weit das
  nächste Lager der Frostklingen entfernt ist. Danach wird die Welt so verschoben, dass dieser Ort die Mitte ist;
  das Startpaket am Lager (Start-Wäldchen, Kohle an der Mine, Stein- und Erzfeld, erste Erfrorene) kommt immer
  mit, neu ins Bild gerückte Gegenden werden aufgefüllt, und es gibt immer drei Lager der Frostklingen samt
  Häuptling. Der Standort wird mit dem Spielstand gespeichert.
* **Mehr Platz:** Das Lager ist rund 15 % größer (Maßstab `LS` 1,5 statt 1,3), Bauplätze haben mindestens
  177 Einheiten Abstand zueinander. Held und Bewohner laufen etwas schneller, damit die Wege nicht bremsen.
* **Weniger Unruhe:** Beschriftungen und Kosten von Bauplätzen erscheinen nur in der Nähe, beim
  Wegweiser-Ziel und beim Aufgabenziel; entfernte Bauplätze sind nur dezent markiert. Im Lager liegen
  keine Steine, Büsche oder Ruinenreste mehr herum.

## Bauen: freie Bauplätze, Baumenü, Epochen

* **Freie Bauplätze:** Jede Ofenstufe schaltet Bauplätze frei (16 im Lager ab Stufe 2, weitere 18 vor dem
  Zaun ab Stufe 5, je zwei pro Stufe). Stellt man sich auf einen freien Platz, wählt man, was entsteht:
  Zelt, Holzfällerhütte, Kohlemine, Jagdhütte, Steinbruch, Erzmine, Sägewerk, Räucherei, Schmelzhütte,
  Werkzeugmacher, Gerberei, Munitionswerkstatt, Wachturm, ab dem Dampfzeitalter Stahlwerk, ab dem
  Zeitalter des Stroms Maschinenfabrik. So balanciert man die Ketten selbst.
* **Abreißen und Umbauen:** Gebäude antippen, dann „Umbauen / Abreißen“. Abreißen gibt die Hälfte
  der Baukosten zurück (bereits Angezahltes ganz), direktes Umbauen geht im selben Fenster.
* **Baumenü (Taste B, Reiter „Bauen“):** alle Gebäude nach Ketten gruppiert mit Stufe, Aufgabe, nächsten
  Kosten oder Voraussetzung; 📍 zeigt mit einem blauen Pfeil den Weg zum Bauplatz.
* **Lagerziele:** Betriebe arbeiten nur, bis ihr Lagerziel erreicht ist (Werkzeug 40, Munition 250 mit
  Schusswaffe sonst 40, Pelzmäntel = Bewohner + 10, Vorräte = 40 + 2 je Bewohner + LKW-Ladung, Bretter
  400, Eisen 600, Stahl 400, Maschinenteile 200). Im Lagerfenster schaltet ein Tipp je Betrieb um:
  bis Lagerziel → ohne Grenze → angehalten.
* **Bilanz:** Das Lagerfenster zeigt für jeden Rohstoff, was in der letzten Minute hinein- und hinausging.
* **Abgestimmte Ketten (gemessen):** Werkzeugmacher und Munitionswerkstatt arbeiten langsamer
  (vorher 50 Werkzeug bzw. 300 Patronen pro Minute auf Kosten von Eisen und Kohle); der Steinbruch bringt
  5 statt 3 Stein pro Gang.
* **Epochen (Reiter „Epochen“), wie in *Anno*:**
  * *Grenze je Zeitalter:* Im Zeitalter der Glut wächst der Ofen nur bis Stufe 6, im Dampfzeitalter bis Stufe 9,
    erst im Zeitalter des Stroms ohne Grenze. Ist die Grenze erreicht, verschwindet der Ofen-Ausbauplatz; an seiner
    Stelle steht ein violettes Schild „Aufstieg: …“. Eine Szene erklärt, dass jetzt der Aufstieg der nächste Schritt
    ist, und wer sich auf das Schild stellt, landet direkt im Reiter Epochen.
  * *Dampfzeitalter* (Ofen 6, 15 Bewohner, 60 Eisen hergestellt, Wachhaus oder 2 Türme; 250 Bretter,
    200 Stein, 100 Eisen, 20 Werkzeug, 1500 Münzen): Backstein, Blechdächer, Schornsteine, Dampfkessel am
    Ofen; Stahlwerk; jedes Wohn-, Produktions- und Verteidigungsgebäude +1 Stufe (mehr Arbeitsplätze,
    schneller); +10 % Arbeit, +8 % Wärme; ab Ofen 7 kostet der Ofen auch Stahl.
  * *Zeitalter des Stroms* (Ofen 9, 28 Bewohner, 100 Stahl, 3 Gebäude auf Dampf-Stufe; 400 Bretter,
    150 Stahl, 60 Werkzeug, 5000 Münzen): Beton, Flachdächer mit Solarfeld, Straßenlaternen, Generatorspulen;
    Maschinenfabrik; nochmals +1 Stufe; +25 % Arbeit, +16 % Wärme; ab Ofen 10 auch Maschinenteile.

## Friedliche Kindervariante

Unter **NEUES SPIEL** wählt man oben zwischen **🧒 Friedlich – für Kinder** und **⚔ Abenteuer – für Erwachsene**.

In der Kindervariante gilt:

- **Keine Gegner:** keine Frostklingen, keine Wölfe, keine Eisbären und keine Angriffe in der Nacht. Waffen, Wachtürme, Kaserne und Waffenkammer gibt es nicht.
- **Kein Fleisch:** Nahrung sind Früchte, also Beeren von Büschen, Äpfel und Fische.
  - Die **Sammlerhütte** schickt Sammler zu den Beerenbüschen. Ab und zu bringen sie dabei Wolle mit.
  - Im **Obstgarten** pflanzen Arbeiter Apfelbäume, die nachwachsen.
  - Die **Marmeladenküche** macht aus Früchten Vorrat.
  - Die **Nähstube** näht aus Wolle warme Wolljacken.
- **Retten steht im Mittelpunkt:**
  - Im Schnee warten viele eingefrorene Menschen, und nachts kommen mehr dazu.
  - Man taut sie auf und bringt sie entweder ins Lager oder zum **Flugplatz**. Er wird freigeschaltet, sobald 3 Menschen gerettet sind oder der Ofen Stufe 3 erreicht hat. Sein Platz ist südwestlich des Lagers.
  - **Rettungsflugzeuge** landen dort regelmäßig und fliegen die Wartenden in Sicherheit. Für jeden Ausgeflogenen gibt es Münzen und Erfahrung.
  - Je höher die Stufe des Flugplatzes, desto öfter kommen Flugzeuge und desto mehr Plätze haben sie.
- **Abzeichen:** Es gibt eigene Abzeichen für den ersten Rettungsflug, für 10, 25, 50 und 100 Ausgeflogene, für gerettete Menschen, gesammelte Früchte und gepflanzte Apfelbäume.
- **Gewonnen:** Sobald 50 Menschen ausgeflogen sind, erscheint „ALLE IN SICHERHEIT!“. Danach kann man weiterspielen.
- **Wenn der Ofen ausgeht:** Bleibt er zu lange aus, kommt ein Rettungsteam und zündet ihn wieder an. Das Spiel endet dadurch nicht.
- **Eigene Aufgabenreihe:** Die Aufgaben sind an Sammeln, Bauen und Retten angepasst.

## Flugplatz, Beeren und Obstgarten (beide Varianten)

- **Flugplatz:** Er liegt jetzt weit draußen im Südwesten, ein ordentlicher Fußweg vom Lager entfernt.
  - **Erwachsene:** freigeschaltet ab Ofen Stufe 5 und 8 Geretteten. Es gibt 5 Stufen: Stufe 4 ab dem Zeitalter des Stroms, Stufe 5 ab dem Zeitalter der Luftfahrt.
  - **Kinder:** 3 Stufen.
- **Reiter „✈ Flugplatz“:** Dort stellst du mit −5/−1/+1/+5 ein, wie viele Bewohner aus dem Lager zum Flugplatz gehen.
  - Wer keine Arbeit hat, geht zuerst, und mindestens eine Person bleibt im Lager.
  - „Alle zurückholen“ schickt die Wartenden wieder heim.
- **Rettungsflüge für Erwachsene:**
  - Jeder Ausgeflogene bringt Münzen und Erfahrung, fehlt danach aber als Arbeitskraft.
  - Jede Landung bringt **Hilfsgüter** mit: Bretter und Kohle, ab Stufe 2 Stein, ab Stufe 3 Eisen und Werkzeug, ab Stufe 4 Stahl, ab Stufe 5 Maschinenteile.
  - Draußen tauchen dann immer wieder neue Eingefrorene auf.
- **Beerenbüsche** gibt es auch bei den Erwachsenen, etwa halb so viele wie bei den Kindern. Beeren zählen als Nahrung.
- **Obstgarten:** für Erwachsene ab Ofen Stufe 4, mit teureren Stufen als bei den Kindern.
- **Vierte Epoche „Zeitalter der Luftfahrt“:**
  - Voraussetzungen: Ofen Stufe 13, 40 Bewohner, 80 Maschinenteile, Flugplatz voll ausgebaut, 30 Ausgeflogene.
  - Sie bringt noch eine Stufe für jedes Gebäude, +40 % Arbeitstempo und +24 % Wärme.
  - Der Ofen wächst im Zeitalter des Stroms bis Stufe 13 und danach ohne Grenze.
- **Kapitel 4:** zehn neue Aufgaben rund um Flugplatz, Obstgarten und Rettungsflüge.
- **Rettungs-Meilensteine** gelten jetzt in beiden Varianten.
- **Eissee:** Er wird jetzt mit der Karte mitskaliert, deshalb liegen alle Eislöcher im Eis. Am Ufer gibt es Schilf und Schneewehen.

## Freies Bauen mit Raster

In neuen Spielen gibt es keine festen Bauplätze mehr.

- **🏗 (Taste F)** öffnet das Baumenü: Zelt, Werkstätten, Türme, Obstgarten …
- **Platz wählen:** Nach der Wahl folgt ein Rahmen auf einem Raster dem Helden. Antippen des Bodens setzt den Rahmen direkt dorthin.
  - **Grün:** Der Platz passt.
  - **Rot:** Der Platz passt nicht, und der Grund steht dabei: zu nah am Ofen oder an einem anderen Gebäude, auf dem Weg zum Tor, auf dem Lagerzaun, in der Futterstelle oder am Flugplatz, Bäume oder Felsen im Weg, zu weit draußen.
- **„✔ Hier bauen“ (Enter)** steckt den Bauplatz ab (Pflöcke und Schnur). Danach tippst du ihn an und drückst „Bauen“, sobald das Material da ist. „✖ Abbrechen“ (Esc) bricht ab.
- **Wie viele Gebäude du setzen darfst,** bestimmt weiterhin die Ofenstufe, wie früher die Zahl der Bauplätze. Insgesamt sind es 46. Der Bauen-Tab zeigt, wie viele noch frei sind.
- **Abreißen und Umbauen:** Gebäude antippen, dann „Umbauen / Abreißen“. Noch nicht gebaute Gebäude lassen sich dort auch versetzen. Ein abgerissenes Gebäude gibt seinen Platz im Kontingent frei.
- **Auch die festen Gebäude** setzt du über das Baumenü, schon das erste Zelt und die Holzfällerhütte, dazu Mine, Jagdhütte, Schmiede, Forschungszentrum, Handelsposten, Sägewerk, Türme und alle Werkstätten.
  - Fest bleiben nur Ofen, Futterstelle mit Personal, Verladestation, Lagerzaun, Flugplatz und Weltwunder.
  - Die Kohlelore fährt automatisch von deiner Mine zum Ofen.
- **📌 Aufgabe:** Was die aktuelle Aufgabe verlangt, steht im Baumenü ganz oben, gelb umrandet und mit dem Etikett „Aufgabe“.
  - Die Aufgabe zeigt dazu „erst im 🏗 Baumenü setzen“, und der 🏗-Knopf pulsiert.
  - Beim ersten Mal erklärt ein Hinweisfenster den Ablauf.
- **Ein Baumenü für alles:** Je Gebäudeart gibt es einen Eintrag, entweder das feste Gebäude oder ein zusätzliches aus dem Kontingent. Gesperrtes steht mit Grund darunter.
- **„🔎 Platz suchen“** springt zum nächsten passenden Rasterplatz.
- **Raster:** Jedes Gebäude belegt ein Quadrat aus ganzen Rasterfeldern (Zelt, Hütten: 2 × 2), dessen Kanten genau auf den Linien des festen Weltrasters liegen. Gleich große Gebäude lassen sich so Kante an Kante setzen, zum Beispiel Zelt neben Zelt. Beim Setzen zeigen gestrichelte Quadrate, welche Felder die Nachbarn belegen.
- **Reichweite:** Bei Sammelbetrieben zeigt der Rahmen, was in Reichweite liegt, zum Beispiel „18 Kohlefelsen in Reichweite“.
- **Ältere Spielstände** behalten ihre festen Bauplätze. Das freie Bauen gibt es nur in neuen Spielen.

## Start: Gestrandet, Rucksack und Werkbank

- **Prolog:** Ein kleines Flugzeug stürzt ab (Kindervariante: Notlandung). Das Wrack landet mitten im Lager. Antippen oder eine Taste überspringt die Szene.
- **Ofen aus dem Wrack:** Wrack antippen → „Ofen aus dem Wrack bauen“ (5 Holz). Aus Rumpf, Tragflächen, Propeller und Leitwerk entsteht der Ofen; alle weiteren Stufen behalten diesen Look.
- **Ohne Werkzeug:** Mit bloßen Händen fällt und hackt der Held sehr langsam (35 %). Im Nahkampf kämpft er mit den Fäusten.
- **🎒 Rucksack** (Knopf oben, Taste E): Handwerk und Ausrüstung.
  - Von Hand, nur aus dem, was der Held trägt: Steinaxt (2 Holz, 2 Stein) und Steinhacke (2 Holz, 3 Stein). Die 4 Holzlatten aus dem Wrack reichen fürs Holz; Feldsteine liegen nahe am Absturzort. Material für noch offene Handrezepte wird am Lager nicht abgeladen.
  - An der Werkbank, aus dem Dorfvorrat: Holzangel (8 Holz) und alle weiteren Rezepte, ebenso Reparaturen. Geschmiedetes braucht zusätzlich die Schmiede.
- **Werkbank:** ein echtes Gebäude, das man früh mit 🏗 setzt (8 Holz). Ohne Werkbank kein weiteres Herstellen und kein Reparieren.
- **Herstellen an der Werkbank:** Werkbank-Rezepte (Holzangel, alle weiteren Werkzeuge und Waffen) und Reparaturen gehen nur, wenn man an der Werkbank oder der Schmiede steht. Antippen der Werkbank öffnet direkt den Rucksack mit allen Rezepten; weiter weg sind sie mit „📍 nur an der Werkbank“ gesperrt. Steinaxt und Steinhacke gehen überall von Hand.
- **Erste Aufgaben:** Steinaxt herstellen → Steinhacke herstellen → Werkbank bauen → danach die gewohnte Aufgabenliste (Holz, Ofen aus dem Wrack, Rettung …).
- Spielstände ohne Prolog behalten ihre Grundwerkzeuge.

## Bauen per Antippen, Minen am Rohstoff, Transport

- **Gebäude antippen oder anklicken** (in der Nähe auch 🔨 oder Taste U) öffnet ein Fenster:
  - Name und Stufe, Produktion pro Minute.
  - Was die nächste Stufe kostet, Zeile für Zeile mit ✔/✖ und „hast / brauchst“. Gezählt werden das Lager und was du trägst.
  - Der Knopf **„Bauen“ / „Ausbauen auf Stufe n“** ist erst aktiv, wenn alles da ist. Ein Druck, und es wird gebaut.
  - Bei Bauplätzen zusätzlich „Umbauen / Abreißen“, bei noch nicht gebauten Gebäuden „Versetzen“.
- **Keine Kostenschilder mehr in der Welt:** Was ein Bau kostet, zeigt nur das Fenster beim Antippen. Ein **grüner Pfeil** über einem Gebäude heißt: Der Ausbau ist bezahlbar. Unfertige Gebäude zeigen Pflöcke, Schnur und ein 🔨-Schild.
- **Minen nur am Rohstoff:** Kohlemine, Erzmine und Steinbruch brauchen mindestens 3 passende Felsen in der Nähe.
  - „🔎 Platz suchen“ springt zum nächsten passenden Feld, auch wenn es weit weg liegt.
  - Minen dürfen als **Außenposten** weit vor dem Baugebiet stehen. Dort brennt eine Feuerstelle, an der sich die Arbeiter wärmen.
- **Transport:**
  - Ware von Außenposten wartet dort (16 + 8 je Stufe), bis jemand sie abholt. Der Held kann sie selbst mitnehmen.
  - **Fuhrhof** (2 bis 4 Fuhrleute): Fuhrleute fahren mit Schlitten zur Stelle mit der meisten Ware und bringen 8 + 4 je Stufe pro Fahrt ins Dorf.
  - **Lagerhaus:** Sammelstelle nahe den Minen (60 je Stufe, darf auch weit draußen stehen). Außenposten in der Nähe lagern dort, damit sie nicht stillstehen.
  - Die Kohlemine mit Grubenbahn braucht keine Fuhrleute.
- **Aufgeräumte Anzeige (Standard):**
  - Erkennungszeichen: Neben jedem Betrieb liegt, was er herstellt – Holzstapel mit Baumstumpf und Axt an der Holzfällerhütte, Kohle-, Stein- oder Erzhaufen an den Minen, Bretter am Sägewerk, Fleisch und Fell an der Jagdhütte, Eisenbarren an der Schmelzhütte, Kisten am Lagerhaus, ein Schlitten am Fuhrhof usw. Zelte und Türme erkennt man an ihrer Form. Die Symbole (⛺ 🪓 ⛏️ …) stehen weiter im Baumenü und im Gebäudefenster.
  - Nur ein grüner Pfeil, am nächsten bezahlbaren Gebäude.
  - Zahlen wie „+3 Holz“ und fliegende Waren nur rund um den Helden und in Maßen, höchstens 3 Sprechblasen gleichzeitig.
  - Wer alles sehen will: Handbuch → „Alle Tipps“ → „Alle Schilder, Zahlen und Sprechblasen zeigen“.
- Spielstände mit festen Bauplätzen: Auch dort wird per Antippen gebaut. Minen-Regel und Außenposten gibt es nur beim freien Bauen.

## Spielarten

* **Geschichte:** Drei Kapitel mit kurzen Erzähltexten. Kapitel 1 (7 Nächte) das erste Feuer,
  Kapitel 2 (bis Nacht 14) die große Kälte mit dem Eisbärenkönig. Ab Nacht 5 tauchen die Frostklingen auf.
  Kapitel 3: Wachhaus bauen, drei Lager der Frostklingen zerstören und Häuptling Rauhreif besiegen
  (Epilog, +40 Glutsplitter). Danach geht es endlos weiter. In Ruinen finden sich sechs Tagebuchseiten.
* **Freies Spiel:** Endlos von Anfang an, alle Gebäude über ihre Voraussetzungen erreichbar. Einstellbar:
  Plünderer (aus, selten, normal, häufig) und Startvorräte (normal, reichlich).
* **Für beide:** Schwierigkeit (Entspannt, Normal, Hart, Eiszeit: Stärke der Gegner und Kälte) und
  1 oder 2 Spieler. Die Glutsplitter fürs Erbe werden mit einem Faktor verrechnet (z. B. Entspannt × 0,6,
  Eiszeit × 1,9; Plünderer aus und reichliche Vorräte senken ihn), wie die Punktefaktoren in
  *They Are Billions*.

## Die Frostklingen (feindlicher Stamm)

* **Lager:** Drei Lager weit draußen (rote Kreuze auf der Minikarte), eines davon das des Häuptlings. Jeder
  neue Weltring ab Ofenstufe 6 bringt ein weiteres, stärkeres Lager. Nähert man sich, erscheinen Wachen.
  Zerstört man das Totem, gibt es reiche Beute (Münzen, Eisen, Werkzeug, Pelzmäntel, Munition, Bretter,
  1 Fertigkeitspunkt). Danach schwört der Stamm Rache und greift bald mit größerer Truppe an (wie die Portale in
  *Kingdom Two Crowns*).
* **Überfälle:** Ab Nacht 5 (Geschichte) bzw. 3 (frei) und ab Ofenstufe 3 kommen tagsüber Plünderer aus der
  Richtung ihres nächsten Lagers. Ihre Zahl wächst mit dem Wohlstand der Siedlung (wie bei *RimWorld*).
  Sie greifen Zaun und Leute an, die im Weg stehen, und wollen ans Lager: Wer es bis zum Ofen schafft, stiehlt
  den größten Vorrat und flieht. Wer ihn erwischt, bekommt die Beute zurück.
* **Wachhaus und Wachen:** Ab Ofenstufe 3. Bis zu 6 Bewohner werden Wachen (zählen als Arbeitsplätze),
  verteidigen das Lager gegen Plünderer, Wölfe und Bären und nehmen nur halben Schaden.
  Mit 🛡 oder Taste G folgen sie dem Helden, z. B. zum Angriff auf ein Lager.

## Ereignisse am Tag

Alle drei bis vier Minuten passiert tagsüber etwas, ähnlich dem Erzähler in *RimWorld*:
* **Wandernder Händler** südlich vom Ofen, etwa 2 Minuten lang, mit drei Tauschangeboten (z. B. Münzen gegen
  Eisen, Felle gegen Pelzmäntel, 250 Münzen gegen einen Fertigkeitspunkt). Die Preise wachsen mit der Ofenstufe.
* **Polarlicht:** 90 Sekunden lang arbeiten alle 30 % schneller.
* **Kältewelle:** Die nächste Nacht wird bitterkalt (40 % mehr Wärmeverlust).
* **Flüchtlinge:** Drei Erfrorene liegen zusammen im Eis.
* **Versorgungsabwurf:** eine Kiste mit Fallschirm (gelb auf der Karte), wie eine Ruine durchsuchbar.
* **Rudel am Tag:** Wölfe streifen auch tagsüber umher.

## Vergleich mit ähnlichen Spielen: was ein Spiel lange trägt

| Spiel | Was es langlebig macht | Umgesetzt in Letzte Glut |
|---|---|---|
| *Factorio* | Endlose Forschung, Weltgenerator, Gegner, die mit dem Fortschritt mitwachsen | endloser Ofen, Meisterschaften, Freies Spiel mit Einstellungen, Überfälle wachsen mit dem Wohlstand |
| *Terraria* | Bosse als Meilensteine, Ereignisse und Invasionen, Spielwelt verändert sich | Eisbär, Eisbärenkönig, Häuptling Rauhreif, Lager zerstören, Überfälle, Ereignisse |
| *Frostpunk* | Geschichte mit Szenarien und Endlosmodus mit Voreinstellungen | Moduswahl Geschichte oder Freies Spiel, Schwierigkeitsgrade |
| *RimWorld* | Erzähler, der Ereignisse und Überfälle passend zum Wohlstand schickt | Ereignisse am Tag, Überfallgröße nach Wohlstand, Händler |
| *Kingdom Two Crowns* | Feindliche Quellen zerstören, danach ein großer Rachezug | Totems der Frostklingen, Rache-Angriff |
| *Don't Starve* | Abenteuer- und Sandkastenmodus, Weltoptionen | Geschichte und Freies Spiel, Startvorräte, Plünderer-Häufigkeit |
| *Northgard* | Winter frisst Vorräte, Überfälle auf Gebiete | Frühstück, Kältewellen, Plünderer stehlen Vorräte |
| *Whiteout Survival* | Bärenjagd, Verteidigungs-Ereignisse, Allianz | Eisbären, Plünderer-Überfälle, Zwei-Spieler-Modus |

Noch offen für später: Jahreszeiten mit eigenen Bossen (*Don't Starve*), Erkundungsexpeditionen von Bewohnern
(Idle-Survival-Spiele), Online-Zusammenspiel.

## Zu zweit spielen und teilen

* **Zu zweit an einem Gerät:** „Zu zweit spielen“ im Startmenü, oder im Pausenmenü „Spieler 2 beitreten“
  (geht auch mitten im Spiel, auch wieder verlassen). Beide sammeln, kämpfen, retten, fischen und bauen mit
  denselben Regeln, Lager, Fertigkeiten und Heldenstufe sind gemeinsam. Die Kamera folgt beiden und zoomt
  heraus, wenn sie auseinanderlaufen. Weiter als ein Bildschirm voneinander weg geht es nicht.
  Wölfe greifen den nächsten Spieler an, wer fällt, erwacht nach kurzer Zeit am Ofen.
  Der Spielstand merkt sich, dass zu zweit gespielt wird.
* **Ergebnis teilen:** Auf dem Sieg- und dem Endbildschirm (und im Pausenmenü als Zwischenstand) gibt es
  „Ergebnis teilen“. Das kopiert einen Text wie „Ich habe 14 Nächte überlebt, Ofen Stufe 9, … 52 Min.
  gespielt. Schaffst du mehr?“ mit Link in die Zwischenablage, auf dem Handy auch über das Teilen-Menü.
  Der Link trägt das Ergebnis hinter dem `#` (z. B. `#lg1-n14-o9-f950-…`). Wer ihn öffnet, sieht
  im Startmenü die Herausforderung.
* **Spielstand als Code:** Im Pausenmenü erzeugt „Spielstand-Code“ einen kurzen Text (komprimiert,
  etwa 1–3 KB). Im Startmenü lädt „Spielstand-Code laden“ ihn wieder ein. So kann jemand anderes genau
  diesen Stand weiterspielen, oder man selbst wechselt vom PC aufs Handy.
* **Link-Adresse:** Läuft das Spiel öffentlich über https (z. B. GitHub Pages), zeigt der Link auf
  diese Adresse, sonst auf die Claude-Artefakt-Seite. Damit andere den Link öffnen können, muss die
  Seite für sie freigegeben sein.
* **Noch nicht enthalten:** Online-Zusammenspiel über zwei Geräte. Dafür bräuchte es einen Server,
  der die Spielwelt zwischen beiden abgleicht.

## Woher die Ideen stammen (Recherche)

Die Originalseiten selbst ließen sich aus der Arbeitsumgebung nicht abrufen. Die Recherche stützt sich
deshalb auf Suchergebnisse aus Spielanleitungen, Werbeanalysen und Spielerberichten:

* **Kernschleife des Vorbilds:** Der Ofen regelt die Temperatur der Stadt. Wird es zu kalt, werden
  Überlebende krank und arbeiten nicht mehr. Kohle hält ihn am Laufen. Wichtige frühe Gebäude sind
  Kochhaus, Kohlemine, Holzfällerei und Sanitätszelt. Überlebende bekommen Berufe (Jäger, Koch, Holzfäller).
* **Die Werbung:** Sie zeigt fast nie das eigentliche Aufbauspiel, sondern kleine Dramen: frierende Kinder,
  ein verlöschender Ofen, Überlebende am Abgrund, Eisbären, die Menschen jagen, Waffen schmieden gegen einen
  riesigen Eisbären, Fleisch für Upgrades. Dazu kommen Rätsel-Werbespiele und „Ziehen zum Aufrüsten“
  mit Zeitraffer-Fortschrittsbalken. Die beliebteste Werbung (Schneeräumen und dabei Überlebende retten,
  die den Räumradius vergrößern) gibt es im Vorbild nur als monatliches Event-Minispiel („Snowbusters“).
* **Umsetzung hier:** Das Spiel verbindet bewusst beides. Es nimmt die *greifbare Action aus der Werbung*
  (selbst laufen, sammeln, Stapel auf dem Rücken, Erfrorene aus dem Eis holen, Eisbär besiegen,
  Fleisch als Upgrade-Rohstoff, sich ausbreitender Wärmekreis statt Schneepflug) und den
  *Kern des echten Spiels* (Ofen und Brennstoff, Temperatur, Arbeiter mit Berufen, Nächte überstehen).

## Ideen aus gut bewerteten Incremental Games

Spiele wie Cookie Clicker, Melvor Idle, Kittens Game und A Dark Room teilen ein paar Grundmuster.
Übernommen wurden die, die zu einem kurzen Überlebensspiel passen:

| Muster | Umsetzung hier |
|---|---|
| Prestige mit dauerhaftem Bonus (Cookie Clicker) | Erbe mit Glutsplittern |
| Meilensteine dosieren neue Inhalte und geben Boni | 12 Meilensteine mit Boni |
| Automatisierung statt Dauerklicken, erste nach wenigen Minuten | Angler → Koch → Ausgeber |
| Verzweigte Upgrade-Bäume mit Voraussetzungen | Fertigkeiten- und Technologiebaum |
| Steigendes Tempo durch Skalierung | Zaun- und Helferstufen, wachsende Nachfrage |

## Grafik

Ohne Bilddateien zeichnet das Spiel alles selbst. Dazu gehören:
* Fußspuren und aufstiebender Schnee, glitzernde Schneekristalle, Windböen, Atemwölkchen in der Kälte
* Umrisse und Wippen beim Laufen, Bäume im Wind in drei Farbvarianten
* Leuchten an Feuerstellen, Fackeln an den Lagertoren, Mündungsfeuer als Lichtquelle
* Sonnenschimmer am Tag, Morgen- und Abendrot, Polarlicht, Vignette
* Zoom mit Mausrad oder Tasten

Für einen echten Qualitätssprung bräuchte es:
1. **Gezeichnete Grafiken** in einheitlichem Stil (Figuren mit Lauf- und Angriffsbildern, Gebäude,
   Bodenkacheln), z. B. von einer Zeichnerin oder einem Zeichner oder als lizenzfreies Paket
2. **WebGL-Darstellung** (etwa PixiJS) für echte Licht-Shader, Hitzeflimmern, verformbaren Schnee
   und deutlich mehr Partikel
3. **Musik und aufgenommene Geräusche**

## Technik

* Eine HTML-Datei, reines JavaScript mit Canvas 2D, keine Bibliotheken, keine Bilddateien.
  Alle Grafiken werden im Code gezeichnet, alle Töne mit der Web-Audio-Schnittstelle erzeugt.
* `tests/bot-durchlauf.js`: Ein Bot spielt ohne Cheats bis zum Ende und protokolliert den Verlauf.
  Er dient als Balance-Check. Aufruf mit `node tests/bot-durchlauf.js`, dafür wird Playwright mit Chromium gebraucht.
  Er nutzt Futterstelle, Automatisierung, Fertigkeiten, Forschung, Lagerzaun und die Ketten aus Kapitel 2 und läuft
  durch die Tore. Aktueller Stand: In drei von drei Läufen erreicht er Nacht 14 nach etwa 26 Minuten Spielzeit,
  füttert rund 1.000 Hungrige und stirbt 7 bis 26 Mal. Ein Mensch, der Nächte am Zaun verteidigt, stirbt seltener.

## Prototyp – offene Ideen

* Musik, gezeichnete Grafiken (siehe oben)
* Kochhaus und Sanitätszelt als eigene Gebäude, weitere Heldenfiguren
* Werbe-artige Bonus-Minispiele zwischen den Tagen (z. B. Rettungs-Rätsel)
* Balance-Feinschliff anhand echter Spieltests

## Feste Ausbaupunkte

- **Lagerzaun:** Ist er gebaut, öffnet ein Tippen auf eines der vier Zauntore den Ausbau.
- **Futterstelle:** Neben ihr steht eine orange Fahne mit Fisch und Laterne, die auch nachts und im Schneesturm leuchtet. Antippen öffnet die Futterstelle mit allen Ausbauten dort: Angler, Koch, Ausgeber, Ausgabestellen, Zaun und Verladestation.
- **Freies Bauen überall:** Steinbruch, Erzmine und zweite Holzfällerhütte werden wie alle anderen Betriebe frei gesetzt. Aufgaben nennen keine festen Orte mehr, und eine zweite Holzfällerhütte ist keine Pflichtaufgabe. Ältere Spielstände werden beim Laden umgestellt: Gebautes bleibt stehen, noch nicht Gebautes wird frei setzbar.
