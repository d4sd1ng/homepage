"""Apply only the analytics includes, verified form hooks and related notices."""
import argparse
import os
from pathlib import Path
import re


def once(text, old, new):
    if new in text:
        return text
    if text.count(old) != 1:
        raise RuntimeError(f"Expected exactly one analytics insertion point: {old[:80]}")
    return text.replace(old, new, 1)


def integrate(root):
    changes = {}
    pages = [p for p in sorted(root.glob("*.html")) if not p.name.startswith("preview-")]
    pages += sorted((root / "detailseiten").rglob("*.html"))
    for path in pages:
        text = path.read_text()
        original = text
        prefix = os.path.relpath(root, path.parent).replace(os.sep, "/")
        prefix = "" if prefix == "." else prefix + "/"
        includes = (f'<link rel="stylesheet" href="{prefix}analytics-consent.css" />\n'
                    f'<script src="{prefix}analytics-config.js" defer></script>\n'
                    f'<script src="{prefix}engagement.js" defer></script>\n'
                    f'<script src="{prefix}analytics-consent.js" defer></script>\n')
        text = once(text, "</head>", includes + "</head>")
        if path.name == "index.html":
            old = '      window.location.href = "analyse.html#analyse-formular";'
            text = once(text, old, '      window.NurovelleEngagement?.formOutcome(form, "handoff");\n' + old)
        if path.name == "analyse.html":
            old = "  const formState = getFormState(form);"
            text = once(text, old, "  window.NurovelleEngagement?.attempt(form);\n" + old)
            old = "    setResultState({\n      title: 'Analyse gestartet und Report erzeugt.',"
            text = once(text, old, "    window.NurovelleEngagement?.formOutcome(form, leadSaved ? 'success' : 'error');\n" + old)
            old = "    setResultState({\n      title: 'Analyse konnte nicht abgeschlossen werden.',"
            text = once(text, old, "    window.NurovelleEngagement?.formOutcome(form, 'error');\n" + old)
        if path.name == "datenschutz.html":
            replacement = ('<article class="panel" id="cookies"><h2>7. Cookies und ähnliche Technologien</h2>'
                '<p>Die freiwillige Nutzungsstatistik mit selbst gehostetem Umami wird erst nach Ihrer Zustimmung aktiviert. '
                'Sie erfasst Seitenaufrufe, Herkunftsdomains, Geräte- und Browserinformationen, aktive Nutzungszeit, Scrolltiefe, '
                'erreichte Inhaltsbereiche, Leistungs-, Kontakt- und Downloadklicks sowie Formularstarts, Absendungen, Abbrüche '
                'und bestätigte Anfragen. Namen, E-Mail-Adressen, Telefonnummern und sonstige Formulareingaben werden nicht '
                'an die Statistik übermittelt. URL-Parameter und URL-Fragmente werden nicht übertragen.</p>'
                '<p>Zur Wiedererkennung wird nach Zustimmung eine zufällige Browserkennung im lokalen Browserspeicher '
                'gespeichert. Die Einwilligungsauswahl wird getrennt davon gespeichert. Beide Speicherungen gelten höchstens '
                '180 Tage. Ein neuer Besuch beginnt nach mindestens 30 Minuten ohne Aktivität. Eine Wiedererkennung ist '
                'auf denselben Browser beschränkt und endet beim Löschen der Kennung oder beim Widerruf.</p>'
                '<p>Die Verarbeitung der freiwilligen Statistik erfolgt auf Grundlage Ihrer Einwilligung nach Art. 6 Abs. 1 '
                'lit. a DSGVO und § 25 Abs. 1 TDDDG. Umami läuft auf unserem bestehenden Server bei Hetzner. Die IP-Adresse '
                'wird zur technischen Übertragung und Verarbeitung verwendet, jedoch nicht als IP-Adresse in der '
                'Analytics-Datenbank gespeichert. Die Statistikdaten werden nach 180 Tagen gelöscht; tägliche '
                'Datenbanksicherungen werden höchstens sieben Tage aufbewahrt.</p>'
                '<p>Sie können ablehnen oder Ihre Zustimmung jederzeit über „Statistik-Einstellungen“ im Footer widerrufen. '
                'Dann endet die weitere Erfassung und die Browserkennung wird entfernt. Bereits erfasste Statistikdaten '
                'werden durch den Widerruf nicht automatisch gelöscht. Die Website und das Anfrageformular bleiben ohne '
                'Statistik nutzbar. Weitere Informationen stehen im <a href="cookie-hinweis.html">Cookie-Hinweis</a>.</p></article>')
            text = re.sub(r'<article class="panel" id="cookies">.*?</article>', lambda _: replacement, text, count=1, flags=re.S)
            text = text.replace("Stand dieser Datenschutzerklärung: 16. August 2026", "Stand dieser Datenschutzerklärung: 3. Dezember 2026")
        if path.name == "cookie-hinweis.html":
            old = "Aktueller Projektstand: Es sind keine Analyse-, Statistik-, Marketing- oder Retargeting-Cookies aktiv eingebunden."
            new = ('Für die freiwillige Umami-Statistik werden nach Zustimmung die zufällige Browserkennung '
                   '<code>nv-statistics-visitor</code> und die Einwilligungsauswahl <code>nv-statistics-consent</code> '
                   'im lokalen Browserspeicher verwendet. Es handelt sich nicht um Cookies. Die Einwilligungsauswahl '
                   'wird auch bei Ablehnung gespeichert, damit Ihre Entscheidung berücksichtigt wird. Die Speicherdauer '
                   'beträgt höchstens 180 Tage. Ohne Zustimmung erfolgen keine Analytics-Anfragen und es wird keine '
                   'Statistikkennung gespeichert. Es werden durch diese Statistik keine Marketing- oder Retargeting-Cookies gesetzt.')
            text = once(text, old, new)
            old = "Soweit eine Einwilligung erforderlich ist, kann sie über ein Cookie-Banner oder eine Cookie-Einstellung erteilt und widerrufen werden. Ohne Einwilligung werden nicht erforderliche Cookies nicht gesetzt."
            new = ('Sie können im Statistikdialog zustimmen oder ablehnen. Über „Statistik-Einstellungen“ im Footer '
                   'können Sie den Dialog jederzeit erneut öffnen und die Zustimmung widerrufen. Beim Widerruf werden '
                   'weitere Analytics-Anfragen unterbunden und die Browserkennung entfernt. Ihre Formular-Einwilligung '
                   'ist davon unabhängig. Details stehen in der <a href="datenschutz.html#cookies">Datenschutzerklärung</a>.')
            text = once(text, old, new)
            text = text.replace("Stand: 2026-06-01", "Stand: 2026-12-03")
        if text != original:
            changes[path] = text
    # Validate every insertion before writing any file.
    for path, text in changes.items():
        if text.count("analytics-consent.js") != 1 or text.count("</body>") != 1:
            raise RuntimeError(f"Unexpected HTML structure: {path}")
    for path, text in changes.items():
        path.write_text(text)
    print(f"Analytics integration applied to {len(changes)} pages")


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--root", type=Path, default=Path(__file__).resolve().parents[2] / "homepage")
    integrate(parser.parse_args().root)
