# Nurovelle Analytics

Status: geprüft

## Geprüfter Stand vom 03.12.2026

Umami 3.5.1 läuft auf dem vorhandenen VPS unter `/opt/nurovelle-analytics`, mit
separatem Postgres-Container und eigenem Volume. Quellstand:
`4ec811d74d063710dc8f1785b629e8f02fe2c92b`. Das offizielle Dockerfile wurde mit
`BASE_PATH=/analytics` gebaut. Es gibt keinen neuen kostenpflichtigen Dienst.

Nach ausdrücklicher Nutzerfreigabe ist das Dashboard unter
[Analytics-Login](https://nurovelle.de/analytics/login) über Traefik und HTTPS
erreichbar. Der lokale Port bleibt auf `127.0.0.1:3301` beschränkt.
Die Daten-API antwortet ohne Anmeldung mit HTTP 401. Die vorherige Ablehnung
der öffentlichen Freischaltung ist durch die ausdrückliche Nutzerfreigabe erledigt.

Das Standardpasswort wurde ersetzt. Benutzername: `admin`. Das zufällige Passwort
liegt ausschließlich auf dem VPS unter `/opt/nurovelle-analytics/.admin-password`,
Modus `0600`. Datenbankpasswort, App-Secret und 2FA-Schlüssel liegen nur dort in `.env`.

| Zweck | Website-ID |
| --- | --- |
| Nurovelle | `5f3759ed-8bcc-4309-b2b2-97d48ce709f1` |
| Nurovelle Tests | `418f6090-5aea-4ea3-871f-18ef86d14103` |

Private und öffentliche Collection-API haben je ein Testevent angenommen; beide
wurden per SQL in der separaten Testwebsite nachgewiesen. Browserprüfungen fangen
die Statistik- und Analyse-Requests ab und erzeugen keine echten Leads/Testevents
in der Produktionswebsite.

## Einwilligung und Datenumfang

`analytics-config.js`, `engagement.js`, `analytics-consent.js` und
`analytics-consent.css` sind in 34 Website-Seiten eingebunden. Der nicht modale
Statistikdialog bietet gleich gestaltete Schaltflächen für Ablehnen und Zustimmen.
„Statistik-Einstellungen“ im Footer öffnet ihn erneut und erlaubt den Widerruf.
Die bestehende Formular-Einwilligung ist unabhängig davon.

Vor Zustimmung und nach Ablehnung/Widerruf erfolgen keine Analytics-Requests.
Eine zufällige Kennung wird erst nach Zustimmung gespeichert. Einwilligung und
Kennung gelten höchstens 180 Tage. Ein neuer Besuch beginnt nach 30 Minuten ohne
Aktivität. Die Wiedererkennung gilt nur für denselben Browser mit erhaltener Kennung.
Widerruf stoppt die Messung auch in anderen Tabs; abgelaufene Zustimmung wird erneut
abgefragt. Bei blockiertem Browserspeicher bleibt die Messung deaktiviert.

Die Payload enthält nur den Seitenpfad ohne Query/Fragment, den statischen Titel,
Geräte-/Browsermetadaten, externe Herkunfts-Origins und die freigegebenen Events.
Der HTTP-Referer wird mit `referrerPolicy: no-referrer` unterdrückt. Formularwerte,
E-Mail-Adressen, Telefonnummern und Beschreibungen werden nicht erfasst.
Es gibt keine Bildschirmaufzeichnung, Replays oder Heatmaps.

## Ereignisse

| Event | Bedeutung |
| --- | --- |
| `page_engagement` | Aktivzeit als Delta und Gesamtdauer; sichtbarer Tab, maximal 30 Sekunden ohne neue Interaktion |
| `scroll_depth` | Einmalig je Seite bei 25, 50, 75, 90 und 100 Prozent |
| `section_view` | Inhaltssektion erreicht den mittleren sichtbaren Bereich |
| `service_click` | Klick auf Leistungs- oder Paketdetailseite |
| `analysis_click` | Klick auf Analyse-Seite |
| `contact_click` | E-Mail, Telefon, Calendly oder Kontaktsektion; keine Adresse/Telefonnummer im Event |
| `download_click` | Download angeklickt; bestätigt keine Speicherung auf dem Gerät |
| `form_start` | Erste Eingabe oder explizit begonnener Analyseversuch |
| `form_submit` | Absendung versucht; bestätigt keinen Erfolg |
| `form_handoff` | Übergabe vom Homepage-Formular zur Analyseseite |
| `form_success` | Muss erst nach bestätigter Lead-Speicherung gemeldet werden |
| `form_error` | Fehlgeschlagene Verarbeitung, ohne Fehlermeldung oder Eingaben im Event |
| `form_abandon` | Begonnenes Formular beim Verlassen ohne bestätigten Erfolg oder Übergabe |

Tabwechsel werden nicht als Formularabbruch gezählt. Der Browser-Back-Forward-
Cache wird berücksichtigt. Abbrüche beim Schließen oder Absturz des Browsers
sind technisch nicht vollständig beobachtbar. Die Übertragung beim Verlassen verwendet `keepalive`; bei einem Browserabsturz
oder Verbindungsabbruch kann sie dennoch ausfallen.

Unterstützte Formulare sind ausschließlich die vorhandenen `#nvAnaForm` und
`#nurovelle-analysis-form`. Newsletter- und Feedbackbereiche werden nicht als
erfolgreiche Anfragen gemeldet. Die vorhandene Newsletter-Anbindung ist durch
diese Arbeit nicht geprüft oder verändert worden.

## Betrieb und Wartung

Die tägliche Wartung ist nach der Nutzeranweisung zur Fortsetzung eingerichtet:
03:17 Uhr in der Zeitzone des VPS. Sie betrifft ausschließlich die neue Analytics-
Datenbank. Statistikdaten älter als 180 Tage werden entfernt; anschließend wird
eine private SQL-Sicherung erstellt. Sicherungen älter als sieben Tage werden
entfernt. Die erste Ausführung ist bestanden; die gzip-Datei wurde dekomprimiert
und auf das erwartete Datenbankschema sowie Dateimodus 0600 geprüft. Eine komplette
Wiederherstellung in eine zweite Datenbank wurde nicht getestet.

Das Standardkommando erstellt ausschließlich eine Sicherung. Die Bereinigung
wird explizit mit `--apply-retention` aktiviert. Der installierte Crontab-Eintrag
verwendet dieses Flag und die Kennzeichnung `nurovelle-analytics-maintenance`.
Vorhandene andere Crontab-Einträge wurden erhalten. Die anfängliche Ablehnung der
Wartung wurde nach der konkreten Wartungsfrage und Nutzeranweisung zur Fortsetzung
aufgelöst; die automatische Freigabeprüfung hat die Ausführung zugelassen.

Die vorherigen produktiven HTML-Dateien sind gesichert unter:
`/opt/nurovelle-analytics/frontend-backups/20261203T130021Z.tar.gz`.
`integrate.py` ergänzt ausschließlich Includes, drei Analyse-Hooks, die Homepage-
Übergabemeldung und Statistikangaben in Datenschutz und Cookie-Hinweis. Preview-
und History-Dateien bleiben unberührt. Andere lokale Änderungen werden nicht
auf den VPS übertragen. Das Skript ist wiederholbar; der zweite Lauf ändert null Seiten.

Nach dem erstmaligen Hinzufügen der neuen JS-/CSS-Dateien wurde ausschließlich
`nurovell_frontend` neu gestartet. Next.js lieferte zuvor unbekannte Dateien trotz
korrektem Bind-Mount mit HTTP 404. Bestehende HTML-Dateien aktualisierten sich direkt.

## Prüfungen

```bash
node tools/analytics/engagement.test.mjs
```

Sechs Verhaltenstests bestanden. Lokaler separater Chromium-Browser: elf Prüfungen
bestanden, darunter Zustimmung/Ablehnung, Wiederkehrer, Erfolg versus Fehler,
Widerruf zwischen zwei Tabs, Ablauf, Mobile 390 × 844, Reduced Motion, keine
Formulardaten/Query-/HTTP-Referer-Leaks und keine JavaScript-Seitenfehler.
Die Formular-API war dabei simuliert. Ein realer Backend-End-to-End-Test mit
einem neuen echten Lead wurde nicht durchgeführt.

Der zusätzliche Test des ausgelieferten Produktions-HTMLs hat zehn Prüfungen
bestanden, einschließlich Homepage-Übergabemeldung, Abbruch, bestätigtem Erfolgshook,
Mobile/Reduced Motion, bereinigten Payloads und gerenderter Dashboard-Anmeldung.
Statistik- und API-Requests waren dabei abgefangen. Ergebnisse und SHA-256-Werte
der ausgelieferten Module stehen in `verification-2026-12-03.json`. Testdateien und Screenshots liegen im temporären Arbeitsverzeichnis.

Die am 03.12.2026 bestätigten Formularfehler wurden anschließend gezielt behoben:
Der Live-Absende-Button wurde ergänzt, der JavaScript-Selektor findet den vorhandenen
Submit-Button, die sessionStorage-Übergabe wird gelesen und einmalig verbraucht,
gleichzeitige Starts werden unterdrückt. Analyse-ID, Ergebnislink, Branche und
Quelle werden nun über die bereits vorhandenen strukturierten Lead-Felder
übergeben. Vier Regressionstests und acht Browserprüfungen des Live-HTMLs mit
simuliertem Backend sind bestanden. Ein vorhandener gespeicherter Bericht wurde
über die echte Report-API gelesen. Nach ausdrücklicher Nutzerfreigabe wurde anschließend eine echte Testanalyse
mit zugeordnetem Test-Lead erzeugt. Befunde, Empfehlungen, Ergebnisanzeige und PDF
sind geprüft; Testdetails stehen in `../analysis_runtime_verification.json`.
Notion- und E-Mail-Versand waren nur im isolierten Lead-Testprozess deaktiviert. Die übrigen parallelen lokalen Formular-/CSS-Änderungen wurden
weiterhin nicht vollständig auf die Live-Seite kopiert.

Die Analytics-Änderungen sind lokal nicht committed. Der nächste Repository-Deploy
muss die neuen Dateien und Includes enthalten, damit er die direkte Runtime-
Einbindung nicht wieder entfernt.

Auf dem VPS, ohne Secrets auszugeben:

```bash
docker compose --project-directory /opt/nurovelle-analytics config --quiet
```

`bootstrap.py` wird nur im Analytics-Verzeichnis des VPS nach gesundem Dienststart
ausgeführt. Es richtet das Adminpasswort und die beiden Websites wiederholbar ein
und gibt ausschließlich öffentliche IDs aus.

Bei `page_engagement` ist `active_seconds` die summierbare Aktivzeit. Die Eigenschaft
`total_active_seconds` ist ein kumulativer Zwischenstand und darf nicht summiert
werden. `visit` wird über `type=new` beziehungsweise `type=returning` ausgewertet.
`form_success` zählt bestätigte Leads; `form_submit` zählt nur Versuche.

Offizielle Grundlagen:

- [Umami 3.5.1](https://github.com/umami-software/umami/releases/tag/v3.5.1)
- [Dockerfile mit BASE_PATH](https://github.com/umami-software/umami/blob/v3.5.1/Dockerfile)
- [Tracker-Funktionen](https://docs.umami.is/docs/tracker-functions)
- [Einwilligung für Browserspeicherung](https://www.gesetze-im-internet.de/ttdsg/__25.html)

## Exakte eingebundene HTML-Dateien

- `homepage/agb.html`
- `homepage/analyse-rechtliche-hinweise.html`
- `homepage/analyse.html`
- `homepage/cookie-hinweis.html`
- `homepage/datenschutz.html`
- `homepage/detail_automationen.html`
- `homepage/detail_chatbots.html`
- `homepage/detail_datenabgleich.html`
- `homepage/detail_ki-agenten.html`
- `homepage/detail_ki-sicherheit.html`
- `homepage/detail_ki-software.html`
- `homepage/detail_prompt-engineering.html`
- `homepage/detail_prozessautomatisierung.html`
- `homepage/detail_roadmap.html`
- `homepage/detail_seo.html`
- `homepage/detail_sprachassistenten.html`
- `homepage/detail_warum-nurovelle.html`
- `homepage/detail_workflows.html`
- `homepage/impressum.html`
- `homepage/index.html`
- `homepage/paket-betreuung.html`
- `homepage/paket-buero.html`
- `homepage/paket-handwerk.html`
- `homepage/potenzialanalyse-deep.html`
- `homepage/praxisleitfaden.html`
- `homepage/detailseiten/branchen/bildung-forschung.html`
- `homepage/detailseiten/branchen/dienstleistungen-kmu.html`
- `homepage/detailseiten/branchen/energie-versorgung.html`
- `homepage/detailseiten/branchen/finanzen-versicherung.html`
- `homepage/detailseiten/branchen/gesundheitswesen-pflege.html`
- `homepage/detailseiten/branchen/immobilien-facility-management.html`
- `homepage/detailseiten/branchen/industrie-produktion.html`
- `homepage/detailseiten/branchen/sonstiges.html`
- `homepage/detailseiten/branchen/verwaltung-vertrieb-einkauf-marketing.html`
