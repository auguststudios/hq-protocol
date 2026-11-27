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
    progressFrame: 0,
    activeProgressScenes: new Set(),
    currentScene: null,
    currentRoute: "home",
    disposed: false,
  };

  const one = (selector, scope = doc) => scope.querySelector(selector);
  const all = (selector, scope = doc) => [...scope.querySelectorAll(selector)];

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

  function injectHero() {
    const stage = one(".signal-stage");
    if (!stage) return;
    stage.classList.add("award-human-stage");
    stage.prepend(fragment(`
      <div class="living-field living-field--human" data-award-visual aria-hidden="true">
        <svg viewBox="0 0 720 760" preserveAspectRatio="xMidYMid slice">
          <defs>
            <filter id="soft-glow"><feGaussianBlur stdDeviation="5" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
          </defs>
          <ellipse class="living-field__orbit living-field__orbit--one" pathLength="1" cx="360" cy="378" rx="288" ry="216"></ellipse>
          <ellipse class="living-field__orbit living-field__orbit--two" pathLength="1" cx="360" cy="378" rx="230" ry="306" transform="rotate(-31 360 378)"></ellipse>
          <path class="living-field__wave" pathLength="1" d="M-30 512C92 398 185 618 294 493S489 302 756 438"></path>
          <g class="living-field__sparks" filter="url(#soft-glow)">
            <circle cx="104" cy="334" r="4"></circle><circle cx="236" cy="110" r="3"></circle>
            <circle cx="596" cy="218" r="4"></circle><circle cx="628" cy="526" r="3"></circle>
            <circle cx="314" cy="681" r="4"></circle><circle cx="474" cy="84" r="2"></circle>
          </g>
        </svg>
        <div class="living-field__axis living-field__axis--x"></div>
        <div class="living-field__axis living-field__axis--y"></div>
        <span class="living-field__coordinate living-field__coordinate--a">ILLUSTRATIVE FIELD</span>
        <span class="living-field__coordinate living-field__coordinate--b">IDENTITY / HOLDER</span>
      </div>
    `));

    const copy = one(".hero-copy");
    copy?.append(fragment(`
      <div class="human-spectrum" data-award-visual aria-hidden="true">
        <span>Face</span><i></i><span>Voice</span><i></i><span>Expertise</span><i></i><span>Context</span>
      </div>
    `));
  }

  function injectStakes() {
    const portrait = one(".stakes-scene__portrait");
    if (!portrait) return;
    portrait.append(fragment(`
      <div class="exposure-scan" data-award-visual aria-hidden="true">
        <div class="exposure-scan__beam"></div>
        <div class="exposure-scan__reticle"><i></i><i></i><i></i><i></i></div>
        <span class="exposure-scan__label">SCANNING THE MISSING SIGNAL</span>
        <span class="exposure-scan__readout">LANGUAGE · ACCENT · LIKENESS · KNOWLEDGE</span>
      </div>
    `));
  }

  function injectJourney() {
    const visual = one(".journey-visual");
    if (!visual) return;
    visual.prepend(fragment(`
      <div class="signal-metamorph" data-award-visual aria-hidden="true">
        <span class="signal-metamorph__ring signal-metamorph__ring--a"></span>
        <span class="signal-metamorph__ring signal-metamorph__ring--b"></span>
        <span class="signal-metamorph__ring signal-metamorph__ring--c"></span>
        <span class="signal-metamorph__beam"></span>
        <span class="signal-metamorph__state">DETECTED</span>
      </div>
    `));
    one(".journey")?.setAttribute("data-award-state", "detected");
  }

  function injectAudiencePrism() {
    const proof = one(".audience-panel__proof");
    if (!proof) return;
    proof.prepend(fragment(`
      <div class="identity-prism" data-award-visual data-prism-role="people" aria-hidden="true">
        <div class="identity-prism__halo"></div>
        <div class="identity-prism__core"><span>01</span><strong>PEOPLE</strong></div>
        <span class="identity-prism__orbit identity-prism__orbit--a">HOLDER</span>
        <span class="identity-prism__orbit identity-prism__orbit--b">TERMS</span>
        <span class="identity-prism__orbit identity-prism__orbit--c">VALUE</span>
      </div>
    `));
  }

  function injectTechnicalBeam() {
    const consolePanel = one(".verification-console");
    if (!consolePanel) return;
    consolePanel.prepend(fragment(`
      <div class="request-beam" data-award-visual aria-hidden="true">
        <span class="request-beam__agent">AGENT</span>
        <i class="request-beam__path"><b></b><small data-agent-packet>FACE + VOICE / AD CREATIVE / 12 MO</small></i>
        <span class="request-beam__gate">×</span>
        <strong>STOPPED BY HOLDER TERMS</strong>
      </div>
    `));
  }

  function injectFinalHorizon() {
    const section = one(".final-action");
    if (!section) return;
    section.prepend(fragment(`
      <div class="return-horizon" data-award-visual aria-hidden="true">
        <svg viewBox="0 0 1200 650" preserveAspectRatio="xMidYMid slice">
          <path class="return-horizon__path return-horizon__path--a" pathLength="1" d="M-70 438C160 132 408 180 600 338S1008 520 1270 162"></path>
          <path class="return-horizon__path return-horizon__path--b" pathLength="1" d="M-40 534C206 256 400 302 600 410S970 562 1250 264"></path>
          <circle class="return-horizon__sun" cx="600" cy="344" r="102"></circle>
        </svg>
        <div class="return-horizon__word">RETURN</div>
        <div class="return-horizon__milestones">
          <span><i>01</i>Use licensed</span>
          <span><i>02</i>Receipt verified</span>
          <span><i>03</i>Local currency preview</span>
          <strong><i>04</i>Holder</strong>
        </div>
      </div>
    `));
  }

  function injectBusinessEngine() {
    const network = one(".business-network");
    if (!network) return;
    network.append(fragment(`
      <div class="permission-engine" data-award-visual aria-hidden="true">
        <div class="permission-engine__orbit permission-engine__orbit--outer"><i></i><i></i><i></i></div>
        <div class="permission-engine__orbit permission-engine__orbit--inner"><i></i><i></i></div>
        <div class="permission-engine__request"><span>REQUEST</span><b></b></div>
        <div class="permission-engine__decision"><span>HOLDER TERMS</span><strong>ALLOWED</strong></div>
        <div class="permission-engine__return"><b></b><span>VALUE RETURN</span></div>
        <div class="permission-engine__pipeline">
          <span>AI REQUESTER</span><i></i><span>HOLDER RECORD</span><i></i><span>POLICY CHECK</span><i></i><strong>ALLOWED</strong><i></i><span>RECEIPT</span><i></i><span>RETURN RULE</span>
        </div>
      </div>
    `));
  }

  function injectBusinessProof() {
    const proof = one(".business-proof-column");
    if (!proof) return;
    proof.prepend(fragment(`
      <div class="provenance-wave" data-award-visual aria-hidden="true">
        <span>HUMAN ORIGIN</span>
        <div><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
        <strong>TERMS ATTACHED</strong>
      </div>
    `));
  }

  function injectAboutVisuals() {
    const aboutPortrait = one(".about-portrait");
    aboutPortrait?.append(fragment(`
      <div class="belief-ribbon" data-award-visual aria-hidden="true">
        <span>HUMAN FIRST</span><span>CONSENT FORWARD</span><span>SOVEREIGN</span>
      </div>
    `));

    const purpose = one(".purpose-signal");
    if (!purpose) return;
    purpose.append(fragment(`
      <div class="human-record" data-award-visual aria-hidden="true">
        <div class="human-record__layer human-record__layer--identity"><span>01</span><strong>IDENTITY</strong><small>HOLDER DID · HQP:7F3C</small></div>
        <div class="human-record__layer human-record__layer--permission"><span>02</span><strong>PERMISSION</strong><small>USE + TERM · TRAINING / 12 MO</small></div>
        <div class="human-record__layer human-record__layer--value"><span>03</span><strong>VALUE</strong><small>RETURN RULE · HOLDER ATTACHED</small></div>
        <div class="human-record__pin"><i></i><b>H</b><small>7F3C</small></div>
      </div>
    `));
  }

  function injectVisualSystem() {
    injectGlobalLayer();
    injectHero();
    injectStakes();
    injectJourney();
    injectAudiencePrism();
    injectTechnicalBeam();
    injectFinalHorizon();
    injectBusinessEngine();
    injectBusinessProof();
    injectAboutVisuals();
  }

  function registerScenes() {
    SCENES.forEach(([selector, key, label], index) => {
      const scene = one(selector);
      if (!scene) return;
      scene.dataset.awardScene = key;
      scene.dataset.awardIndex = String(index + 1).padStart(2, "0");
      scene.dataset.awardLabel = label;
      scene.dataset.awardProgress = "true";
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
        scene.dataset.motionState = "settled";
        scene.classList.add("is-award-visible");
      });
      return;
    }

    state.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const scene = entry.target;
          if (entry.isIntersecting) {
            scene.classList.add("is-award-visible", "is-award-active");
            scene.dataset.motionState = scene.dataset.motionSeen ? "active" : "entering";
            scene.dataset.motionSeen = "true";
            if (scene.dataset.awardProgress === "true" && !compactMotion.matches) {
              state.activeProgressScenes.add(scene);
            }
            if (entry.intersectionRatio > 0.32) updateChapterRail(scene);
            window.setTimeout(() => {
              if (scene.classList.contains("is-award-active")) scene.dataset.motionState = "settled";
            }, 900);
          } else {
            scene.classList.remove("is-award-active");
            state.activeProgressScenes.delete(scene);
            if (scene.dataset.motionSeen) scene.dataset.motionState = "offscreen";
          }
        });
      },
      { threshold: [0.05, 0.32, 0.62], rootMargin: "8% 0px 8% 0px" }
    );

    scenes.forEach((scene) => state.observer.observe(scene));
  }

  function renderProgressScenes() {
    state.progressFrame = 0;
    const scrollRange = Math.max(1, doc.documentElement.scrollHeight - window.innerHeight);
    const pageProgress = Math.max(0, Math.min(1, window.scrollY / scrollRange));
    root.style.setProperty("--page-progress", pageProgress.toFixed(4));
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
    if (state.progressFrame) return;
    state.progressFrame = window.requestAnimationFrame(renderProgressScenes);
  }

  function setJourneyArtwork(detail = {}) {
    const journey = one(".journey");
    if (!journey) return;
    const key = detail.state || "detected";
    journey.dataset.awardState = key;
    const stateLabel = one(".signal-metamorph__state", journey);
    if (stateLabel) stateLabel.textContent = String(detail.status || key).toUpperCase();
  }

  function setAudienceArtwork(detail = {}) {
    const prism = one(".identity-prism");
    if (!prism) return;
    const role = detail.audience || "people";
    const roles = { people: "PEOPLE", experts: "EXPERTS", ai: "AI TEAMS", brands: "BRANDS" };
    const indexes = { people: "01", experts: "02", ai: "03", brands: "04" };
    const relationships = {
      people: ["HOLDER", "PERMITTED USES", "RETURN"],
      experts: ["AUTHOR", "CONTRIBUTION", "ATTRIBUTION"],
      ai: ["REQUEST", "TERMS CHECK", "DECISION"],
      brands: ["CREATOR + DOMAIN", "APPROVED ASSET", "AUTHENTIC"],
    };
    prism.dataset.prismRole = role;
    one(".identity-prism__core span", prism).textContent = indexes[role] || "01";
    one(".identity-prism__core strong", prism).textContent = roles[role] || "PEOPLE";
    all(".identity-prism__orbit", prism).forEach((label, index) => {
      label.textContent = (relationships[role] || relationships.people)[index];
    });
  }

  function setProtocolArtwork(detail = {}) {
    const protocol = one(".business-protocol");
    if (!protocol) return;
    protocol.dataset.awardStep = detail.step || "request";
    protocol.dataset.awardPolicy = detail.policy || "training";
  }

  function setRoute(route) {
    state.currentRoute = route || "home";
    doc.body.dataset.currentRoute = state.currentRoute;
    const first = one(`[data-route="${state.currentRoute}"] [data-award-scene]`);
    if (first) updateChapterRail(first);
  }

  function bindEnhancementEvents() {
    window.addEventListener("scroll", scheduleProgress, { passive: true });
    window.addEventListener("resize", scheduleProgress, { passive: true });
    doc.addEventListener("hqp:journeychange", (event) => setJourneyArtwork(event.detail));
    doc.addEventListener("hqp:audiencechange", (event) => setAudienceArtwork(event.detail));
    doc.addEventListener("hqp:protocolchange", (event) => setProtocolArtwork(event.detail));
    doc.addEventListener("hqp:routechange", (event) => setRoute(event.detail?.route));

    doc.addEventListener("click", (event) => {
      const useCase = event.target.closest("[data-business-case]");
      if (useCase) {
        const shell = one(".business-usecase-shell");
        shell?.setAttribute("data-award-case", useCase.dataset.businessCase || "training");
      }

    });

    const preferenceChanged = () => {
      root.classList.toggle("award-reduced-motion", reducedMotion.matches);
      root.classList.toggle("award-compact-motion", compactMotion.matches);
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
    setProtocolArtwork();
    const hashRoute = location.hash.replace(/^#\/?/, "").split("/")[0] || "home";
    setRoute(["home", "business", "about"].includes(hashRoute) ? hashRoute : "home");
    scheduleProgress();
  }

  if (doc.readyState === "loading") doc.addEventListener("DOMContentLoaded", initialize, { once: true });
  else initialize();
})();
