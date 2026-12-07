(() => {
  "use strict";

  const doc = document;
  const root = doc.documentElement;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const compactMotion = window.matchMedia(
    "(max-width: 1100px), (max-height: 700px), (pointer: coarse), (hover: none)"
  );

  root.classList.add("award-v2");

  const SCENES = [
    [".hero", "origin", "Human signal"],
    [".stakes-scene", "exposure", "The imbalance"],
    [".journey", "protocol", "The protocol"],
    [".ownership-chapter", "return", "Value return"],
    [".technical-scene", "verify", "Agent check"],
    [".final-action", "future", "Your terms"],
    [".business-hero", "request", "Permission engine"],
    [".buyer-paths", "provenance", "Proof of use"],
    [".business-protocol", "walkthrough", "Four stages"],
    [".about-hero", "belief", "Human first"],
    [".about-manifesto", "manifesto", "The belief"],
    [".principles", "principles", "Principles"],
    [".stewardship-section", "stewardship", "Stewardship"],
    [".purpose-scene", "record", "Human in the record"],
  ];

  const state = {
    observer: null,
    activeProgressScenes: new Set(),
    currentScene: null,
    currentRoute: "home",
    disposed: false,
    sceneSettleTimers: new WeakMap(),
  };

  const one = (selector, scope = doc) => scope.querySelector(selector);
  const all = (selector, scope = doc) => [...scope.querySelectorAll(selector)];

  function createMotionDirector() {
    const frameTasks = new Map();
    const animationChannels = new WeakMap();
    const activeAnimations = new Set();
    const subscribers = new Set();
    let frame = 0;
    let sequence = 0;

    const flushFrame = () => {
      frame = 0;
      const tasks = [...frameTasks.values()];
      frameTasks.clear();
      tasks.forEach((task) => task());
    };

    const schedule = (key, task) => {
      if (typeof task !== "function") return;
      frameTasks.set(key, task);
      if (!frame) frame = window.requestAnimationFrame(flushFrame);
    };

    const animate = (element, channel, keyframes, options) => {
      if (!element || reducedMotion.matches || typeof element.animate !== "function") return null;
      let channels = animationChannels.get(element);
      if (!channels) {
        channels = new Map();
        animationChannels.set(element, channels);
      }
      channels.get(channel)?.cancel();
      const animation = element.animate(keyframes, options);
      channels.set(channel, animation);
      activeAnimations.add(animation);
      const release = () => {
        if (channels.get(channel) === animation) channels.delete(channel);
        activeAnimations.delete(animation);
      };
      animation.addEventListener?.("finish", release, { once: true });
      animation.addEventListener?.("cancel", release, { once: true });
      return animation;
    };

    const cancel = (element, channel) => {
      const channels = animationChannels.get(element);
      if (!channels) return;
      if (channel) channels.get(channel)?.cancel();
      else [...channels.values()].forEach((animation) => animation.cancel());
    };

    const cancelAll = () => {
      [...activeAnimations].forEach((animation) => animation.cancel());
      activeAnimations.clear();
    };

    const cue = (scene, name, detail = {}) => {
      if (!scene) return 0;
      sequence += 1;
      scene.dataset.cinemaCue = name;
      scene.dataset.cinemaSequence = String(sequence);
      subscribers.forEach((subscriber) => subscriber({ scene, name, detail, sequence }));
      return sequence;
    };

    const setPhase = (scene, phase) => {
      if (!scene) return;
      scene.dataset.cinemaPhase = phase;
      scene.dataset.motionState = phase;
    };

    const subscribe = (subscriber) => {
      if (typeof subscriber !== "function") return () => {};
      subscribers.add(subscriber);
      return () => subscribers.delete(subscriber);
    };

    return { animate, cancel, cancelAll, cue, schedule, setPhase, subscribe };
  }

  const motionDirector = window.HQPMotionDirector || createMotionDirector();
  window.HQPMotionDirector = motionDirector;
  root.classList.add("has-cinema-director");
  root.dataset.cinemaReady = "false";

  function fragment(markup) {
    const template = doc.createElement("template");
    template.innerHTML = markup.trim();
    return template.content.firstElementChild;
  }

  function injectGlobalLayer() {
    const layer = fragment(`
      <div class="award-world" aria-hidden="true">
        <div class="award-world__grain"></div>
      </div>
    `);
    doc.body.prepend(layer);

    const rail = fragment(`
      <aside class="chapter-rail" aria-hidden="true">
        <span class="chapter-rail__index">01</span>
        <span class="chapter-rail__line"><i></i></span>
        <span class="chapter-rail__label">Human signal</span>
      </aside>
    `);
    doc.body.append(rail);
  }

  function observeIllustrations() {
    if (!("IntersectionObserver" in window)) return;
    const figures = all(".portrait-origin, .licence-print, .permission-check, .closing-print, .proof-overview, .case-proof, .proof-audit, .about-portrait, .about-manifesto, .principle-list, .stewardship-ledger, .personal-lineage, #journey-stage, .audience-lens");
    const candidates = new Set();
    const visited = new WeakSet();
    let lead;
    function choose() {
      const anchor = innerHeight * .52;
      let next;
      let nearest = Infinity;
      if (!doc.hidden && !reducedMotion.matches) {
        for (const figure of candidates) {
          const rect = figure.getBoundingClientRect();
          if (!rect.height || rect.top >= innerHeight || rect.bottom <= 0) continue;
          const distance = Math.abs((Math.max(0,rect.top) + Math.min(innerHeight,rect.bottom)) / 2 - anchor);
          if (distance < nearest) { nearest = distance; next = figure; }
        }
      }
      if (next === lead) return;
      lead?.classList.remove("is-playing", "motion-lead");
      lead = next;
      if (!lead) return;
      lead.classList.add("motion-lead");
      if (!visited.has(lead)) {
        visited.add(lead);
        lead.classList.add("is-playing");
      }
    }
    const schedule = () => motionDirector.schedule("choose-illustration", choose);
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) candidates.add(entry.target);
        else candidates.delete(entry.target);
      }
      schedule();
    });
    figures.forEach(figure => observer.observe(figure));
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    doc.addEventListener("visibilitychange", schedule);
    reducedMotion.addEventListener("change", schedule);
  }

  function injectAboutVisuals() {
    const purpose = one(".purpose-signal");
    if (!purpose) return;
    purpose.replaceWith(fragment(`
      <figure class="personal-lineage">
        <figcaption>One licensed use</figcaption>
        <ol>
          <li class="lineage-holder"><img src="assets/about-human.jpg" alt="" loading="lazy"><span>The person</span><strong>You</strong></li>
          <li><span>Contribution</span><strong>Your voice</strong></li>
          <li><span>Licensed use</span><strong>Training you approved</strong></li>
          <li><span>Receipt</span><strong>Your terms on record</strong></li>
          <li><span>Value</span><strong>Your share of the licence</strong></li>
          <li class="lineage-holder"><img src="assets/about-human.jpg" alt="" loading="lazy"><span>Returns to</span><strong>You</strong></li>
        </ol>
      </figure>
    `));
  }

  function injectVisualSystem() {
    injectGlobalLayer();
    injectAboutVisuals();
    observeIllustrations();
  }

  function registerScenes() {
    SCENES.forEach(([selector, key, label], index) => {
      const scene = one(selector);
      if (!scene) return;
      scene.dataset.awardScene = key;
      scene.dataset.awardIndex = String(index + 1).padStart(2, "0");
      scene.dataset.awardLabel = label;
      scene.dataset.awardProgress = "true";
      scene.dataset.cinemaPhase = "primed";
      scene.style.setProperty("--cinema-index", String(index));
    });
  }

  function updateChapterRail(scene) {
    if (!scene || scene === state.currentScene) return;
    state.currentScene = scene;
    doc.body.dataset.awardScene = scene.dataset.awardScene || "origin";
    const rail = one(".chapter-rail");
    if (!rail) return;
    const route = scene.closest("[data-route]");
    const routeScenes = all("[data-award-scene]", route || doc).filter((item) => !item.hidden);
    const index = Math.max(0, routeScenes.indexOf(scene));
    const total = Math.max(1, routeScenes.length);
    one(".chapter-rail__index", rail).textContent = String(index + 1).padStart(2, "0");
    one(".chapter-rail__label", rail).textContent = scene.dataset.awardLabel || "HQ Protocol";
    one(".chapter-rail__line i", rail).style.transform = `scaleY(${(index + 1) / total})`;
  }

  function setupSceneObserver() {
    state.observer?.disconnect();
    state.activeProgressScenes.clear();
    const scenes = all("[data-award-scene]");

    if (reducedMotion.matches || !("IntersectionObserver" in window)) {
      scenes.forEach((scene) => {
        scene.classList.add("is-award-visible");
        scene.classList.remove("is-award-active");
        motionDirector.setPhase(scene, "settled");
      });
      return;
    }

    state.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const scene = entry.target;
          if (entry.isIntersecting) {
            scene.classList.add("is-award-visible", "is-award-active");
            motionDirector.setPhase(scene, scene.dataset.motionSeen ? "active" : "entering");
            scene.dataset.motionSeen = "true";
            motionDirector.cue(scene, scene.dataset.cinemaPhase === "entering" ? "scene-enter" : "scene-resume", {
              ratio: entry.intersectionRatio,
            });
            if (scene.dataset.awardProgress === "true" && !compactMotion.matches) {
              state.activeProgressScenes.add(scene);
            }
            if (entry.intersectionRatio > 0.32) updateChapterRail(scene);
            window.clearTimeout(state.sceneSettleTimers.get(scene));
            const settleTimer = window.setTimeout(() => {
              if (scene.classList.contains("is-award-active")) motionDirector.setPhase(scene, "settled");
            }, 1200);
            state.sceneSettleTimers.set(scene, settleTimer);
          } else {
            scene.classList.remove("is-award-active");
            state.activeProgressScenes.delete(scene);
            window.clearTimeout(state.sceneSettleTimers.get(scene));
            if (scene.dataset.motionSeen) motionDirector.setPhase(scene, "offscreen");
          }
        });
      },
      { threshold: [0.05, 0.32, 0.62], rootMargin: "8% 0px 8% 0px" }
    );

    scenes.forEach((scene) => state.observer.observe(scene));
  }

  function renderProgressScenes() {
    const scrollRange = Math.max(1, doc.documentElement.scrollHeight - window.innerHeight);
    const pageProgress = Math.max(0, Math.min(1, window.scrollY / scrollRange));
    root.style.setProperty("--cinema-progress", pageProgress.toFixed(4));
    if (!state.activeProgressScenes.size || reducedMotion.matches || compactMotion.matches) return;

    const readings = [...state.activeProgressScenes].map((scene) => {
      const rect = scene.getBoundingClientRect();
      const progress = Math.max(0, Math.min(1, (window.innerHeight - rect.top) / (window.innerHeight + rect.height)));
      return { scene, progress };
    });

    readings.forEach(({ scene, progress }) => {
      scene.style.setProperty("--scene-progress", progress.toFixed(4));
      scene.style.setProperty("--scene-shift", `${((progress - 0.5) * 18).toFixed(2)}px`);
    });
  }

  function scheduleProgress() {
    motionDirector.schedule("scene-progress", renderProgressScenes);
  }

  function setRoute(route) {
    state.currentRoute = route || "home";
    doc.body.dataset.currentRoute = state.currentRoute;
    root.dataset.cinemaRoute = state.currentRoute;
    const first = one(`[data-route="${state.currentRoute}"] [data-award-scene]`);
    if (first) {
      updateChapterRail(first);
      motionDirector.cue(first, "route-enter", { route: state.currentRoute });
    }
  }

  function bindEnhancementEvents() {
    window.addEventListener("scroll", scheduleProgress, { passive: true });
    window.addEventListener("resize", scheduleProgress, { passive: true });
    // The existing detail panel uses the state to distinguish a report from a signed receipt.
    const journey = one(".journey");
    if (journey) {
      journey.dataset.awardState = one("#journey-stage", journey)?.dataset.state || "detected";
      doc.addEventListener("hqp:journeychange", (event) => {
        journey.dataset.awardState = event.detail.state;
      });
    }
    doc.addEventListener("hqp:routechange", (event) => setRoute(event.detail?.route));

    const preferenceChanged = () => {
      root.classList.toggle("award-reduced-motion", reducedMotion.matches);
      root.classList.toggle("award-compact-motion", compactMotion.matches);
      if (reducedMotion.matches) motionDirector.cancelAll();
      setupSceneObserver();
      scheduleProgress();
    };
    reducedMotion.addEventListener?.("change", preferenceChanged);
    compactMotion.addEventListener?.("change", preferenceChanged);
    preferenceChanged();

    doc.addEventListener("visibilitychange", () => {
      root.classList.toggle("award-page-hidden", doc.hidden);
    });
  }

  function initialize() {
    if (state.disposed || doc.body.classList.contains("has-award-system")) return;
    doc.body.classList.add("has-award-system");
    injectVisualSystem();
    registerScenes();
    bindEnhancementEvents();
    const hashRoute = location.hash.replace(/^#\/?/, "").split("/")[0] || "home";
    setRoute(["home", "business", "about"].includes(hashRoute) ? hashRoute : "home");
    scheduleProgress();
    root.dataset.cinemaReady = "true";
    doc.dispatchEvent(new CustomEvent("hqp:cinemaready", { detail: { director: motionDirector } }));
  }

  if (doc.body) initialize();
  else doc.addEventListener("DOMContentLoaded", initialize, { once: true });
})();
