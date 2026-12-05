import { readFileSync } from "node:fs";
import vm from "node:vm";
import assert from "node:assert/strict";
import test from "node:test";

const source = readFileSync(new URL("../../homepage/engagement.js", import.meta.url), "utf8");

function fixture() {
  let now = 0;
  let interval;
  const document = new EventTarget();
  const window = new EventTarget();
  const events = [];
  Object.assign(document, {
    visibilityState: "visible",
    documentElement: { scrollHeight: 4000 },
    querySelectorAll: () => []
  });
  Object.assign(window, {
    innerHeight: 1000, scrollY: 0,
    setInterval: callback => { interval = callback; return 1; },
    clearInterval: () => { interval = null; }
  });
  vm.runInNewContext(source, {
    window, document, AbortController, URL,
    performance: { now: () => now },
    location: new URL("https://nurovelle.de/homepage/index.html?email=private@example.org")
  });
  const dispatch = (name, target = document, properties = {}) => {
    const event = new Event(name);
    Object.defineProperty(event, "target", { value: target });
    Object.assign(event, properties);
    (name === "pagehide" || name === "pageshow" ? window : document).dispatchEvent(event);
  };
  return {
    api: window.NurovelleEngagement, document, window, events, dispatch,
    advance: seconds => { now += seconds * 1000; },
    report: () => interval?.(),
    start: () => window.NurovelleEngagement.start((name, data) => events.push({ name, ...data }))
  };
}

test("disabled tracking emits nothing; stopping removes all listeners", () => {
  const f = fixture();
  const form = { id: "nvAnaForm" };
  f.api.formOutcome(form, "success");
  f.dispatch("input", { form });
  assert.equal(f.events.length, 0);
  f.start();
  f.api.stop();
  f.dispatch("input", { form });
  f.dispatch("scroll");
  f.api.attempt(form);
  f.dispatch("pagehide");
  assert.equal(f.events.length, 0);
});

test("active time excludes hidden tabs and idle time and sends only deltas", () => {
  const f = fixture();
  f.start();
  f.advance(10);
  f.document.visibilityState = "hidden";
  f.dispatch("visibilitychange");
  f.advance(120);
  f.report();
  f.document.visibilityState = "visible";
  f.dispatch("visibilitychange");
  f.advance(50);
  f.report();
  f.report();
  assert.deepEqual(f.events.filter(e => e.name === "page_engagement").map(e => e.active_seconds), [10, 30]);
});

test("scroll thresholds fire once; short pages do not imply scrolling", () => {
  const f = fixture();
  f.start();
  f.window.scrollY = 2100;
  f.dispatch("scroll");
  f.dispatch("scroll");
  assert.deepEqual(f.events.filter(e => e.name === "scroll_depth").map(e => e.percent), [25, 50, 75]);
  f.document.documentElement.scrollHeight = 900;
  f.dispatch("scroll");
  assert.equal(f.events.filter(e => e.name === "scroll_depth").length, 3);
});

test("a submit is not success; confirmed success and handoff do not become abandonment", () => {
  const f = fixture();
  const form = { id: "nurovelle-analysis-form" };
  f.start();
  f.api.attempt(form);
  f.api.attempt(form);
  assert.deepEqual(f.events.map(e => e.name), ["form_start", "form_submit"]);
  f.api.formOutcome(form, "error");
  f.api.attempt(form);
  f.api.formOutcome(form, "success");
  f.api.formOutcome(form, "success");
  f.api.formOutcome({ id: "nvAnaForm" }, "handoff");
  f.dispatch("pagehide", undefined, { persisted: false });
  assert.equal(f.events.filter(e => e.name === "form_submit").length, 2);
  assert.equal(f.events.filter(e => e.name === "form_success").length, 1);
  assert.equal(f.events.filter(e => e.name === "form_abandon").length, 0);
});

test("editing and failed requests become abandonment, but bfcache does not", () => {
  const f = fixture();
  const form = { id: "nurovelle-analysis-form" };
  f.start();
  f.dispatch("input", { form, name: "email", value: "private@example.org" });
  f.dispatch("input", { form, name: "email", value: "private@example.org" });
  f.dispatch("pagehide", undefined, { persisted: true });
  assert.equal(f.events.filter(e => e.name === "form_abandon").length, 0);
  f.dispatch("pagehide", undefined, { persisted: false });
  assert.equal(f.events.filter(e => e.name === "form_start").length, 1);
  assert.equal(f.events.filter(e => e.name === "form_abandon").length, 1);
  assert.ok(!JSON.stringify(f.events).includes("private@example.org"));
});

test("contact events exclude addresses; service and download targets exclude query strings", () => {
  const f = fixture();
  f.start();
  for (const href of ["mailto:private@example.org", "tel:+4912345678", "detail_ki-agenten.html?email=secret", "assets/downloads/prompt_guide.pdf?token=secret"]) {
    const link = {
      closest: selector => selector.startsWith("section") ? { id: "kontakt" } : link,
      matches: () => false,
      getAttribute: name => name === "href" ? href : null,
      hasAttribute: () => false
    };
    f.dispatch("click", link);
  }
  assert.deepEqual(f.events.map(e => e.name), ["contact_click", "contact_click", "service_click", "download_click"]);
  assert.ok(!/private|4912345678|secret|token/.test(JSON.stringify(f.events)));
});
