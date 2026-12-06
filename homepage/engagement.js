(() => {
  "use strict";

  // The consent controller supplies the transport. No request or storage access
  // happens while this module is stopped, including form result notifications.
  let controller = null;
  let timer = 0;
  let observer = null;
  let send = null;
  let forms = new Map();
  let lastTick = 0;
  let lastActivity = 0;
  let visible = false;
  let activeSeconds = 0;
  let reportedSeconds = 0;
  let maxScroll = 0;
  let scrollMarks = new Set();
  const formNames = new Map([
    ["nvAnaForm", "homepage_request"],
    ["nurovelle-analysis-form", "potential_analysis"]
  ]);

  function emit(name, data = {}) {
    if (send) send(name, data);
  }

  function sample() {
    const now = performance.now();
    if (visible) {
      activeSeconds += Math.max(0, Math.min(now, lastActivity + 30000) - lastTick) / 1000;
    }
    lastTick = now;
  }

  function report() {
    sample();
    const total = Math.floor(activeSeconds);
    if (total <= reportedSeconds) return;
    emit("page_engagement", {
      active_seconds: total - reportedSeconds,
      total_active_seconds: total,
      max_scroll_percent: maxScroll
    });
    reportedSeconds = total;
  }

  function scrollDepth() {
    const height = document.documentElement.scrollHeight;
    const viewport = window.innerHeight;
    // A short, non-scrollable page is not evidence of scrolling engagement.
    if (height <= viewport + 1) return;
    const percent = Math.min(100, Math.round((window.scrollY + viewport) / height * 100));
    maxScroll = Math.max(maxScroll, percent);
    [25, 50, 75, 90, 100].forEach(mark => {
      if (percent < mark || scrollMarks.has(mark)) return;
      scrollMarks.add(mark);
      emit("scroll_depth", { percent: mark });
    });
  }

  function formState(form) {
    if (!formNames.has(form?.id)) return null;
    if (!forms.has(form)) forms.set(form, { started: false, outcome: "", pending: false });
    return forms.get(form);
  }

  function startForm(form) {
    const state = formState(form);
    if (!state || state.started) return state;
    state.started = true;
    emit("form_start", { form: formNames.get(form.id) });
    return state;
  }

  function formOutcome(form, outcome) {
    if (!send) return;
    if (!["success", "error", "handoff"].includes(outcome)) return;
    const state = startForm(form);
    if (!state || state.outcome === outcome) return;
    state.outcome = outcome;
    state.pending = false;
    emit(`form_${outcome}`, { form: formNames.get(form.id) });
  }

  function attempt(form) {
    if (!send) return;
    const state = startForm(form);
    if (!state || state.pending) return;
    state.pending = true;
    state.outcome = "";
    emit("form_submit", { form: formNames.get(form.id) });
  }

  function click(event) {
    const target = event.target.closest("a, [data-href]");
    if (!target) return;
    const section = target.closest("section[id], footer[id], header")?.id || "navigation";
    if (target.matches("[data-nv-mail]")) {
      emit("contact_click", { channel: "email", section });
      return;
    }
    const href = target.getAttribute("href") || target.getAttribute("data-href");
    if (!href || href === "#") return;
    let url;
    try { url = new URL(href, location.href); } catch { return; }
    if (["mailto:", "tel:"].includes(url.protocol)) {
      emit("contact_click", { channel: url.protocol === "tel:" ? "phone" : "email", section });
    } else if (url.hostname === "calendly.com" || url.hostname.endsWith(".calendly.com")) {
      emit("contact_click", { channel: "appointment", section });
    } else if (url.origin === location.origin) {
      const path = url.pathname;
      if (target.hasAttribute("download") || /\.(pdf|xlsx?|docx?|zip)$/i.test(path)) {
        // A browser click does not confirm that a file was saved to disk.
        emit("download_click", { file: path.split("/").pop(), section });
      } else if (/\/(detail_[\w-]+|paket-[\w-]+)\.html$/.test(path)) {
        emit("service_click", { target: path, section });
      } else if (/\/(analyse|potenzialanalyse-deep)\.html$/.test(path)) {
        emit("analysis_click", { target: path, section });
      } else if (url.hash === "#kontakt") {
        emit("contact_click", { channel: "contact_section", section });
      }
    }
  }

  function stop() {
    controller?.abort();
    controller = null;
    window.clearInterval(timer);
    observer?.disconnect();
    observer = null;
    send = null;
    forms.clear();
  }

  function start(transport) {
    if (send || typeof transport !== "function") return;
    send = transport;
    controller = new AbortController();
    const options = { signal: controller.signal, passive: true };
    forms = new Map();
    activeSeconds = reportedSeconds = maxScroll = 0;
    scrollMarks = new Set();
    lastTick = lastActivity = performance.now();
    visible = document.visibilityState === "visible";
    const activity = () => { sample(); lastActivity = performance.now(); };
    ["pointerdown", "keydown", "scroll", "touchstart"].forEach(name => {
      document.addEventListener(name, activity, options);
    });
    document.addEventListener("scroll", scrollDepth, options);
    document.addEventListener("click", click, { signal: controller.signal });
    ["input", "change"].forEach(name => {
      document.addEventListener(name, event => {
        if (event.target.name === "website_confirmation" || event.target.type === "hidden") return;
        startForm(event.target.form);
      }, { signal: controller.signal });
    });
    document.addEventListener("submit", event => {
      if (event.target.id !== "nurovelle-analysis-form") attempt(event.target);
    }, { signal: controller.signal, capture: true });
    document.addEventListener("visibilitychange", () => {
      report();
      visible = document.visibilityState === "visible";
      lastTick = lastActivity = performance.now();
    }, { signal: controller.signal });
    window.addEventListener("pagehide", event => {
      report();
      if (event.persisted) return;
      forms.forEach((state, form) => {
        if (!state.started || ["success", "handoff"].includes(state.outcome)) return;
        emit("form_abandon", { form: formNames.get(form.id), stage: state.pending ? "pending" : "editing" });
      });
    }, { signal: controller.signal });
    window.addEventListener("pageshow", () => {
      lastTick = lastActivity = performance.now();
      visible = document.visibilityState === "visible";
    }, { signal: controller.signal });
    if ("IntersectionObserver" in window) {
      const seen = new Set();
      observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting || seen.has(entry.target.id)) return;
          seen.add(entry.target.id);
          emit("section_view", { section: entry.target.id });
        });
      }, { threshold: 0, rootMargin: "-20% 0px -20% 0px" });
      document.querySelectorAll("section[id]").forEach(section => observer.observe(section));
    }
    timer = window.setInterval(report, 15000);
  }

  window.NurovelleEngagement = Object.freeze({ start, stop, attempt, formOutcome });
})();
