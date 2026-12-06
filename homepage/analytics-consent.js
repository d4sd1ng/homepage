(() => {
  "use strict";
  const config = window.NUROVELLE_ANALYTICS_CONFIG;
  if (!config || !config.allowedHosts.includes(location.hostname)) return;
  const scriptBase = new URL(".", document.currentScript.src);
  const consentKey = "nv-statistics-consent";
  const visitorKey = "nv-statistics-visitor";
  const version = 1;
  const lifetime = config.consentDays * 86400000;
  const sessionLength = 30 * 60000;
  let choice = null;
  let visitor = null;
  let cache = null;
  let generation = 0;
  let expiryTimer = 0;
  let priorFocus = null;
  let lastStoredActivity = 0;
  const read = key => {
    try { return JSON.parse(localStorage.getItem(key)); } catch { return null; }
  };
  const write = (key, value) => {
    try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch { return false; }
  };
  const remove = key => { try { localStorage.removeItem(key); } catch {} };
  const valid = record => record?.version === version &&
    ["accepted", "declined"].includes(record.choice) && Number.isFinite(record.at) &&
    record.at <= Date.now() && Date.now() - record.at < lifetime;
  const permitted = () => valid(choice) && choice.choice === "accepted";

  function reference() {
    try {
      const url = new URL(document.referrer);
      return url.origin === location.origin ? "" : url.origin;
    } catch { return ""; }
  }

  function transmit(name, data) {
    if (!permitted() || !visitor) return;
    const currentGeneration = generation;
    const payload = {
      website: config.websiteId, hostname: location.hostname,
      url: location.pathname, referrer: reference(), title: document.title,
      language: navigator.language, screen: `${screen.width}x${screen.height}`,
      id: visitor.id
    };
    if (name) Object.assign(payload, { name, data });
    const headers = { "Content-Type": "application/json" };
    if (cache) headers["x-umami-cache"] = cache;
    // Keep requests alive during navigation, including form handoff/abandonment.
    fetch(config.endpoint, {
      method: "POST", headers, body: JSON.stringify({ type: "event", payload }),
      credentials: "omit", referrerPolicy: "no-referrer", keepalive: true
    }).then(response => response.ok ? response.json() : null).then(result => {
      if (currentGeneration === generation && permitted() && result?.cache) cache = result.cache;
    }).catch(() => { /* Statistics failures must never interrupt the website. */ });
  }

  function ensureVisit() {
    if (!permitted() || !visitor) return;
    const now = Date.now();
    const latest = read(visitorKey);
    if (latest?.id === visitor.id && Number.isFinite(latest.lastSeen)) visitor = latest;
    const returning = now - visitor.lastSeen >= sessionLength;
    if (returning) {
      cache = null;
      visitor.lastSeen = now;
      write(visitorKey, visitor);
      transmit("visit", { type: "returning" });
    }
    if (now - lastStoredActivity > 15000 || returning) {
      visitor.lastSeen = now;
      write(visitorKey, visitor);
      lastStoredActivity = now;
    }
  }

  function track(name, data) {
    ensureVisit();
    transmit(name, data);
  }

  function stop() {
    generation++;
    window.clearInterval(expiryTimer);
    window.NurovelleEngagement?.stop();
    visitor = cache = null;
  }

  function activate() {
    stop();
    if (!permitted()) return;
    const stored = read(visitorKey);
    const known = typeof stored?.id === "string" && /^[a-f0-9-]{36}$/.test(stored.id) &&
      Number.isFinite(stored.lastSeen) && stored.lastSeen <= Date.now();
    visitor = known ? stored : { id: crypto.randomUUID(), lastSeen: 0 };
    const newVisit = !known || Date.now() - visitor.lastSeen >= sessionLength;
    visitor.lastSeen = Date.now();
    write(visitorKey, visitor);
    lastStoredActivity = Date.now();
    transmit();
    if (newVisit) transmit("visit", { type: known ? "returning" : "new" });
    window.NurovelleEngagement?.start(track);
    expiryTimer = window.setInterval(() => {
      if (permitted()) return;
      choice = null;
      stop();
      remove(visitorKey);
      show(false);
    }, 60000);
  }

  const panel = document.createElement("aside");
  panel.className = "nv-statistics";
  panel.hidden = true;
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-labelledby", "nv-statistics-title");
  // Non-modal: the page and its required functions remain usable without a choice.
  panel.innerHTML = `<h2 id="nv-statistics-title">Freiwillige Nutzungsstatistik</h2>
    <p>Mit Ihrer Zustimmung messen wir Besuche, Herkunft, aktive Nutzungszeit, Scrolltiefe, Klicks, Downloads und den Verlauf von Anfragen mit selbst gehostetem Umami. Eine zufällige Browserkennung erkennt wiederkehrende Besuche. Formulareingaben werden nicht an die Statistik übermittelt.</p>
    <p>Ihre Auswahl und die Browserkennung gelten höchstens ${config.consentDays} Tage. Die Kennung wird nur nach Zustimmung gespeichert. Ablehnen hat keine Auswirkungen auf die Website. Ihre Zustimmung können Sie jederzeit über „Statistik-Einstellungen“ widerrufen. <a href="${new URL("datenschutz.html#cookies", scriptBase).href}">Datenschutz</a></p>
    <div class="nv-statistics__actions">
      <button type="button" class="golden-button" data-statistics="declined">Ablehnen</button>
      <button type="button" class="golden-button" data-statistics="accepted">Zustimmen</button>
    </div>
    <button type="button" class="golden-button nv-statistics__withdraw" data-statistics="declined" hidden>Zustimmung widerrufen</button>
    <p class="nv-statistics__status" role="status" hidden></p>`;
  document.body.append(panel);
  const settings = document.createElement("button");
  settings.type = "button";
  settings.className = "nv-statistics-settings";
  settings.textContent = "Statistik-Einstellungen";
  const legal = document.querySelector(".footer-legal");
  legal.append(settings);
  function show(focus) {
    priorFocus = document.activeElement;
    panel.hidden = false;
    panel.querySelector(".nv-statistics__withdraw").hidden = !permitted();
    if (focus) panel.querySelector("button").focus();
  }
  function dismiss() {
    panel.hidden = true;
    if (panel.contains(document.activeElement)) (priorFocus || settings).focus();
  }
  settings.addEventListener("click", () => show(true));
  panel.addEventListener("click", event => {
    const button = event.target.closest("[data-statistics]");
    if (!button) return;
    choice = { version, choice: button.dataset.statistics, at: Date.now() };
    stop();
    remove(visitorKey);
    if (!write(consentKey, choice) && choice.choice === "accepted") {
      choice = null;
      const status = panel.querySelector(".nv-statistics__status");
      status.hidden = false;
      status.textContent = "Die Auswahl konnte nicht gespeichert werden. Die Statistik bleibt deaktiviert.";
      return;
    }
    if (permitted()) activate();
    dismiss();
  });
  panel.addEventListener("keydown", event => {
    if (event.key === "Escape") dismiss();
  });
  window.addEventListener("storage", event => {
    if (event.key !== consentKey && event.key !== null) return;
    choice = read(consentKey);
    if (permitted()) activate();
    else { stop(); remove(visitorKey); }
  });
  ["pointerdown", "keydown", "scroll", "touchstart"].forEach(name => {
    document.addEventListener(name, () => {
      if (!permitted()) return;
      ensureVisit();
    }, { passive: true });
  });
  choice = read(consentKey);
  if (permitted()) activate();
  else {
    remove(visitorKey);
    if (!valid(choice)) { choice = null; show(false); }
  }
})();
