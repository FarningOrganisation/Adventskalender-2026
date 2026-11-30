# Pixel-Advent 2026

## Start
Öffne index.html im Browser. Empfohlen: im Projektordner `python3 -m http.server 8000` ausführen und http://localhost:8000 öffnen (Windows ggf. `python` statt `python3`). So funktioniert auch das Speichern zuverlässig. Beim direkten Öffnen von Dateien hängt localStorage vom Browser ab.

## Veröffentlichung mit GitHub Pages
1. Lade den gesamten Projektordner in ein GitHub-Repository hoch.
2. Öffne im Repository **Settings → Pages**.
3. Wähle unter **Build and deployment** die Quelle **Deploy from a branch**.
4. Wähle den Branch `main`, den Ordner `/ (root)` und klicke auf **Save**.

GitHub zeigt anschließend die öffentliche Adresse an. `TEST_MODUS` in `script.js` muss für die Veröffentlichung auf `false` stehen, damit sich jedes Türchen erst am passenden Dezembertag öffnet.

## Für Schülerinnen und Schüler
1. Öffne deinen Tagesordner unter tage, z. B. 03.
2. Male ein Bild und speichere es als bild.png. Ersetze das vorhandene Bild.
3. Öffne index.html in deinem Tagesordner im Editor.
4. Ändere die Überschrift zwischen h1 und /h1 und den Text zwischen p und /p. Ändere auch den alt-Text des Bildes.
5. Speichere und öffne deine Tagesseite im Browser.

## Für die Lehrkraft
In script.js TEST_MODUS auf true setzen, um alle Türchen vor Dezember zu testen. Vor Veröffentlichung wieder false einstellen (Standard). Test- und Echtmodus speichern getrennt. Ab dem jeweiligen 1.–24. Dezember 2026 (lokale Gerätezeit) bleiben die Türen verfügbar, auch nach Weihnachten. Der Reset löscht nur den Öffnungsfortschritt, nicht die Inhalte. Der Fortschritt ist pro Browser und Website gespeichert, nicht geräteübergreifend. Die Datumsprüfung ist kein Zugriffsschutz: Tagesdateien sind direkt erreichbar. Alle 24 Bilder sind austauschbare Platzhalter. Keine externen Abhängigkeiten.
