"""Repair the existing analysis form without replacing its page layout."""
import argparse
from pathlib import Path
import re

PREFILL = """function prefillFromQuery(form) {
  const params = new URLSearchParams(window.location.search);
  let transferred = false;
  try {
    const raw = sessionStorage.getItem('nurovelle-analyse-uebergabe');
    if (raw) {
      const values = JSON.parse(raw);
      if (!values || typeof values !== 'object' || Array.isArray(values)) {
        throw new Error('Invalid form transfer');
      }
      for (const [key, value] of Object.entries(values)) {
        if (typeof value === 'string') params.set(key, value);
      }
      sessionStorage.removeItem('nurovelle-analyse-uebergabe');
      transferred = true;
    }
  } catch (error) {
    setAnalysisStatus('Die gespeicherten Formularangaben konnten nicht übernommen werden. Bitte prüfen Sie Ihre Angaben.');
  }
  if (!params.size) return { prefilled: false, transferred: false };
  for (const [key, value] of params.entries()) {
    const field = form.elements.namedItem(key);
    if (!field) continue;
    if (field.type === 'checkbox') {
      field.checked = value === 'yes' || value === 'true' || value === 'on';
    } else if ('value' in field) {
      field.value = value;
    }
    field.dispatchEvent(new Event('input', { bubbles: true }));
    field.dispatchEvent(new Event('change', { bubbles: true }));
  }
  return { prefilled: true, transferred };
}
"""

AUTOSTART = """  if (prefill.prefilled && hasRequiredFormData(analysisForm)) {
    if (prefill.transferred) {
      window.setTimeout(() => startAnalysis(analysisForm), 250);
    } else {
      const signature = window.location.search;
      let shouldStart = false;
      try {
        shouldStart = sessionStorage.getItem('nurovelle-analysis-autostart') !== signature;
        if (shouldStart) sessionStorage.setItem('nurovelle-analysis-autostart', signature);
      } catch (error) {
        shouldStart = false;
        setAnalysisStatus('Bitte starten Sie die Analyse über die Schaltfläche.');
      }
      if (shouldStart) window.setTimeout(() => startAnalysis(analysisForm), 250);
    }
  }
"""


def repair(path):
    text = path.read_text()
    original = text
    text = text.replace("const analysisSubmit = document.querySelector('#nurovelle-analysis-submit');",
                        "const analysisSubmit = analysisForm?.querySelector('[type=\"submit\"]');\nlet analysisInFlight = false;")
    if PREFILL not in text:
        text, count = re.subn(r"function prefillFromQuery\(form\) \{.*?\n\}\n(?=\nfunction hasRequiredFormData)",
                             lambda _: PREFILL, text, count=1, flags=re.S)
        if count != 1:
            raise RuntimeError('Existing prefill function not found')
    text = text.replace("  if (!form.reportValidity()) return;", "  if (analysisInFlight || !form.reportValidity()) return;")
    if "  analysisInFlight = true;\n" not in text:
        text = text.replace("  if (analysisSubmit) analysisSubmit.disabled = true;",
                        "  analysisInFlight = true;\n  if (analysisSubmit) analysisSubmit.disabled = true;")
    if "    analysisInFlight = false;\n" not in text:
        text = text.replace("    if (analysisSubmit) analysisSubmit.disabled = false;",
                        "    analysisInFlight = false;\n    if (analysisSubmit) analysisSubmit.disabled = false;")
    text = text.replace("  const wasPrefilled = prefillFromQuery(analysisForm);", "  const prefill = prefillFromQuery(analysisForm);")
    if AUTOSTART not in text:
        text, count = re.subn(r"  if \((?:wasPrefilled|prefill\.prefilled) && hasRequiredFormData\(analysisForm\)\) \{.*?\n  \}\n(?=\}\n</script>)",
                             lambda _: AUTOSTART, text, count=1, flags=re.S)
        if count != 1:
            raise RuntimeError('Existing autostart block not found')
    old_lead = "      await postLeadWithRetry({\n        name:"
    new_lead = ("      await postLeadWithRetry({\n"
                "        analysis_id: analysisId,\n"
                "        result_url: resultUrl,\n"
                "        industry,\n"
                "        source: 'nurovelle_homepage_analysis',\n"
                "        name:")
    if new_lead not in text:
        if text.count(old_lead) != 1:
            raise RuntimeError('Existing lead payload not found')
        text = text.replace(old_lead, new_lead, 1)
    # This is the submit markup already present in the current repository page.
    match = re.search(r'<form\b[^>]*\bid="nurovelle-analysis-form"[^>]*>.*?</form>', text, re.S)
    if not match:
        raise RuntimeError('Existing analysis form not found')
    if not re.search(r'type=["\']submit["\']', match.group()):
        button = ('<div class="form-grid">\n'
                  '  <button class="hero-cta" type="submit" id="analyse-submit">\n'
                  '    <span class="golden-button"><span class="golden-text">Kostenlose Analyse starten</span></span>\n'
                  '  </button>\n</div>\n')
        form = match.group()
        marker = '<div class="analysis-status"'
        if form.count(marker) != 1:
            raise RuntimeError('Existing form status insertion point not found')
        form = form.replace(marker, button + marker, 1)
        text = text[:match.start()] + form + text[match.end():]
    if text != original:
        path.write_text(text)
        print('Repaired:', path)
    else:
        print('Already repaired:', path)


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('path', type=Path)
    repair(parser.parse_args().path)
