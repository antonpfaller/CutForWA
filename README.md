# CutForWA

Kleine Web-App (PWA), die Bilder ins WhatsApp-Story-Format (9:16, 1080×1920) einpasst,
ohne sie zu beschneiden. Unten bleibt ein freier Bereich für die Bildunterschrift.

Aufbau wie SquareFit: `index.html`, `manifest.json`, `sw.js` (Offline + Teilen-Ziel), Icons.

## Funktionen
- Bild wählen oder direkt aus Galerie/Google Fotos per „Teilen → CutForWA“ öffnen
- Textbereich unten, Abstand oben, Seitenrand, Bildgröße einstellbar
- Hintergrund: schwarz, unscharf (aus dem Bild) oder Wunschfarbe
- Teilen direkt an WhatsApp oder als JPG speichern
- Einstellungen bleiben gespeichert, läuft auch offline

## Auf GitHub Pages veröffentlichen
1. Neues öffentliches Repository `cutforwa` auf GitHub anlegen.
2. Alle Dateien aus diesem Ordner hochladen (außer dem Entwurfsbild `image_a86e6aff.jpg`, das braucht die App nicht).
3. Repository → Settings → Pages → Source „Deploy from a branch“, Branch `main`, Ordner `/ (root)` → Save.
4. Nach ca. 1 Minute läuft die App unter `https://antonpfaller.github.io/cutforwa/`.

## Auf dem Handy installieren
1. Die Adresse in Chrome öffnen.
2. Menü (⋮) → „App installieren“ bzw. „Zum Startbildschirm hinzufügen“.
3. Danach erscheint CutForWA mit eigenem Symbol im App-Drawer und im Teilen-Menü.

## Updates
Nach Änderungen an den Dateien in `sw.js` die Versionsnummer in `CACHE_NAME` erhöhen
(z. B. `cutforwa-v2`), damit das Handy die neue Version sicher lädt.
