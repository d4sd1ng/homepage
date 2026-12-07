# AP-007 – Ist-Soll-Abgleich und Freigabevorlage

Status: geprüft (Quellbestand und Vorschläge); offen (Umsetzungsfreigabe).

## Ausgangsstand und Grenzen

- Repository: `d4sd1ng/homepage`, Basis `ecf46407f265a1a1819c78aa976cedb609daf06b` nach PR #129. Dieser Commit wurde zuvor als Live-Baumarke geprüft.
- Arbeitsbranch: `refactor/content-positioning`. Nur Dokumentation; keine Website-, Preis-, Layout-, Branding-, Navigations- oder Formularänderung.
- Grundlage: beide aktuellen Arbeitsaufträge, freigegebene Projectfiles, vollständiger HTML-Quellbestand der unten benannten Seiten, vorhandene Downloads und lesende Prüfung des separaten Toolbox-Repositorys.
- Die OpenSEO-Referenz `3fdd8b94-b137-41a7-88e8-eeb311e66030` wurde erneut gelesen. Ihre fünf erfolgreichen Lighthouse-Seiten sind keine Vollmessung. Neue Messungen werden separat unter AP-001 geführt; hier werden keine Performanceverbesserungen behauptet.
- Vorhandene private Dateien und lokale Asset-Löschungen sind nicht Inhalt dieses Auftrags und werden nicht committed.
- Quelltextbefunde belegen vorhandene Aussagen und Einbindungen, keine tatsächlichen Kundenergebnisse oder produktiven Fähigkeiten der beworbenen Systeme. Fehlende Nachweise bleiben ausdrücklich offen.

## Aktuelle Nutzeranweisung vom 07.12.2026

**Die Case-Study-PDF muss geändert werden.** Betroffen: `homepage/assets/downloads/CASE_STUDY_KI_AUTOMATISIERUNG_NUROVELLE_FINAL.pdf`. Diese Aufgabe ist offen. Der Nutzer hat ausdrücklich verlangt, den Änderungsbedarf zu vermerken; die PDF wird in diesem Arbeitsschritt nicht bearbeitet. Welche Aussagen, Szenariokennzeichnungen und Zahlen geändert werden sollen, ist noch festzulegen. Ein Entfernen des Modellhinweises allein würde reale Kundenergebnisse nicht belegen. Die aktuelle PDF wird nicht als endgültig richtige Grundlage für automatische Textkorrekturen behandelt.

Der unten dokumentierte Widerspruch bleibt ein Befund. Die vorgeschlagenen HTML-Korrekturen sind nicht ausgeführt und müssen zusammen mit der PDF-Neufassung entschieden werden.

## Zuerst entscheiden: drei konkrete Konflikte

| Priorität | Verifizierter Befund | Konkreter Vorschlag zur Freigabe |
|---|---|---|
| 1 | Drei `#fallbeispiel`-Abschnitte nennen ihre Quelle ein „Anonymisiertes Kundenprojekt“. Das verlinkte PDF bezeichnet sich auf Seite 1 ausdrücklich als modellhaft und als keine echte Kundenreferenz. | In den drei Abschnitten die Quellenzeile durch „Modellhaftes Szenario aus der Nurovelle Case Study ‚KI-Automatisierung‘. Die Zahlen sind Modellwerte, keine nachgewiesenen Kundenergebnisse.“ ersetzen. Zusätzlich vor den vorhandenen Ergebnissen jeweils „Modellrechnung – keine gemessenen Kundenergebnisse.“ setzen. Vorhandene Zahlen nur als Modellwerte behalten; keine zusätzliche Erfolgsaussage. Nicht als neue Referenzen auf der Homepage wiederverwenden. |
| 2 | Preis-CTAs lauten „Betreuungsunverbindlich starten“, „Handwerksunverbindlich starten“ und „Bürounverbindlich starten“. Die Hero-CTAs sind bereits korrekt benannt. | In `#preis .actions` die vorhandenen Hero-Texte wiederverwenden: „Betreuungspaket anfragen“, „Handwerkspaket anfragen“, „Büropaket anfragen“. Ziele `index.html#kontakt` erhalten. |
| 3 | Der Paketvergleich nennt „Servicevertrag (monatlich, kündbar)“, während die Vertragsnotiz 12 Monate Mindestlaufzeit nennt. Daneben stehen Garantie-, Compliance- und Reaktionszeit-Aussagen, für die im geprüften Website-Bestand kein belastbarer Vertrags-/Leistungsnachweis gefunden wurde. | Tabellenzeile nach Freigabe auf „Servicevertrag (monatliche Zahlung; nach 12 Monaten monatlich kündbar)“ präzisieren. Die bestehenden Garantie-, Compliance- und Supportzeilen bis zur Entscheidung nicht erweitern oder auf weitere Seiten übertragen. Vertragsbedingungen und belegte Zusagen vom Nutzer bestätigen lassen; keine eigene neue Garantie formulieren. |

Betroffene Dateien des ersten Befunds: `homepage/detail_datenabgleich.html`, `homepage/detail_prozessautomatisierung.html`, `homepage/detail_prompt-engineering.html`, jeweils `#fallbeispiel`. Belegdatei: `homepage/assets/downloads/CASE_STUDY_KI_AUTOMATISIERUNG_NUROVELLE_FINAL.pdf`, Seiten 1 und 10 (13 Seiten insgesamt). Es wird keine rechtliche Bewertung vorgenommen.

## AP-007.01 – Startseite

Datei: `homepage/index.html`.

**Ist:** H1 „KI-Agenten für echte Geschäftsprozesse.“; der unmittelbar folgende Text nennt bereits wiederkehrende Aufgaben, Wissenszugriff und die Verbindung bestehender Systeme. Reihenfolge: `#hero`, `#warum-nurovelle`, `#ki-projekt-start`, `#projektidee`, `#pakete`, `#leistungen`, `#potenzialanalyse` mit Richtwertrechner und Formular, `#prozess-zur-loesung`, `#kontakt`, `#downloads`, `#faq`, Footer. Die Startseite ist bereits ein Verteiler: Paketlinks, elf Leistungskarten, Downloads und drei SEO-Callouts existieren. Vergleichstabelle und Feedback-Dialog ebenfalls.

**Differenz:** Die vorgeschlagene neue Reihenfolge ist nicht umgesetzt und weicht von freigegebenen Projectfiles ab. Es gibt keinen eigenständigen Toolbox-Überblick und keinen belastbaren Homepage-Block mit echten Kundenresultaten. Prozessprobleme stehen verteilt in Einstieg, Projektideen und Detailseiten. Häufige CTAs und SEO-Callouts konkurrieren um Aufmerksamkeit; eine tatsächliche Conversionwirkung ist ohne Funnel-Auswertung nicht belegt.

**Vorschlag zur Freigabe:** Die vom Nutzer vorgeschlagene H1 „Weniger manuelle Arbeit. Intelligentere Geschäftsprozesse.“ verwenden; die beiden bestehenden CTA-Texte „Kostenlose Potenzialanalyse“ und „Erstgespräch vereinbaren“ erhalten. Reihenfolge ausschließlich als Plan bestätigen lassen:

| Geplanter Bereich | Vorhandener Bestand / notwendige Entscheidung |
|---|---|
| Nutzen-Hero | `#hero`; nur nach Textfreigabe ändern. |
| Typische betriebliche Probleme | Inhalte aus `#projektidee` und `#ki-projekt-start` prüfen; genaue Auswahl und Wortlaut fehlen noch. Keine zusätzliche Problemsektion automatisch erzeugen. |
| Leistungsübersicht | `#leistungen`; Gruppierung siehe AP-007.02. |
| Produkte und Pakete | `#pakete` einschließlich Vergleich, Preisnotiz und Feedback erhalten. |
| Demonstrationen | Reale Beispiele erst nach Asset-/Szenariofreigabe; siehe Inventar. |
| Vorgehensweise | Vorhandenes `#prozess-zur-loesung` verwenden, keine zweite Prozessdarstellung aufbauen. |
| Nachweise und Ergebnisse | Modellhafte Case Study ausdrücklich von Kundenreferenzen trennen. Ohne echten Nachweis keinen Erfolgsblock erfinden. |
| Toolbox | Neue Übersichtsseite erst nach bestätigtem Verfügbarkeitsinventar. |
| Abschluss-Potenzialanalyse | Bestehendes `#potenzialanalyse` mit Rechner, Formular und vollständiger Einwilligungslogik erhalten. |

Die vorgeschlagene Neun-Punkte-Liste berücksichtigt Kontakt, Downloads, FAQ und „Warum Nurovelle“ nicht vollständig. Für diese vier vorhandenen Bereiche liegt keine Löschfreigabe vor. Vorschlag: als vorhandene ergänzende Bereiche erhalten; ihre genaue Position zusammen mit der Hauptreihenfolge freigeben. IDs und bestehende Anker nicht bei einer Umordnung still entfernen.

**Nicht erneut implementieren:** Paketvergleich, Feedback, Richtwertrechner, zwei Analyse-Stufen, Hero-CTA-Hierarchie, bestehende SEO-Einstiege und Consent.

## AP-007.02 – Navigation und Leistungsarchitektur

Dateien: `homepage/index.html`, Header in allen produktiven HTML-Seiten, `homepage/shared-header-footer.css`; weitere tatsächliche Header-Regeln erst bei freigegebener Umsetzung ändern.

**Ist:** Elf Homepage-Karten sind nicht elf ausschließlich technische Leistungen: darunter befindet sich die Potenzialanalyse. Prompt Engineering und die eigene Grundlagen-Seite Prozessautomatisierung existieren, stehen jedoch nicht als eigene Karten in diesem Raster. Neben den zwölf fachlichen `detail_*.html`-Seiten existiert die Unternehmensseite `detail_warum-nurovelle.html`. Die beiden direkten Navigationslinks „SEO Toolbox“ und „Automationen“ sind seit 04.10.2026 ausdrücklich entschieden; die ältere allgemeine Drei-Breadcrumb-Regel allein beschreibt den aktuellen Stand nicht vollständig.

**Vorschlag zur Freigabe:** Drei Gruppen und ein separater SEO-Bereich mit folgenden realen Zielen, ohne neue Leistung oder URL zu erfinden:

| Gruppe | Vorhandene Ziele |
|---|---|
| Strategie und Beratung | `detail_roadmap.html`, `detail_ki-sicherheit.html`, `detail_prompt-engineering.html` |
| Automatisierung und intelligente Systeme | `detail_automationen.html`, `detail_ki-agenten.html`, `detail_workflows.html`, `detail_chatbots.html`, `detail_sprachassistenten.html`, `detail_datenabgleich.html` |
| Software und Integration | `detail_ki-software.html`; Systemintegration zunächst Teil dieser vorhandenen Seite, keine neue Detailseite voraussetzen. |
| SEO, separat | `detail_seo.html`; bestehende Toolbox-Anbindung erhalten. |

`detail_prozessautomatisierung.html` als verlinkte Grundlagen-Seite im Automatisierungsbereich erhalten. `analyse.html`, `potenzialanalyse-deep.html`, Pakete und „Warum Nurovelle“ als eigene Einstiegs-, Produkt- und Unternehmensziele erhalten. Entscheidung erforderlich, ob die Gruppierung nur im Leistungsraster oder auch im bestehenden Breadcrumb-System gelten soll. Keine zweite globale Hauptnavigation zusätzlich aufbauen, bevor dieser Umfang feststeht.

## AP-007.03 – KI-Roadmap

Datei: `homepage/detail_roadmap.html`; erste Hero-/Definitionssektionen ohne ID sowie `#leistungsumfang`, `#module`, `#moeglich`, `#nutzen`.

**Ist:** Bereits nutzenorientierte H1 „Von der Idee zum belastbaren Plan.“; acht Module einschließlich Voraussetzungen, Priorisierung und Umsetzungsplan; Zuständigkeiten und Abhängigkeiten werden erklärt.

**Differenz:** Kein tatsächliches Roadmap-Dokument mit einer nachvollziehbaren Prioritätenfolge, benannten Abhängigkeiten und Entscheidungspunkten eingebunden. Die abweichende `preview-detail_roadmap.html` existiert ebenfalls; sie ist keine freigegebene Ersatzquelle für die Hauptseite.

**Vorschlag:** Ein freigegebenes Roadmap-Artefakt nach `#module` zeigen, mit Ausgangslage, Priorität, Voraussetzung, Verantwortlichkeit, Freigabe und nächstem Umsetzungsschritt. Optional anonymisiert; ohne Veröffentlichungserlaubnis nicht verwenden. Abgrenzung anhand vorhandener Leistungen: kostenlose Analyse ordnet ein; Deep-Analyse untersucht mehrere Prozesse mit Architektur/ROI; Roadmap strukturiert die Umsetzung. Exakte Schnittmenge der Angebote bestätigen lassen. Bild `ki_roadmap_detail_page.png` ist ein Hero-Visual, kein Beleg für einen tatsächlich ausgelieferten Kundenfahrplan.

### Vom Nutzer am 07.12.2026 nachgeliefertes Roadmap-Fallbeispiel

Der vollständige Wortlaut liegt unverändert in [AP-007-roadmap-fallbeispiel.md](AP-007-roadmap-fallbeispiel.md). Damit ist der zuvor fehlende Beispieltext vorhanden. Er wurde noch nicht in `homepage/detail_roadmap.html` eingebaut.

Der Text liefert Ausgangslage, vier Umsetzungsphasen, Abhängigkeiten über Artikelstamm/Rollen/Prüfobjekte, Modulstatus, Kosten und eine Ergebnisübersicht. Die Einordnung als reine Beschreibung ohne Beispieltext ist damit für den geplanten Seitenstand überholt; der aktuelle öffentliche HTML-Stand bleibt unverändert.

Vor Veröffentlichung zu entscheiden beziehungsweise zu präzisieren, ohne den gelieferten Wortlaut still umzuschreiben:

- Der Schluss nennt die Werte ausdrücklich beispielhaft. Andere Absätze sprechen zugleich von tatsächlicher vierwöchiger Erhebung und anschließenden Messungen. Bis zur Klärung nicht als nachgewiesene Kundenreferenz oder tatsächlich erhobene Betriebskennzahl ausgeben. Als klar gekennzeichnetes Beispiel verwenden oder Mess-/Kundenfreigabe nachreichen.
- Das Ziel „≤ 3 h/Woche“ wird mit 3,1 h/Woche nicht erreicht; das Ziel „unter 5 %“ wird mit 5 % ebenfalls nicht erreicht. Die relativen Verbesserungen können daneben korrekt sein, ersetzen aber keine Zielerreichung.
- Zwei verpasste Fristen in einem Vorjahr sind nicht unmittelbar mit null Vorfällen nach acht/zwölf Wochen vergleichbar. „−100 %“ benötigt einen vergleichbaren Zeitraum oder muss als Beispielannahme kenntlich bleiben.
- „rechtssicher“ und „DSGVO-konform“ sind keine durch diesen Text technisch nachgewiesenen Garantien. Offene Mängel als Kontrollregel zeigen; keine pauschale rechtliche Zusicherung aus der Regel ableiten.
- 799 € Einrichtung und 69 €/Monat passen zum bestehenden Handwerkspaket. Die gewünschte Abgrenzung zwischen Roadmap-Beratung, Paket-Einrichtung und späterem Ausbau bleibt explizit festzulegen. Neue beziehungsweise bereits verfügbare Module nicht vermischen.
- Reaktionszeit und Geld-zurück-Angabe des Beispiels sind zusammen mit den tatsächlichen Vertrags-/Leistungszusagen zu bestätigen; keine globalen Vertragsänderungen aus dem Beispiel ableiten.

Der PDF-Änderungsvermerk bleibt davon unabhängig offen. Dieses Roadmap-Fallbeispiel wird nicht automatisch in die bestehende Case-Study-PDF übernommen.

## AP-007.04 – KI-Agenten

Datei: `homepage/detail_ki-agenten.html`; `#leistungsumfang`, `#module`, `#anwendung`, `#moeglich`.

**Ist:** H1 „Aufgaben abgeben, Kontrolle behalten.“; Datenzugriff, Prüfung, Vorbereitung, Aktion und kontrollierte Übergabe bereits beschrieben.

**Differenz:** Kein durchgehender Arbeitsauftrag mit tatsächlich verwendeten Werkzeugen, Freigabe und sichtbarer Ergebnisdatei.

**Vorschlag:** Einen aus einem freigegebenen vorhandenen System gewonnenen Durchlauf dokumentieren: Originalauftrag, freigegebene Datenquelle, konkrete Werkzeugaufrufe, Prüfergebnis, menschliche Freigabe, Ergebnis. Die vorhandenen acht Module bleiben; das Beispiel ergänzt sie. Fehlender Input: veröffentlichbarer Anwendungsfall, Werkzeugliste und anonymisierte Ausgabedatei. Keine Autonomie oder Integration aus dem bloßen Text ableiten.

## AP-007.05 – Chatbots

Datei: `homepage/detail_chatbots.html`; `#module`, `#anwendung`, `#moeglich`.

**Ist:** Wissensgrenzen, Rückfragen und Übergabe an Mitarbeitende bereits ausdrücklich erklärt. Kein Chat-Demo-Element im geprüften HTML und keine zugehörige freigegebene Demo-Ressource im Website-Inventar.

**Vorschlag:** Zunächst eine klar als Demonstration bezeichnete Dialogdarstellung mit drei bestätigten Situationen: beantwortbare Frage, fehlende Information und Mitarbeiterübergabe. Antworten ausschließlich aus einer freigegebenen Wissensquelle. Ein live angebundener Chat ist eine zusätzliche Funktionsentscheidung; erst nach Daten-/Betriebsfreigabe. Dialogtexte und Darstellung noch freizugeben. Die vorhandenen Grenzen nicht erneut als neue Leistung verkaufen.

## AP-007.06 – Sprachassistenten

Datei: `homepage/detail_sprachassistenten.html`; `#module`, `#anwendung`, `#moeglich`.

**Ist:** Anrufannahme, Textumwandlung, Rückfragen, Antwort, Aktion und menschliche Übergabe vorhanden. Keine Audioeinbindung; im versionierten Website-Assetbestand kein MP3/WAV/OGG/M4A-Hörbeispiel gefunden.

**Vorschlag:** Freigegebenes Gespräch mit sichtbarem Transkript und strukturierter Ergebnisansicht einbinden: Anlass, erfasste Angaben, offene Punkte, nächste Zuständigkeit. Keine automatische Wiedergabe. Fehlender Input: Nutzungsrechte, Audiodatei, Gesprächsfreigabe und zugehöriger Ergebnisdatensatz. Weder eine neue Stimme kostenpflichtig erzeugen noch eine reale Terminbuchung auslösen.

## AP-007.07 – KI-Automationen

Datei: `homepage/detail_automationen.html`; `#gruppe-buero`, `#gruppe-baustelle`, `#gruppe-personal`, `#gruppe-betreuung`, `#gruppe-marketing`.

**Ist:** 25 Bausteine und fünf Bereiche mit 6/5/3/6/5 Bausteinen sind vorhanden. Viele Beschreibungen nennen bereits Eingabe und Ergebnis, etwa Sprachnachricht → Regiebericht oder Stammdatenprüfung → Materialbuchung. Es handelt sich bislang um Leistungsbeschreibungen, nicht um 25 nachgewiesene Produktdemos.

**Differenz:** Keine gleichmäßig belegte Input-/Verarbeitungs-/Ergebnisdarstellung und keine technische Verfügbarkeitsmatrix pro Baustein. Aussagen wie „fehlerfrei“, „rechtssicheres“ Protokoll und medizinische Funktionen sind keine im Website-Quelltext überprüfbaren Leistungsnachweise. Nicht-medizinische Grenzen des Betreuungspakets müssen hiervon unterscheidbar bleiben.

**Vorschlag:** Für alle 25 bestehenden Einträge denselben redaktionellen Nachweisdatensatz vorbereiten: vorhandener Titel; tatsächliche Aufgabe; erlaubter Input; Verarbeitung; ausgegebenes Artefakt; Freigabe/Ausnahme; Betriebsstatus. Keine zusätzliche Automation hinzufügen. Technische Verfügbarkeit pro Eintrag durch das zuständige Produktprojekt belegen. Unbestätigte Garantien zur Entscheidung vorlegen, nicht still ersetzen.

## AP-007.08 – KI-Sicherheit

Datei: `homepage/detail_ki-sicherheit.html`; Hero, `#leistungsumfang`, `#module`, `#moeglich`.

**Ist:** Rollenmodell, Datenfreigabe, Zugriffssteuerung, Qualitätsprüfung, Eskalation und Überwachung vorhanden.

**Differenz:** Keine konkrete Datenfluss-/Systemgrenzenansicht oder ausgefüllte Rollen-/Rechtematrix. Die Hero-Zeile nennt „Rechtssicherheit“; eine ausdrückliche Abgrenzung zur Rechtsberatung wurde im geprüften Seiteninhalt nicht gefunden.

**Vorschlag:** Einen bestätigten technischen Beispielfall mit Datenquelle, Verarbeitung, externer Dienstgrenze, erlaubter Aktion und Freigabestelle darstellen. Rollen-/Rechtematrix aus der tatsächlichen Implementierung ableiten. Abgrenzungssatz zur Freigabe: „Nurovelle unterstützt bei technischen Sicherheitsmaßnahmen und Kontrollprozessen. Eine rechtliche Bewertung oder Rechtsberatung ist nicht Bestandteil dieser Leistung.“ Keine Compliance-Garantie ergänzen; vorhandene Rechtssicherheits-Aussage gesondert entscheiden lassen.

## AP-007.09 – KI-Workflows

Datei: `homepage/detail_workflows.html`; `#module`, `#prompts`, `#moeglich`.

**Ist:** Zehn Module, Freigaben, Ausnahmebehandlung und Monitoring sowie eine eigene Prompt-Engineering-Erklärung sind umgesetzt. Eine Vorher-/Nachher-Gegenüberstellung existiert bereits als allgemeine Ergebnispaarung.

**Differenz:** Kein einzelner vollständiger Vorgang mit denselben Daten vor und nach der Automatisierung, konkreten Systemnamen und sichtbarem Ergebnis.

**Vorschlag:** Ein freigegebenes Beispiel neben die vorhandene Gegenüberstellung setzen: dieselbe Anfrage manuell über mehrere Eingaben/Übergaben und automatisiert mit Validierung, Freigabe, Übergabe und Ergebnis. Anzahl manueller Schritte nur aus einem tatsächlichen Durchlauf ermitteln. Kein neues allgemeines Ablaufdiagramm zusätzlich zu den zehn Modulen erfinden.

## AP-007.10 – Prompt Engineering

Datei: `homepage/detail_prompt-engineering.html`; `#module`, `#fallbeispiel`.

**Ist:** Rolle, Kontext, Format, Qualitätsregeln, Variantenprüfung und Dokumentation sind bereits vorhanden; die Leistung wird nicht auf einzelne Prompts reduziert. Ein zahlenreiches Fallbeispiel verlinkt auf die vorhandene modellhafte Case Study.

**Differenz:** Kein konkretes Ausgangsdokument mit dessen geprüfter Ausgabe eingebunden. Die Kundenprojekt-Bezeichnung widerspricht der PDF-Quelle, siehe Priorität 1.

**Vorschlag:** Nach Kennzeichnungskorrektur ein freigegebenes Dokumentpaar zeigen: Eingabedaten, Ausgabeanforderungen, Ergebnis und nachvollziehbare Qualitätsprüfung. Fehlende Angaben müssen als fehlend erscheinen. Keine neuen Modellwerte oder Erfolgszahlen erzeugen. Die bestehenden acht Module erhalten.

## AP-007.11 – Datenabgleich

Datei: `homepage/detail_datenabgleich.html`; `#module`, `#moeglich`, `#fallbeispiel`.

**Ist:** Zehn Verarbeitungsmodule, zahlreiche Datenquellen und Abweichungsübergabe beschrieben; vorhandenes Belegverarbeitungsbeispiel mit PDF-Link.

**Differenz:** Keine konkreten Eingabetabellen/-belege, Feldabweichungen und zugehörige bereinigte Ergebnisansicht. Die Quellenbezeichnung des bestehenden Szenarios ist zu korrigieren, siehe Priorität 1.

**Vorschlag:** Ein freigegebenes Vorher-/Nachher-Datenpaar mit Herkunft, Abgleichregel, markierter Abweichung und Ergebnis verwenden. Nicht eindeutige Treffer zur menschlichen Prüfung zeigen. Keine echten personenbezogenen Belege oder erfundenen Mandantenresultate veröffentlichen. Das vorhandene Zahlenbeispiel ersetzt keinen realen Ergebnisdatensatz.

## AP-007.12 – KI-Software

Datei: `homepage/detail_ki-software.html`; `#leistungsumfang`, `#module`, `#moeglich`.

**Ist:** Architektur, Prototyp, Schnittstellen, API, MCP, Rollen und Betrieb bereits ausführlich beschrieben. Individuelle Entwicklung bei Lücken der Standardsoftware ist im Definitionstext abgegrenzt.

**Differenz:** Keine erkennbare tatsächliche Produktoberfläche mit Aufgaben-/Freigabe-/Ergebnisansicht. Architektur und Datenflüsse bleiben abstrakt.

**Vorschlag:** Eine freigegebene vorhandene Anwendung mit beschrifteter Oberfläche und einer daraus belegten Komponenten-/Datenflussdarstellung zeigen. Das Produkt nennen, dessen tatsächlich sichtbare Funktion erklären und die Grenze zur Standard-Paketkonfiguration benennen. Keine Oberfläche als Kundenprodukt ausgeben, wenn es nur eine technische Testmaske ist. Fehlender Input: konkretes Produkt, freigegebener Screenshot und bestätigte Integrationsliste.

## AP-007.13 – SEO

Datei: `homepage/detail_seo.html`; `#hero`, `#leistungsumfang`, `#module`, vorhandenes `#nv-seo-inline-frame`.

**Ist:** Eigenständige SEO-Seite, zehn Module, zehn aufklappbare Themen und echte SEO-Toolbox-Einbindung `https://seo.nurovelle.de/toolbox/embed?inline=1`. Technische Prüfung und laufendes Monitoring sind bereits beschrieben. Das kürzlich freigegebene Layout und die grauen Themenköpfe bleiben maßgeblich.

**Differenz:** Kein beispielhaft sichtbarer Audit-Befund mit konkreter Folgemaßnahme im Hauptinhalt; vorhandene Aussagen erklären überwiegend das Vorgehen.

**Vorschlag:** Nach AP-001 ein zeitlich gekennzeichnetes Beispiel aus dem tatsächlichen Nurovelle-Audit zeigen: URL, beobachteter Befund, Nachweis, vorgeschlagene Maßnahme, aktueller Status. Die bisherigen Werte nur als Fünf-Seiten-Stichprobe ausweisen. Keine Ranking-/Umsatzsteigerung behaupten. Vor Veröffentlichung des OpenSEO-Berichts Zugang und Freigabe prüfen; den privaten Audit-Link nicht als öffentlichen Download einsetzen. Bestehende Toolbox, zehn Module und FAQ nicht nochmals neu implementieren.

## AP-007.14 – Warum Nurovelle

Datei: `homepage/detail_warum-nurovelle.html`; `#projektablauf`, `#leistungsumfang`, `#nutzen`.

**Ist:** Prozessorientierung, passende Technologie, bestehende Systeme und menschliche Kontrolle bilden bereits den Kern. Acht Arbeitsschritte und sechs Umsetzungsgrundsätze existieren.

**Differenz:** Kein konkretes, veröffentlichbares Projektartefakt als Nachweis für die behauptete Arbeitsweise; Wartbarkeit und Weiterentwicklung werden weniger konkret als Analyse und Umsetzung.

**Vorschlag:** Einen belegten Übergabenachweis ergänzen: freigegebene Prozessaufnahme, Rechte-/Freigabemodell, dokumentiertes Ergebnis und Wartungs-/Erweiterungsweg. Keine unbelegten Erfahrungsjahre, Kundenlogos oder Erfolgskennzahlen hinzufügen. Die modellhafte Case Study nicht als Kundenreferenz verwenden.

## AP-007.15 – Automatisierungspakete

Dateien: `homepage/paket-betreuung.html`, `homepage/paket-handwerk.html`, `homepage/paket-buero.html`; jeweils `#module`, `#moeglich`, `#datenschutz`, `#preis` sowie Homepage `#pakete`.

| Paket | Bereits vorhanden | Tatsächliche Differenz / Vorschlag |
|---|---|---|
| Betreuung | Vier konkrete Funktionen, WhatsApp-Sprachnachricht → Bericht, Bestätigung durch Leitung, Löschung der Aufnahme, Einwilligung für Angehörigennachrichten, eigener Server. | Einen freigegebenen Vorgang vom Eingang über Berichtsentwurf und Freigabe bis zur Angehörigennachricht/Abrechnung zeigen. Datenweg über den Kommunikationsanbieter ausdrücklich vom lokalen Verarbeitungsweg unterscheiden; vorhandene Aussage „Inhalte verlassen Ihre Umgebung nicht“ anhand realer Architektur prüfen, nicht ungeprüft erweitern. |
| Handwerk | Vier Funktionen; Entwurf aus Sprache, Artikelstammprüfung, Abnahmekontrolle, PDF-Protokoll und rechnerische Prüffristen. Unbekanntes Material wird laut Text nicht gebucht. | Einen tatsächlichen Regieberichts-/Materialvorgang oder ein freigegebenes Abnahme-PDF mit Kontrollschritt zeigen. Nicht neue Funktionen erfinden. |
| Büro | Vier Funktionen in derselben Anwendung/Datenbank sind ausdrücklich beschrieben. FAQ begrenzt Bewertungen auf Anfragen und Wissensantworten auf gepflegte Inhalte. | Ein Screenshot der tatsächlich gemeinsamen Oberfläche und ein vollständiger Vorgang genügen; keine neue Produktoberfläche bauen. Abweichung „Onboarding-Unterlagen erstellen“ auf der Homepage gegenüber Vollständigkeits-/Checklistenprüfung auf der Paketseite fachlich bestätigen lassen. |

**Preise bereits vorhanden:** Betreuung/Handwerk je 799 € Einrichtung, Büro 399 €, jeweils 69 € monatlicher Servicevertrag; Zusatzpaket 349 € / 39 € monatlich; 12 Monate Mindestlaufzeit, danach monatlich kündbar; netto zzgl. 19 % MwSt.; Einführung bis 31.12.2026. Keine Preise oder Bedingungen geändert. Widersprüche im Vergleich und fehlerhafte Preis-CTAs siehe Prioritäten 2/3. Ohne Produktlauf keine Aussage, dass alle beschriebenen Funktionen produktiv nachgewiesen sind.

## AP-007.16 – Kostenlose Potenzialanalyse

Datei: `homepage/analyse.html`, `#analyse-formular`; zusätzlich `homepage/index.html`, `#potenzialanalyse`, Formular `#nvAnaForm`.

**Ist:** Analyseseite hat vier Fieldsets: Kontaktdaten, Unternehmen, Prozess, Einwilligungen. Damit gibt es sinnvolle Gruppierung, aber weder einen dreistufigen Wizard noch die vorgeschlagene Reihenfolge Ausgangslage → Potenzial → Kontakt. Pflichtfeldkennzeichnung, Inline-Fehler, Zeichenzähler und Honeypot existieren. Homepage nutzt ein separates kompaktes Einstiegsformular mit Session-Storage-Übergabe; die Analyseseite kann daraus automatisch den bestehenden Analyseablauf starten.

**Vorschlag zur Freigabe:** Zunächst nur die vorhandenen Gruppen in Ausgangslage → Potenzial → Kontakt/Einwilligungen ordnen, ohne neue Pflichtfelder. Ein Mehrschritt-Wizard ist eine zusätzliche Interaktionsentscheidung und nicht bereits freigegeben. Vor Umsetzung ausdrücklich entscheiden, ob auch der kompakte Homepage-Einstieg geändert werden soll. Feldnamen, Session-Storage-Schlüssel `nurovelle-analyse-uebergabe`, API-Payload, Consent, Honeypot, paralleler Startschutz und Success-/Error-Verhalten erhalten. Die Umstellung erst mit vollständiger lokaler Übergabe-/Fehlerprüfung durchführen; keine neuen Produktionsleads für den Vergleich.

## AP-007.17 – Tiefgehende Potenzialanalyse

Datei: `homepage/potenzialanalyse-deep.html`; `#leistungsumfang`, `#moeglich`, `#nutzen`, `#preis`, `#faq`.

**Ist:** Die verlangte Abgrenzung ist bereits ausführlich umgesetzt: ROI je Prozess, Lösungsarchitektur, Schnittstellenplanung, Roadmap, Workshop, HTML-/PDF-Report und Implementierungsleitfaden. Kostenlose Ersteinschätzung ist als üblicher Einstieg verlinkt. 555 € netto Einführungspreis und 699 € Listenpreis sowie Scope-Festlegung sind vorhanden.

**Differenz:** Kein freigegebener Musterbericht mit allen zugesagten Deep-Liefergegenständen eingebunden. `output/pdf/analysedokument-test-2026-12-03.pdf` existiert, trägt aber „Nurovelle Formularpruefung“ und eine konkrete Analyse-ID. Er ist ein funktionaler Testreport, kein Nachweis eines vollständigen Deep-Projekts mit Workshop, Architektur und Schnittstellenplan.

**Vorschlag:** Tatsächlich vorhandene Berichtsteile als ausdrücklich gekennzeichnetes Muster prüfen und erst nach Veröffentlichungserlaubnis zeigen. Keine Testidentität/Analyse-ID automatisch veröffentlichen; keine fehlenden Deep-Artefakte hinzuerfinden. Fehlende Architektur-/Workshop-/Roadmap-Unterlagen separat vom schon vorhandenen Report inventarisieren. Die Abgrenzung nicht neu schreiben, wenn nur das Ergebnisbeispiel fehlt.

## AP-007.18 – Nurovelle Toolbox

Betroffene bestehende Dateien: Header und `homepage/index.html`, `homepage/detail_seo.html`. Neue Übersichtsseite: Dateiname und URL noch nicht freigegeben.

**Ist:** Drei Homepage-SEO-Callouts und direkter Navigationseintrag „SEO Toolbox“ führen zur vorhandenen SEO-Seite; dort ist die SEO-Toolbox eingebunden. Daneben existiert das separate Repository `d4sd1ng/nurovelle-toolbox`, lokal zuletzt gelesen bei `1be7e04`. Dessen README nennt neun Module und eine technische JSON-Testoberfläche. Aktuelle Checklisten-Fortschritte sind dokumentiert, aber kein daraus abgeleitetes öffentlich freigegebenes Gesamtprodukt. Die bestehende Automation Suite, SEO Toolbox und Potenzialanalyse werden im README ausdrücklich getrennt gehalten.

**Vorschlag:** Eine genehmigte Übersichtsseite mit den Feldern Toolname, Aufgabe, Eingabe, Ergebnis, bestätigter Verfügbarkeitsstatus und realer Ziel-URL erstellen. SEO-Toolbox als vorhandenen eigenen Einstieg übernehmen. Neun lokale Modulnamen dürfen als Inventar erscheinen, nicht automatisch als öffentlich nutzbar: Angebotsgenerator, Dokumentenanalyse, Checklisten-Generator, Wissensassistent, Lead-Qualifizierung, Reklamationsassistent, Automatisierungsrechner, Prozesskostenrechner, Automatisierungsberater. Für jedes Tool fehlen hier bestätigte öffentliche URL, Produktfreigabe und veröffentlichbare Oberfläche. Keine leeren „Jetzt nutzen“-Links oder stillen Weiterleitungen erfinden. Das separate Repository bleibt technisch getrennt; kein Codeimport in die Homepage.

## AP-007.19 – Einheitliches Detailseitenkonzept

**Ist:** Die meisten Leistungsseiten haben bereits Definition, Ausgangslage, Umfang, Module, Anwendung, Ergebnis, Nutzen, CTA und FAQ. Unterschiede sind beabsichtigte und freigegebene Weiterentwicklungen: Chatbots/Datenabgleich besitzen eigene Inhaltsdarstellungen; SEO hat neue Mediensektionen und aufklappbare Themen; die Analyse hat eine eigene Formularstrecke. Die Roadmap-Vorschau ist ein separater Stand.

**Vorschlag:** Ein gemeinsames Prüfschema verwenden, ohne die Seiten pauschal neu zu rendern: Nutzen-Hero → Definition → Ausgangslage → Leistungsumfang → Anwendungsfall → belegtes Arbeitsergebnis → Nutzen → FAQ/CTA. Bestehende IDs und freigegebene Anordnungen haben Vorrang. Pro Seite nur die konkret fehlende Ergebnisdarstellung ergänzen; keine bestehende Sektion ohne gesonderte Freigabe verschieben oder entfernen.

Die zusätzliche Seite `homepage/detail_prozessautomatisierung.html` bleibt erhalten. Ihr vorhandenes Elektroinstallations-Szenario in `#fallbeispiel` ist in denselben Quellenkonflikt wie Datenabgleich und Prompt Engineering einbezogen. Neun Branchenseiten, Rechtstextseiten und die Download-Landingpage gehören nicht zur vorgeschlagenen Vereinheitlichung der Leistungsdetailseiten.

## Inventar fehlender beziehungsweise noch nicht freigegebener Belege

| Ergebnis / Asset | Vorhandener überprüfter Kandidat | Fehlender Nachweis / Freigabe |
|---|---|---|
| Roadmap-Fallbeispiel | Nutzertext vom 07.12.2026 vollständig unter `AP-007-roadmap-fallbeispiel.md`; Hero-Grafik und bestehende Roadmap-Texte | Kennzeichnung Beispiel/echte Messung, Zielerreichung und Vergleichszeiträume klären; Einbau und tatsächliche Referenzfreigabe offen. |
| Agentendurchlauf | Acht Prozessmodule | Ein-/Ausgabe, tatsächlich eingesetzte Werkzeuge, Freigabeprotokoll. |
| Chatbot-Demo | Dialogbeschreibung | Freigegebene Wissensquelle und Dialoge; Demo-Kennzeichnung; ggf. Betriebs-/Datenschutzfreigabe. |
| Hörbeispiel | Kein Audioasset im versionierten Website-Bestand | Datei, Rechte, Transkript, strukturiertes Ergebnis. |
| 25 Automationen | Vollständige fünf Gruppen und 25 Texte | Status-/Nachweismatrix je Baustein; keine 25 unbewiesenen Live-Demos behaupten. |
| Sicherheit | Module für Rollen, Daten, Kontrolle | Tatsächlicher Datenfluss und überprüfbare Rechtematrix. |
| Workflow | Zehn Module und abstrakte Ergebnispaarungen | Ein vollständiger tatsächlicher Vorgang vor/nach der Automatisierung. |
| Prompt/Datenabgleich | Drei modellhafte PDF-Szenarien | Korrekte Kennzeichnung; konkretes freigegebenes Dokument-/Datenpaar. |
| Software/Pakete | Funktionsbeschreibungen und Hero-Grafiken | Reale anonymisierte Oberflächen, Ergebnis-PDFs und Produktfreigabe. |
| SEO-Audit | Bestehende OpenSEO-Referenz und aktuelle Messungen in Arbeit | Öffentliche Beispielauswahl und Veröffentlichungsfreigabe; kein privater Link als Download. |
| Deep-Musterbericht | Markierter Formularprüfungs-Report unter `output/pdf/` | Eignung für Veröffentlichung und alle zusätzlich zugesagten Deep-Artefakte. |
| Toolbox | Separates Repository und eingebundene SEO-Toolbox | Pro Tool realer öffentlicher Einstieg, Statusfreigabe, produktgerechte Oberfläche. |

## Conversion-Funnel und Redundanzen

Der vorhandene Weg ist Leistung/Paket → kostenlose Analyse oder Kontakt/Calendly → Fragen/Analyse → Report → bestehende Lead-/Nurturing-Kette. Homepage-Formular und Analyseseite sind miteinander verbunden; sie sind keine unabhängig ersetzbaren Einzelformulare. Analytics und Consent wurden im konsolidierten Stand umgesetzt und bleiben Teil der Abnahme.

Zu prüfen, nicht als gemessener Conversionverlust auszugeben: viele wiederholte CTA-Paare; mehrfaches „Klare Entscheidungsgrundlage“ in Detailseiten; Überschneidungen zwischen Roadmap, Analyse und Deep; drei SEO-Callouts; gleichzeitig abstrakte Modul- und Ergebnislisten. Vorschlag: konkrete Beispiele an vorhandene Module anschließen und vergleichbare Angebotsgrenzen erklären, bevor komplette Texte gekürzt werden. Keine Kürzung oder Entfernung ohne Wortlaut-/Strukturfreigabe.

## Durchgeführte Änderungen und Prüfung

- Neu: diese Ist-Soll- und Freigabevorlage. Ausgeführt: statische Inhalts-/Strukturprüfung aller hier benannten Haupt-, Leistungs- und Paketseiten; Nachweisabgleich mit der vorhandenen Case-Study-PDF; lesende Toolbox-Inventur.
- Nicht geändert: sämtliche HTML-/CSS-/JS-Dateien, Assets, Preise, Texte, Formulare, Consent, Analytics, API-/PDF-/Lead-Logik.
- Messwerte: keine neue strategische Conversionwirkung ermittelt. Laufende Lighthouse-Baseline ist ein eigenes Arbeitspaket und keine AP-007-Abnahme.
- Für diese Dokumentationsänderung keine neue Formularabgabe, Terminbuchung, Zahlung oder Produktionsanalyse ausgelöst.
- Abnahme der Implementierung: offen. Der Dokumentations-PR ist keine Freigabe zur Umsetzung der enthaltenen Vorschläge.

## Konkrete Freigabepunkte

1. Quellenkennzeichnung der drei Modell-Szenarien und die drei fehlerhaften Paket-CTAs wie oben vorgeschlagen korrigieren.
2. Vertrags-/Garantie-/Supportaussagen fachlich bestätigen und den Vergleich präzisieren; keine Preise ändern.
3. Neue Hero-H1 und vollständige Startseitenreihenfolge einschließlich der zu erhaltenden Kontakt-/Download-/FAQ-/Warum-Bereiche festlegen.
4. Leistungsgruppen samt Umgang mit Grundlagen-, Analyse- und Unternehmensseiten bestätigen; Navigationsumfang entscheiden.
5. Je Demo ein reales freigegebenes Artefakt bestimmen; bis dahin keine Ergebnisse oder Kundenreferenzen erfinden.
6. Analyse nur umgruppieren oder als Wizard umbauen; Umfang des Homepage-Einstiegs explizit festlegen.
7. Toolbox-Zielseite, reale Tool-URLs und Verfügbarkeitsstatus freigeben.

Die ersten beiden Punkte sind inhaltlich unabhängig vom größeren Homepage-Umbau reviewbar. Bis zur Freigabe bleibt die Website unverändert.
