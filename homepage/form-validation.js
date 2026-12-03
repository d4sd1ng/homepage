// Form Validation for Potenzialanalyse form
(() => {
  const form = document.getElementById("nurovelle-analysis-form");
  if (!form) return;

  // Validation rules
  const validators = {
    vorname: (value) => value.trim().length >= 2 && /^[a-zA-Z\s'-]+$/.test(value.trim()),
    nachname: (value) => value.trim().length >= 2 && /^[a-zA-Z\s'-]+$/.test(value.trim()),
    email: (value) => /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(value.trim()),
    unternehmen: (value) => value.trim().length >= 2,
    branche: (value) => value !== "",
    zeitaufwand: (value) => value !== "",
    datenlage: (value) => value !== "",
    herausforderung: (value) => value.trim().length >= 20,
    privacy_consent: (value) => value === "yes"
  };

  const errorMessages = {
    vorname: "Vorname fehlt. Bitte geben Sie Ihren Vornamen ein (mind. 2 Buchstaben).",
    nachname: "Nachname fehlt. Bitte geben Sie Ihren Nachnamen ein (mind. 2 Buchstaben).",
    email: "Ungültige E-Mail. Format: name@firma.de — bitte prüfen Sie die Schreibweise.",
    unternehmen: "Firmenname fehlt. Wie heißt Ihr Unternehmen / Ihre Organisation?",
    branche: "Branche nicht gewählt. Bitte wählen Sie Ihre Branche aus der Liste.",
    zeitaufwand: "Zeitaufwand nicht gewählt. Wie viele Stunden/Woche fallen für den Prozess an?",
    datenlage: "Datenquelle nicht gewählt. Wo liegen die Daten? (E-Mails, Tabellen, CRM, …)",
    herausforderung: "Prozessbeschreibung zu kurz. Beschreiben Sie kurz: Was soll automatisiert werden? (mind. 20 Zeichen)",
    privacy_consent: "Datenschutz nicht akzeptiert. Sie müssen der Verarbeitung zustimmen, um die Analyse zu erstellen."
  };

  function validateField(name) {
    const input = form.querySelector(`[name="${name}"]`);
    if (!input) return;
    
    let valid = true;
    if (validators[name]) {
      const value = input.value.trim();
      valid = validators[name](value);
    }
    
    const field = input.closest('.form-field') || input.parentElement;
    const errorEl = document.getElementById(`${name}-error`);
    
    if (!valid && input.required) {
      field?.classList.add('form-field--error');
      if (errorEl) errorEl.textContent = errorMessages[name] || "Bitte korrigieren Sie das Feld.";
    } else {
      field?.classList.remove('form-field--error');
      if (errorEl) errorEl.textContent = "";
    }
  }

  // Add event listeners for blur (validate once) and input (clear error)
  form.querySelectorAll('input, select, textarea').forEach(el => {
    if (el.name) {
      el.addEventListener('blur', () => validateField(el.name));
      el.addEventListener('input', () => {
        if (el.name === 'herausforderung' && el.value.trim().length >= 20) {
          const errorEl = document.getElementById('herausforderung-error');
          if (errorEl) errorEl.textContent = "";
        }
      });
    }
  });

  // Character counter for textarea
  const textarea = form.querySelector('[name="herausforderung"]');
  if (textarea) {
    textarea.addEventListener('input', () => {
      const count = document.getElementById('herausforderung-count');
      if (count) count.textContent = textarea.value.length;
    });
  }

  // Submit validation
  form.addEventListener('submit', (e) => {
    let allValid = true;
    const requiredFields = ['vorname', 'nachname', 'email', 'unternehmen', 'branche', 'zeitaufwand', 'datenlage', 'herausforderung', 'privacy_consent'];
    
    requiredFields.forEach(name => {
      const input = form.querySelector(`[name="${name}"]`);
      if (input) validateField(name);
      if (!validators[name] || validators[name](input.value.trim())) {
        // ok
      } else {
        allValid = false;
      }
    });
    
    if (!allValid) {
      e.preventDefault();
      // Focus first invalid field
      const firstError = form.querySelector('.form-field--error input, .form-field--error select, .form-field--error textarea');
      if (firstError) firstError.focus();
      return;
    }
    
    // Form valid - let it submit
  });
})();
