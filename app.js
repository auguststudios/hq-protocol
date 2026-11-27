(() => {
  "use strict";

  const doc = document;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const compactJourney = window.matchMedia("(max-width: 1100px)");
  const coarsePointer = window.matchMedia("(pointer: coarse)");
  const shortJourney = window.matchMedia("(max-height: 700px)");
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
  const routeOrder = ["home", "business", "about"];
  const routeMeta = {
    home: {
      title: "HQ Protocol — Own your likeness",
      description:
        "A design prototype exploring holder-defined terms, inspectable consent and human value return.",
    },
    business: {
      title: "For business — HQ Protocol",
      description:
        "A prototype for consent-forward human data, agent-readable terms and inspectable records.",
    },
    about: {
      title: "About — HQ Protocol",
      description:
        "The vision and current prototype for a human-held consent layer for the AI internet.",
    },
  };

  const journeyStates = {
    detected: {
      status: "Illustrative traces",
      asset: "Face + voice",
      use: "Public image, audio and text signals",
      term: "No consent on file",
      value: "Exposure detected",
      request: "Scanning public sources",
      code: 'demo.signal.detect(holder: "did:hqp:7f3c")',
      index: "01 / 05",
    },
    terms: {
      status: "Example terms",
      asset: "Face + voice + expertise",
      use: "AI training + research",
      term: "12 months",
      value: "Proposed holder share",
      request: "Holder controls use",
      code: 'demo.consent.set(use: ["training", "research"], term: "12 mo")',
      index: "02 / 05",
    },
    checked: {
      status: "Prototype check",
      asset: "Face + voice",
      use: "Model training",
      term: "12 months",
      value: "Agent request",
      request: "did:hqp:7f3c → verify",
      code: 'demo.receipts.verify("did:hqp:7f3c", use: "model-training")',
      index: "03 / 05",
    },
    issued: {
      status: "Example receipt",
      asset: "Voice",
      use: "Model training",
      term: "12 months",
      value: "Record DEMO_7F3C",
      request: "Illustrative signature",
      code: 'demo.receipt.preview(holder: "did:hqp:7f3c")',
      index: "04 / 05",
    },
    paid: {
      status: "Example payout",
      asset: "Voice · isiZulu",
      use: "Voice licence · isiZulu",
      term: "Per use",
      value: "Illustrative R 1,520",
      request: "No payment executed",
      code: 'demo.payout.preview(currency: "ZAR", executed: false)',
      index: "05 / 05",
    },
  };

  const journeyAliases = ["detected", "terms", "checked", "issued", "paid"];

  const audienceStates = {
    people: {
      kicker: "For people",
      title: "Your likeness can travel. Set the terms.",
      body:
        "See where your face, voice and work may appear. Decide what can be used, by whom, and for how long.",
      stat: "Most",
      statLabel: "is the proposed holder share for a licensed use; the operating split is not yet published.",
      points: [
        "Explore a sample exposure report",
        "Set permission by use and term",
        "Preview local-currency value return",
      ],
      cta: "Join as a person",
      role: "person",
      ctaRoute: null,
      receiptVariant: "issued",
      holder: "Person",
      permission: "Use + term",
      proof: "Prototype consent receipt",
      valueReturn: "Proposed local currency",
    },
    experts: {
      kicker: "For experts",
      title: "Human judgement should keep its author.",
      body:
        "Offer the knowledge AI teams need without losing attribution, terms or the record of how it was used.",
      stat: "Credited",
      statLabel: "work, prototype engagement records and terms kept beside each contribution.",
      points: [
        "Preview paid review and training work",
        "An illustrative record for each engagement",
        "Your expertise stays connected to you",
      ],
      cta: "Join as an expert",
      role: "expert",
      ctaRoute: null,
      receiptVariant: "issued",
      holder: "Expert",
      permission: "Engagement terms",
      proof: "Prototype contribution record",
      valueReturn: "Proposed paid work",
    },
    ai: {
      kicker: "For AI teams",
      title: "Human data with permission attached.",
      body:
        "Explore how a requester could inspect holder terms before a model trains, generates or pays.",
      stat: "One call",
      statLabel: "demonstrates an allowed or denied response, a licence term and an inspectable record.",
      points: [
        "Illustrative consent at the source",
        "Terms an agent could check",
        "A prototype record for a licensed use",
      ],
      cta: "Become a design partner",
      role: "business",
      ctaRoute: "business",
      businessCase: "training",
      receiptVariant: "allowed",
      holder: "Human source",
      permission: "Training terms",
      proof: "Prototype agent check",
      valueReturn: "Illustrative licence rule",
    },
    brands: {
      kicker: "For brands",
      title: "Make the real thing verifiable.",
      body:
        "Explore a record that approved domains, creators and assets could verify against—and unauthorised copies could not.",
      stat: "Inspectable",
      statLabel: "prototype domain, creator and publishing records for genuine campaigns.",
      points: [
        "Illustrative domain association",
        "Prototype records for approved assets",
        "A sample check before an ad runs",
      ],
      cta: "Join as a brand",
      role: "business",
      ctaRoute: "business",
      businessCase: "brand",
      receiptVariant: "issued",
      holder: "Brand + creator",
      permission: "Publishing scope",
      proof: "Prototype campaign record",
      valueReturn: "Inspectable trail",
    },
  };

  const businessCaseStates = {
    training: {
      kicker: "Prototype scenario / AI labs",
      title: "Consented training data, with the holder still visible.",
      body: "An illustrative request connects a specific use and term to one example holder record.",
      points: [
        "Example consent recorded at the source",
        "Language, use and duration remain attached",
        "A requester can inspect the prototype record",
      ],
      variant: "allowed",
      status: "Example allowed",
      holder: "Example holder",
      asset: "Voice + likeness",
      request: "Model training",
      term: "12 months · illustrative",
      decision: "Allowed · example",
      record: "DEMO_TRAIN_01",
      origin: "Illustrative holder submission",
      permissionEvidence: "Example holder-defined terms",
      provenanceRecord: "Prototype receipt",
      provenanceStatus: "No production verification performed",
    },
    agent: {
      kicker: "Prototype scenario / Agent teams",
      title: "A denied request should be as legible as an allowed one.",
      body: "The same illustrative holder terms stop an advertising request before the example agent acts.",
      points: [
        "Purpose checked before generation",
        "Denied reason travels with the response",
        "The holder's approved uses remain unchanged",
      ],
      variant: "denied",
      status: "Example denied",
      holder: "Example holder",
      asset: "Voice + likeness",
      request: "Advertising creative",
      term: "Not permitted",
      decision: "Denied · example",
      record: "DEMO_DENY_02",
      origin: "Illustrative agent request",
      permissionEvidence: "Example advertising restriction",
      provenanceRecord: "Prototype denial response",
      provenanceStatus: "No production enforcement performed",
    },
    brand: {
      kicker: "Prototype scenario / Brands",
      title: "Approved publishing can carry a record an unauthorised copy cannot verify against.",
      body: "An illustrative campaign links a domain, approved creator assets and publishing scope.",
      points: [
        "Example domain and creator association",
        "Approved asset scope remains attached",
        "A checkable prototype publishing record",
      ],
      variant: "issued",
      status: "Example issued",
      holder: "Example brand + creator",
      asset: "Campaign likeness",
      request: "Approved publishing",
      term: "Campaign term · illustrative",
      decision: "Issued · example",
      record: "DEMO_BRAND_03",
      origin: "Illustrative brand submission",
      permissionEvidence: "Example campaign scope",
      provenanceRecord: "Prototype publishing receipt",
      provenanceStatus: "No production domain check performed",
    },
  };

  const protocolPolicies = {
    training: { label: "Model training", allowed: true, slug: "model-training" },
    advertising: { label: "Advertising", allowed: false, slug: "advertising" },
  };

  const dialogVariants = {
    person: {
      title: "Put your name on the permission.",
      intro: "Request early access to the holder experience. This prototype only records your selection locally and sends nothing.",
    },
    expert: {
      title: "Bring human judgement—with terms attached.",
      intro: "Tell us you are exploring the expert path. This prototype does not submit your email or create an account.",
    },
    business: {
      title: "Shape the consent layer with us.",
      intro: "Request a design-partner conversation for consented data, agent checks or brand authenticity. Nothing is sent from this prototype.",
    },
    general: {
      title: "Enter the protocol early.",
      intro: "Choose the path you want to explore. This local design prototype does not submit your information.",
    },
  };

  const state = {
    route: "home",
    activeJourney: "detected",
    activeAudience: "people",
    activeBusinessCase: "training",
    activeProtocolStep: "request",
    activeProtocolPolicy: "training",
    lastDialogTrigger: null,
    menuOpen: false,
    journeyObserver: null,
    journeyScrollMode: false,
    journeyDesktopMode: null,
    journeyHorizontalLayout: null,
    journeyTransitionTimer: null,
    manualJourneyUntil: 0,
    pointerController: null,
    motionObserver: null,
    routeTransitionTarget: null,
    routeTransition: null,
    routeTransitionId: 0,
    audienceTransitionTimer: null,
    businessTransitionTimer: null,
    scrollFrame: 0,
    journeyScrollTarget: null,
    journeySettleTimer: null,
    journeyScrollEndHandler: null,
    lastJourneyScrollY: 0,
  };

  const all = (selector, root = doc) => Array.from(root.querySelectorAll(selector));
  const one = (selector, root = doc) => root.querySelector(selector);

  function normalizeRoute(hash = window.location.hash) {
    const match = hash.match(/^#\/(home|business|about)(?:\/|$|\?)/);
    return match ? match[1] : "home";
  }

  function updateMeta(route) {
    const meta = routeMeta[route] || routeMeta.home;
    doc.title = meta.title;
    const description = one('meta[name="description"]');
    if (description) description.setAttribute("content", meta.description);
  }

  function setMenu(open, { restoreFocus = false } = {}) {
    const toggle = one("[data-menu-toggle], .menu-toggle, .mobile-menu-toggle");
    const menu = one("[data-mobile-menu], .mobile-navigation");
    const wasOpen = state.menuOpen;
    state.menuOpen = Boolean(open);
    doc.body.classList.toggle("menu-open", state.menuOpen);
    doc.body.dataset.menuOpen = state.menuOpen ? "true" : "false";
    if (toggle) {
      toggle.setAttribute("aria-expanded", state.menuOpen ? "true" : "false");
      const expandedLabel = toggle.dataset.closeLabel || "Close menu";
      const collapsedLabel = toggle.dataset.openLabel || "Open menu";
      toggle.setAttribute("aria-label", state.menuOpen ? expandedLabel : collapsedLabel);
    }
    if (menu) {
      menu.hidden = !state.menuOpen;
      menu.setAttribute("aria-hidden", state.menuOpen ? "false" : "true");
    }
    [one("main"), one(".site-footer")].forEach((region) => {
      if (region && "inert" in region) region.inert = state.menuOpen;
    });
    if (!state.menuOpen && wasOpen && restoreFocus && toggle) {
      window.requestAnimationFrame(() => toggle.focus({ preventScroll: true }));
    }
  }

  function focusRouteHeading(route) {
    const panel = one(`[data-route="${route}"]`);
    if (!panel) return;
    const heading = one("h1", panel);
    if (!heading) return;
    heading.setAttribute("tabindex", "-1");
    heading.focus({ preventScroll: true });
  }

  function resetRouteScroll() {
    const root = doc.documentElement;
    const previousBehavior = root.style.scrollBehavior;
    root.style.scrollBehavior = "auto";
    window.scrollTo(0, 0);
    window.requestAnimationFrame(() => {
      root.style.scrollBehavior = previousBehavior;
    });
  }

  function renderRoute(route, { focus = false } = {}) {
    const nextRoute = routeOrder.includes(route) ? route : "home";
    const changed = state.route !== nextRoute;
    state.route = nextRoute;
    doc.body.dataset.currentRoute = nextRoute;

    all("[data-route]").forEach((panel) => {
      const active = panel.dataset.route === nextRoute;
      panel.hidden = !active;
      panel.classList.toggle("is-active", active);
      panel.setAttribute("aria-hidden", active ? "false" : "true");
      if ("inert" in panel) panel.inert = !active;
    });

    all("[data-route-link]").forEach((link) => {
      const active = link.dataset.routeLink === nextRoute;
      if (active) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });

    updateMeta(nextRoute);
    setMenu(false);

    if (changed) {
      if (nextRoute === "home") {
        state.journeyScrollTarget = null;
        state.manualJourneyUntil = 0;
        state.lastJourneyScrollY = 0;
        setJourney("detected", { source: "route" });
      }
      resetRouteScroll();
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          resetRouteScroll();
          if (focus) focusRouteHeading(nextRoute);
        });
      });
    }

    doc.dispatchEvent(
      new CustomEvent("hqp:routechange", { detail: { route: nextRoute } })
    );
  }

  function renderRouteWithTransition(route, options = {}) {
    const nextRoute = routeOrder.includes(route) ? route : "home";
    const canTransition =
      state.route !== nextRoute &&
      !state.menuOpen &&
      !reducedMotion.matches &&
      typeof doc.startViewTransition === "function";

    if (!canTransition) {
      renderRoute(nextRoute, options);
      return;
    }

    state.routeTransition?.skipTransition?.();
    const transitionId = ++state.routeTransitionId;
    doc.documentElement.classList.add("route-transition-running");
    state.routeTransitionTarget = nextRoute;
    const transition = doc.startViewTransition(() => renderRoute(nextRoute, options));
    state.routeTransition = transition;
    const finishTransition = () => {
      if (transitionId !== state.routeTransitionId) return;
      state.routeTransition = null;
      doc.documentElement.classList.remove("route-transition-running");
      if (state.routeTransitionTarget === nextRoute) state.routeTransitionTarget = null;
    };
    transition.finished.then(finishTransition, finishTransition);
  }

  function navigate(route, { replace = false, focus = true } = {}) {
    const nextRoute = routeOrder.includes(route) ? route : "home";
    const nextHash = `#/${nextRoute}`;
    if (window.location.hash === nextHash) {
      const menuWasOpen = state.menuOpen;
      renderRouteWithTransition(nextRoute, { focus });
      resetRouteScroll();
      window.requestAnimationFrame(() => window.requestAnimationFrame(resetRouteScroll));
      if (focus || menuWasOpen) {
        window.requestAnimationFrame(() => focusRouteHeading(nextRoute));
      }
      return;
    }
    if (replace) window.history.replaceState(null, "", nextHash);
    else window.history.pushState(null, "", nextHash);
    renderRouteWithTransition(nextRoute, { focus });
  }

  function journeyKey(raw) {
    if (raw in journeyStates) return raw;
    const numeric = Number(raw);
    return Number.isInteger(numeric) && journeyAliases[numeric]
      ? journeyAliases[numeric]
      : "detected";
  }

  function writeText(selector, value, root = doc) {
    all(selector, root).forEach((element) => {
      element.textContent = value;
    });
  }

  function writeChangedText(selector, value, root = doc) {
    all(selector, root).forEach((element) => {
      if (element.textContent === value) return;
      element.textContent = value;
      if (reducedMotion.matches || typeof element.animate !== "function") return;
      element.getAnimations().forEach((animation) => animation.cancel());
      element.animate(
        [
          { opacity: 0.3, transform: "translateY(3px)" },
          { opacity: 1, transform: "translateY(0)" },
        ],
        { duration: 240, easing: "cubic-bezier(.2,.75,.25,1)" }
      );
    });
  }

  function journeyUsesManualControl() {
    return (
      reducedMotion.matches ||
      compactJourney.matches ||
      shortJourney.matches ||
      coarsePointer.matches ||
      !finePointer.matches
    );
  }

  function centerJourneyTab(button, behavior = "smooth") {
    const strip = button?.closest("[data-journey-tabs]");
    if (!strip) return;
    const left = button.offsetLeft - (strip.clientWidth - button.offsetWidth) / 2;
    strip.scrollTo({ left: Math.max(0, left), behavior });
  }

  function setJourney(rawState, { focus = false, source = "program" } = {}) {
    const key = journeyKey(rawState);
    const content = journeyStates[key];
    const buttons = all("[data-journey-step]");
    const stage = one(".journey-stage, [data-journey-stage]");
    const previousKey = state.activeJourney;
    state.activeJourney = key;
    if (source === "manual") state.manualJourneyUntil = performance.now() + 1400;

    buttons.forEach((button) => {
      const active = journeyKey(button.dataset.journeyStep) === key;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-selected", active ? "true" : "false");
      button.setAttribute("tabindex", active ? "0" : "-1");
      if (active && focus) button.focus({ preventScroll: true });
    });

    if (stage) {
      stage.dataset.state = key;
      stage.dataset.step = key === "checked" ? "request" : key === "issued" ? "receipt" : key;
      stage.dataset.activeStep = String(journeyAliases.indexOf(key));
      stage.setAttribute("aria-label", `Consent journey: ${content.status}`);
      const activeButton = buttons.find(
        (button) => journeyKey(button.dataset.journeyStep) === key
      );
      if (activeButton?.id) stage.setAttribute("aria-labelledby", activeButton.id);
      stage.classList.toggle("is-state-changing", previousKey !== key);
      window.clearTimeout(state.journeyTransitionTimer);
      state.journeyTransitionTimer = window.setTimeout(() => {
        stage.classList.remove("is-state-changing");
      }, reducedMotion.matches ? 0 : 420);
    }

    const journeyReceipt = one(".consent-receipt--journey");
    if (journeyReceipt) journeyReceipt.dataset.receiptVariant = key;

    writeChangedText("[data-journey-index]", content.index);
    writeChangedText("#journey-step-count", content.index);
    writeChangedText("#journey-status", content.status);
    writeChangedText("#journey-asset", content.asset);
    writeChangedText("#journey-use", content.use);
    writeChangedText("#journey-term", content.term);
    writeChangedText("#journey-value", content.value);
    writeChangedText("#journey-code", content.code);

    const activeButton = buttons.find(
      (button) => journeyKey(button.dataset.journeyStep) === key
    );
    if (activeButton) {
      writeChangedText("#journey-kicker", activeButton.dataset.stepLabel || content.status);
      writeChangedText("#journey-stage-title", activeButton.dataset.stepTitle || content.status);
      writeChangedText("#journey-stage-copy", activeButton.dataset.stepCopy || content.request);
      if (source === "manual" && journeyUsesManualControl()) {
        centerJourneyTab(activeButton, reducedMotion.matches ? "auto" : "smooth");
      }
    }
    const progress = one("[data-journey-progress]");
    if (progress) {
      const percent = ((journeyAliases.indexOf(key) + 1) / journeyAliases.length) * 100;
      progress.style.width = `${percent}%`;
    }

    if (source === "manual") {
      writeText("[data-journey-announcer]", `${content.index}. ${content.status}. ${content.request}`);
    }

    doc.dispatchEvent(
      new CustomEvent("hqp:journeychange", { detail: { state: key, ...content } })
    );
  }

  function setupJourneyKeyboard(buttons) {
    buttons.forEach((button, index) => {
      button.addEventListener("keydown", (event) => {
        let next = null;
        const horizontal = button.closest("[role=tablist]")?.getAttribute("aria-orientation") === "horizontal";
        if ((horizontal && event.key === "ArrowRight") || (!horizontal && event.key === "ArrowDown")) {
          next = (index + 1) % buttons.length;
        } else if ((horizontal && event.key === "ArrowLeft") || (!horizontal && event.key === "ArrowUp")) {
          next = (index - 1 + buttons.length) % buttons.length;
        } else if (event.key === "Home") {
          next = 0;
        } else if (event.key === "End") {
          next = buttons.length - 1;
        }
        if (next === null) return;
        event.preventDefault();
        const key = journeyKey(buttons[next].dataset.journeyStep);
        setJourney(key, { focus: true, source: "manual" });
        if (!journeyUsesManualControl()) scrollToJourneyMarker(key);
      });
    });
  }

  function scrollToJourneyMarker(rawKey) {
    const key = journeyKey(rawKey);
    const marker = one(`[data-journey-marker="${key}"]`);
    if (!marker || journeyUsesManualControl()) return;
    const rect = marker.getBoundingClientRect();
    const target = Math.max(
      0,
      window.scrollY + rect.top + rect.height * 0.5 - window.innerHeight * 0.46
    );
    state.journeyScrollTarget = key;
    state.manualJourneyUntil = Number.POSITIVE_INFINITY;
    if (state.journeyScrollEndHandler) {
      window.removeEventListener("scrollend", state.journeyScrollEndHandler);
    }
    const settleJourneyScroll = () => {
      if (state.journeyScrollTarget !== key) return;
      state.journeyScrollTarget = null;
      state.manualJourneyUntil = performance.now() + 180;
      if (state.journeyScrollEndHandler) {
        window.removeEventListener("scrollend", state.journeyScrollEndHandler);
        state.journeyScrollEndHandler = null;
      }
      window.clearTimeout(state.journeySettleTimer);
    };
    state.journeyScrollEndHandler = settleJourneyScroll;
    if ("onscrollend" in window && !reducedMotion.matches) {
      window.addEventListener("scrollend", settleJourneyScroll, { once: true });
    }
    window.scrollTo({ top: target, behavior: reducedMotion.matches ? "auto" : "smooth" });
    window.clearTimeout(state.journeySettleTimer);
    state.journeySettleTimer = window.setTimeout(
      settleJourneyScroll,
      reducedMotion.matches ? 0 : 1600
    );
  }

  function disconnectJourneyObserver() {
    if (state.journeyObserver) state.journeyObserver.disconnect();
    state.journeyObserver = null;
    state.journeyScrollMode = false;
  }

  function setupJourneyObserver() {
    disconnectJourneyObserver();
    if (journeyUsesManualControl()) return;
    const markers = all("[data-journey-marker]");
    state.journeyScrollMode = markers.length > 0;
    state.lastJourneyScrollY = window.scrollY;
    updateJourneyFromScroll();
  }

  function updateJourneyFromScroll() {
    if (!state.journeyScrollMode || journeyUsesManualControl()) return;
    if (performance.now() < state.manualJourneyUntil) return;
    const markers = all("[data-journey-marker]");
    if (!markers.length || markers[0].closest("[hidden]")) return;
    const scrollY = window.scrollY;
    const direction = scrollY >= state.lastJourneyScrollY ? 1 : -1;
    const anchor = window.innerHeight * 0.46;
    const hysteresis = 36;
    let index = Math.max(0, journeyAliases.indexOf(state.activeJourney));
    if (direction > 0) {
      while (
        index < markers.length - 1 &&
        markers[index + 1].getBoundingClientRect().top <= anchor - hysteresis
      ) index += 1;
    } else {
      while (
        index > 0 &&
        markers[index].getBoundingClientRect().top >= anchor + hysteresis
      ) index -= 1;
    }
    state.lastJourneyScrollY = scrollY;
    const key = journeyKey(markers[index].dataset.journeyMarker);
    if (key !== state.activeJourney) setJourney(key, { source: "scroll" });
  }

  function syncResponsiveJourney() {
    const automaticMode = !journeyUsesManualControl();
    const horizontalLayout = compactJourney.matches;
    if (
      state.journeyDesktopMode === automaticMode &&
      state.journeyHorizontalLayout === horizontalLayout
    ) return;
    state.journeyDesktopMode = automaticMode;
    state.journeyHorizontalLayout = horizontalLayout;
    const tabs = one("[data-journey-tabs]");
    if (tabs) tabs.setAttribute("aria-orientation", horizontalLayout ? "horizontal" : "vertical");
    setupJourneyObserver();
    if (horizontalLayout) {
      const activeButton = one("[data-journey-step][aria-selected=\"true\"]");
      centerJourneyTab(activeButton, "auto");
    }
  }

  function audienceKey(raw) {
    if (raw === "ai-teams" || raw === "teams" || raw === "buyers") return "ai";
    return raw in audienceStates ? raw : "people";
  }

  function setAudience(rawAudience, { focus = false } = {}) {
    const key = audienceKey(rawAudience);
    const content = audienceStates[key];
    const tabs = all("[data-audience]");
    const panels = all("[data-audience-panel], .audience-panel");
    state.activeAudience = key;

    tabs.forEach((tab) => {
      const active = audienceKey(tab.dataset.audience) === key;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", active ? "true" : "false");
      tab.setAttribute("tabindex", active ? "0" : "-1");
      if (active && focus) tab.focus({ preventScroll: true });
    });

    let activePanel = null;
    panels.forEach((panel) => {
      const isLivePanel = panel.dataset.audiencePanel === "live";
      const panelKey = audienceKey(panel.dataset.audiencePanel || panel.dataset.audience);
      const active = isLivePanel || panelKey === key;
      panel.hidden = !active;
      panel.classList.toggle("is-active", active);
      panel.setAttribute("aria-hidden", active ? "false" : "true");
      if ("inert" in panel) panel.inert = !active;
      if (active) activePanel = panel;
    });
    const activeTab = tabs.find((tab) => audienceKey(tab.dataset.audience) === key);
    if (activeTab && focus && compactJourney.matches) {
      activeTab.scrollIntoView({
        behavior: reducedMotion.matches ? "auto" : "smooth",
        block: "nearest",
        inline: "center",
      });
    }
    if (activePanel) {
      activePanel.setAttribute("aria-label", content.kicker);
      activePanel.dataset.receiptVariant = content.receiptVariant;
      if (activeTab?.id) activePanel.setAttribute("aria-labelledby", activeTab.id);
      window.clearTimeout(state.audienceTransitionTimer);
      activePanel.classList.remove("is-updating");
      window.requestAnimationFrame(() => activePanel.classList.add("is-updating"));
      state.audienceTransitionTimer = window.setTimeout(() => {
        activePanel?.classList.remove("is-updating");
      }, reducedMotion.matches ? 0 : 360);
    }
    const contentRoot = activePanel || doc;
    writeChangedText("[data-audience-kicker]", content.kicker, contentRoot);
    writeChangedText("[data-audience-title]", content.title, contentRoot);
    writeChangedText("[data-audience-body]", content.body, contentRoot);
    writeChangedText("[data-audience-stat]", content.stat, contentRoot);
    writeChangedText("[data-audience-stat-label]", content.statLabel, contentRoot);
    writeChangedText("[data-audience-cta-label]", content.cta, contentRoot);
    writeChangedText("[data-audience-holder]", content.holder, contentRoot);
    writeChangedText("[data-audience-permission]", content.permission, contentRoot);
    writeChangedText("[data-audience-proof]", content.proof, contentRoot);
    writeChangedText("[data-audience-return]", content.valueReturn, contentRoot);

    all("[data-audience-point]", contentRoot).forEach((point, index) => {
      const requested = Number(point.dataset.audiencePoint);
      const value = content.points[Number.isFinite(requested) ? requested : index] || "";
      if (point.textContent !== value) point.textContent = value;
    });
    all("[data-audience-cta]", contentRoot).forEach((cta) => {
      cta.dataset.role = content.role;
      if (content.ctaRoute) cta.dataset.ctaRoute = content.ctaRoute;
      else delete cta.dataset.ctaRoute;
      if (content.businessCase) cta.dataset.businessCase = content.businessCase;
      else delete cta.dataset.businessCase;
      cta.setAttribute("aria-label", content.cta);
    });

    doc.dispatchEvent(
      new CustomEvent("hqp:audiencechange", { detail: { audience: key, ...content } })
    );
  }

  function setupAudienceKeyboard(tabs) {
    tabs.forEach((tab, index) => {
      tab.addEventListener("keydown", (event) => {
        let next = null;
        if (event.key === "ArrowRight") {
          next = (index + 1) % tabs.length;
        } else if (event.key === "ArrowLeft") {
          next = (index - 1 + tabs.length) % tabs.length;
        } else if (event.key === "Home") {
          next = 0;
        } else if (event.key === "End") {
          next = tabs.length - 1;
        }
        if (next === null) return;
        event.preventDefault();
        setAudience(tabs[next].dataset.audience, { focus: true });
      });
    });
  }

  function setupHorizontalKeyboard(buttons, activate) {
    buttons.forEach((button, index) => {
      button.addEventListener("keydown", (event) => {
        let next = null;
        if (event.key === "ArrowRight") next = (index + 1) % buttons.length;
        else if (event.key === "ArrowLeft") next = (index - 1 + buttons.length) % buttons.length;
        else if (event.key === "Home") next = 0;
        else if (event.key === "End") next = buttons.length - 1;
        if (next === null) return;
        event.preventDefault();
        buttons[next].focus({ preventScroll: true });
        activate(buttons[next]);
      });
    });
  }

  function setBusinessCase(rawKey, { focus = false } = {}) {
    const key = rawKey in businessCaseStates ? rawKey : "training";
    const content = businessCaseStates[key];
    const buttons = all("[data-business-case]");
    const panel = one("#business-usecase-panel");
    const receipt = one("[data-business-receipt]");
    state.activeBusinessCase = key;

    buttons.forEach((button) => {
      const active = button.dataset.businessCase === key;
      button.setAttribute("aria-pressed", active ? "true" : "false");
      button.classList.toggle("is-active", active);
      if (active && focus) button.focus({ preventScroll: true });
    });

    if (panel) {
      window.clearTimeout(state.businessTransitionTimer);
      panel.classList.remove("is-updating");
      window.requestAnimationFrame(() => panel.classList.add("is-updating"));
      state.businessTransitionTimer = window.setTimeout(() => {
        panel.classList.remove("is-updating");
      }, reducedMotion.matches ? 0 : 360);
    }
    if (receipt) receipt.dataset.receiptVariant = content.variant;

    writeChangedText("[data-business-kicker]", content.kicker, panel || doc);
    writeChangedText("[data-business-title]", content.title, panel || doc);
    writeChangedText("[data-business-body]", content.body, panel || doc);
    writeChangedText("[data-business-status]", content.status, panel || doc);
    writeChangedText("[data-business-holder]", content.holder, panel || doc);
    writeChangedText("[data-business-asset]", content.asset, panel || doc);
    writeChangedText("[data-business-request]", content.request, panel || doc);
    writeChangedText("[data-business-term]", content.term, panel || doc);
    writeChangedText("[data-business-decision]", content.decision, panel || doc);
    writeChangedText("[data-business-record]", content.record, panel || doc);
    writeChangedText("[data-provenance-origin]", content.origin, panel || doc);
    writeChangedText("[data-provenance-permission]", content.permissionEvidence, panel || doc);
    writeChangedText("[data-provenance-record]", content.provenanceRecord, panel || doc);
    writeChangedText("[data-provenance-status]", content.provenanceStatus, panel || doc);
    all("[data-business-point]", panel || doc).forEach((point, index) => {
      const requested = Number(point.dataset.businessPoint);
      point.textContent = content.points[Number.isFinite(requested) ? requested : index] || "";
    });
    writeText(
      "[data-business-announcement]",
      `${content.kicker}. ${content.status}. ${content.request}.`,
      panel || doc
    );
  }

  function protocolContent(step, policyKey) {
    const policy = protocolPolicies[policyKey] || protocolPolicies.training;
    const allowed = policy.allowed;
    const base = { use: policy.label };
    if (step === "decision") {
      return {
        ...base,
        index: "02 / DECISION",
        variant: allowed ? "allowed" : "denied",
        status: allowed ? "Example allowed" : "Example denied",
        kicker: "Illustrative decision",
        title: allowed ? "The example terms allow this defined use." : "The example terms stop this request.",
        copy: allowed ? "The purpose and term match the illustrative holder policy." : "Advertising is outside the illustrative holder's approved uses.",
        decision: allowed ? "Allowed · example" : "Denied · example",
        record: "DEMO_DECISION_02",
        value: allowed ? "Example rule may continue" : "Not applicable",
        footer: "Prototype comparison · no enforcement performed",
        payload: `policy.check({\n  use: "${policy.slug}",\n  result: "${allowed ? "allowed" : "denied"}",\n  production: false\n})`,
      };
    }
    if (step === "receipt") {
      return {
        ...base,
        index: "03 / RECEIPT",
        variant: allowed ? "issued" : "denied",
        status: allowed ? "Example issued" : "Example denial record",
        kicker: "Illustrative record",
        title: allowed ? "The permitted use becomes one visible record." : "The denial remains visible and inspectable.",
        copy: allowed ? "Holder, purpose, term and value-return rule stay attached in the demonstration." : "The reason for stopping the request remains attached in the demonstration.",
        decision: allowed ? "Issued · example" : "Denied · example",
        record: allowed ? "DEMO_RECEIPT_03" : "DEMO_DENIAL_03",
        value: allowed ? "Illustrative rule attached" : "No value event",
        footer: "Prototype record · no receipt issued",
        payload: `record.preview({\n  id: "${allowed ? "DEMO_RECEIPT_03" : "DEMO_DENIAL_03"}",\n  state: "${allowed ? "issued" : "denied"}",\n  signature: "illustrative"\n})`,
      };
    }
    if (step === "payout") {
      return {
        ...base,
        index: "04 / PAYOUT",
        variant: allowed ? "paid" : "denied",
        status: allowed ? "Example instruction" : "Request stopped",
        kicker: "Illustrative value return",
        title: allowed ? "An example payout instruction closes the loop." : "A denied use creates no payout instruction.",
        copy: allowed ? "The prototype shows the rule that could return value; it does not move money." : "The demonstration stops before use, receipt issuance or value return.",
        decision: allowed ? "Allowed · example" : "Denied · example",
        record: allowed ? "DEMO_PAYOUT_04" : "DEMO_STOPPED_04",
        value: allowed ? "Example payout instruction" : "Not applicable",
        footer: allowed ? "Prototype state · no payment executed" : "Prototype state · request stopped",
        payload: `payout.preview({\n  receipt: "${allowed ? "DEMO_RECEIPT_03" : "none"}",\n  instruction: "${allowed ? "illustrative" : "not-applicable"}",\n  executed: false\n})`,
      };
    }
    return {
      ...base,
      index: "01 / REQUEST",
      variant: "checked",
      status: "Prototype request",
      kicker: "Illustrative request",
      title: "A requester names the asset, purpose and term.",
      copy: "No decision is implied until the example holder terms are checked.",
      decision: "Pending check",
      record: "DEMO_REQUEST_01",
      value: "Illustrative rule attached",
      footer: "Prototype state · no request sent",
      payload: `request.create({\n  holder: "did:hqp:demo",\n  asset: "voice + likeness",\n  use: "${policy.slug}",\n  term: "12 months"\n})`,
    };
  }

  function setProtocolDemo(rawStep = state.activeProtocolStep, rawPolicy = state.activeProtocolPolicy, { focus = false } = {}) {
    const step = ["request", "decision", "receipt", "payout"].includes(rawStep) ? rawStep : "request";
    const policy = rawPolicy in protocolPolicies ? rawPolicy : "training";
    const content = protocolContent(step, policy);
    const stage = one("#protocol-demo-stage");
    const protocolScene = stage?.closest(".business-protocol");
    state.activeProtocolStep = step;
    state.activeProtocolPolicy = policy;
    if (protocolScene) {
      protocolScene.dataset.awardStep = step;
      protocolScene.dataset.awardPolicy = policy;
    }

    all("[data-protocol-step]").forEach((button) => {
      const active = button.dataset.protocolStep === step;
      button.setAttribute("aria-selected", active ? "true" : "false");
      button.setAttribute("tabindex", active ? "0" : "-1");
      if (active && focus) button.focus({ preventScroll: true });
    });
    all("[data-protocol-policy]").forEach((button) => {
      const active = button.dataset.protocolPolicy === policy;
      button.setAttribute("aria-pressed", active ? "true" : "false");
    });
    if (stage) {
      const activeStepButton = one(`[data-protocol-step="${step}"]`);
      stage.dataset.protocolState = step;
      stage.dataset.receiptVariant = content.variant;
      if (activeStepButton?.id) stage.setAttribute("aria-labelledby", activeStepButton.id);
      if (!reducedMotion.matches && typeof stage.animate === "function") {
        stage.getAnimations().forEach((animation) => animation.cancel());
        stage.animate(
          [{ opacity: 0.72, transform: "translateY(5px)" }, { opacity: 1, transform: "translateY(0)" }],
          { duration: 300, easing: "cubic-bezier(.2,.75,.25,1)" }
        );
      }
    }
    writeChangedText("[data-protocol-index]", content.index, stage || doc);
    writeChangedText("[data-protocol-status]", content.status, stage || doc);
    writeChangedText("[data-protocol-kicker]", content.kicker, stage || doc);
    writeChangedText("[data-protocol-title]", content.title, stage || doc);
    writeChangedText("[data-protocol-copy]", content.copy, stage || doc);
    writeChangedText("[data-protocol-payload]", content.payload, stage || doc);
    writeChangedText("[data-protocol-use]", content.use, stage || doc);
    writeChangedText("[data-protocol-decision]", content.decision, stage || doc);
    writeChangedText("[data-protocol-record]", content.record, stage || doc);
    writeChangedText("[data-protocol-value]", content.value, stage || doc);
    writeChangedText("[data-protocol-footer]", content.footer, stage || doc);
    writeText("[data-protocol-announcement]", `${content.index}. ${content.status}. ${content.title}`);
    doc.dispatchEvent(
      new CustomEvent("hqp:protocolchange", {
        detail: { step, policy, variant: content.variant, status: content.status },
      })
    );
  }

  function openDialog(trigger, roleSource = trigger) {
    const dialog = one("#waitlist-dialog");
    if (!dialog) return;
    state.lastDialogTrigger = trigger || doc.activeElement;

    let requestedRole = roleSource && roleSource.dataset ? roleSource.dataset.role : "";
    if (!requestedRole && state.route === "business") requestedRole = "business";
    if (requestedRole === "buyer" || requestedRole === "brand") requestedRole = "business";
    const dialogVariant = dialogVariants[requestedRole] || dialogVariants.general;
    writeText("#waitlist-title", dialogVariant.title, dialog);
    writeText("[data-dialog-intro]", dialogVariant.intro, dialog);
    dialog.dataset.dialogVariant = requestedRole || "general";
    const existingStatus = one("#waitlist-status", dialog);
    if (existingStatus) existingStatus.textContent = "";
    if (requestedRole) {
      const role = one(`[name="role"][value="${requestedRole}"]`, dialog);
      if (role) role.checked = true;
    }

    doc.body.classList.add("dialog-open");

    if (typeof dialog.showModal === "function") {
      if (!dialog.open) dialog.showModal();
    } else {
      dialog.setAttribute("open", "");
      dialog.classList.add("is-open");
    }

    window.requestAnimationFrame(() => {
      const title = one("#waitlist-title", dialog);
      if (title) {
        title.setAttribute("tabindex", "-1");
        title.focus({ preventScroll: true });
      }
    });
  }

  function closeDialog() {
    const dialog = one("#waitlist-dialog");
    if (!dialog) return;
    if (typeof dialog.close === "function" && dialog.open) dialog.close();
    else {
      dialog.removeAttribute("open");
      dialog.classList.remove("is-open");
      doc.body.classList.remove("dialog-open");
      restoreDialogFocus();
    }
  }

  function restoreDialogFocus() {
    const trigger = state.lastDialogTrigger;
    state.lastDialogTrigger = null;
    if (trigger && typeof trigger.focus === "function" && doc.contains(trigger)) {
      trigger.focus({ preventScroll: true });
    }
  }

  function setupDialog() {
    const dialog = one("#waitlist-dialog");
    if (!dialog) return;
    dialog.addEventListener("close", () => {
      doc.body.classList.remove("dialog-open");
      restoreDialogFocus();
    });
    dialog.addEventListener("cancel", () => {
      doc.body.classList.remove("dialog-open");
    });
    dialog.addEventListener("click", (event) => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      const inside =
        event.clientX >= rect.left &&
        event.clientX <= rect.right &&
        event.clientY >= rect.top &&
        event.clientY <= rect.bottom;
      if (!inside) closeDialog();
    });

    const form = one("[data-waitlist-form]", dialog) || one("form", dialog);
    if (!form) return;
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (typeof form.reportValidity === "function" && !form.reportValidity()) return;
      const status =
        one("[data-form-status], .form-status, #waitlist-status", form) ||
        one("[data-form-status], .form-status, #waitlist-status", dialog);
      if (status) {
        status.textContent =
          "Prototype complete — nothing was sent or saved. A live version would submit this access request.";
        status.hidden = false;
        status.setAttribute("role", "status");
        status.setAttribute("aria-live", "polite");
      }
    });
  }

  function setupSignalPointer() {
    if (state.pointerController) state.pointerController.abort();
    state.pointerController = null;
    const variables = [
      "--field-x",
      "--field-y",
      "--portrait-x",
      "--portrait-y",
      "--map-x",
      "--map-y",
      "--receipt-x",
      "--receipt-y",
    ];
    all(".signal-stage").forEach((stage) => {
      variables.forEach((property) => stage.style.setProperty(property, "0px"));
    });
    if (reducedMotion.matches || !finePointer.matches) return;
    const controller = new AbortController();
    state.pointerController = controller;
    all(".signal-stage").forEach((stage) => {
      let bounds = stage.getBoundingClientRect();
      let latestEvent = null;
      let pointerFrame = 0;
      const resizeObserver = "ResizeObserver" in window
        ? new ResizeObserver(() => { bounds = stage.getBoundingClientRect(); })
        : null;
      resizeObserver?.observe(stage);
      controller.signal.addEventListener("abort", () => resizeObserver?.disconnect(), { once: true });

      const renderPointer = () => {
        pointerFrame = 0;
        if (!latestEvent || bounds.width <= 0 || bounds.height <= 0) return;
        const x = Math.min(1, Math.max(0, (latestEvent.clientX - bounds.left) / bounds.width));
        const y = Math.min(1, Math.max(0, (latestEvent.clientY - bounds.top) / bounds.height));
        const nx = x - 0.5;
        const ny = y - 0.5;
        stage.style.setProperty("--field-x", `${(-nx * 12).toFixed(2)}px`);
        stage.style.setProperty("--field-y", `${(-ny * 12).toFixed(2)}px`);
        stage.style.setProperty("--portrait-x", `${(nx * 14).toFixed(2)}px`);
        stage.style.setProperty("--portrait-y", `${(ny * 11).toFixed(2)}px`);
        stage.style.setProperty("--map-x", `${(nx * 24).toFixed(2)}px`);
        stage.style.setProperty("--map-y", `${(ny * 17).toFixed(2)}px`);
        stage.style.setProperty("--receipt-x", `${(-nx * 22).toFixed(2)}px`);
        stage.style.setProperty("--receipt-y", `${(-ny * 16).toFixed(2)}px`);
      };

      stage.addEventListener("pointerenter", () => {
        bounds = stage.getBoundingClientRect();
      }, { signal: controller.signal });
      stage.addEventListener("pointermove", (event) => {
        if (event.pointerType === "touch") return;
        latestEvent = event;
        if (!pointerFrame) pointerFrame = window.requestAnimationFrame(renderPointer);
      }, { signal: controller.signal });
      stage.addEventListener("pointerleave", () => {
        latestEvent = null;
        if (pointerFrame) window.cancelAnimationFrame(pointerFrame);
        pointerFrame = 0;
        variables.forEach((property) => stage.style.setProperty(property, "0px"));
      }, { signal: controller.signal });
    });
  }

  function setupReveals() {
    const riseTargets = all([
      ".stakes-scene__intro",
      ".stakes-scene__human",
      ".stakes-scene__facts",
      ".stakes-scene__resolution",
      ".journey-intro",
      ".journey-shell",
      ".value-statement",
      ".ledger-comparison",
      ".audience-heading",
      ".audience-selector",
      ".audience-panels",
      ".faq-section > div",
      ".buyer-paths .section-heading",
      ".business-usecase-shell",
      ".market-proof > div",
      ".proof-grid",
      ".partner-action > *",
      ".about-manifesto > *",
      ".principles > *",
      ".stewardship-intro",
      ".stewardship-ledger",
      ".prototype-disclosure",
      ".contact-section > *",
    ].join(","));
    const visualTargets = all([
      ".signal-stage",
      ".stakes-scene__portrait",
      ".technical-copy",
      ".verification-console",
      ".business-hero-copy",
      ".business-network",
      ".business-protocol-copy",
      ".protocol-demo-stage",
      ".about-hero-copy",
      ".about-portrait",
      ".purpose-signal",
      ".purpose-scene > div:last-child",
    ].join(","));

    riseTargets.forEach((item, index) => {
      item.dataset.reveal = "rise";
      item.style.setProperty("--reveal-delay", `${(index % 3) * 45}ms`);
    });
    visualTargets.forEach((item, index) => {
      item.dataset.reveal = "scale";
      item.style.setProperty("--reveal-delay", `${(index % 2) * 70}ms`);
    });

    const revealItems = all("[data-reveal]");
    if (!revealItems.length) return;
    doc.documentElement.classList.add("reveal-ready");
    if (reducedMotion.matches || !("IntersectionObserver" in window)) {
      revealItems.forEach((item) => item.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.12 }
    );
    revealItems.forEach((item) => observer.observe(item));
  }

  function setupMotionVisibility() {
    if (state.motionObserver) state.motionObserver.disconnect();
    state.motionObserver = null;
    const scopes = all(
      ".signal-stage, .journey-stage, .business-network, .protocol-demo-stage, .final-signal, .purpose-signal"
    );
    scopes.forEach((scope) => scope.classList.remove("is-motion-paused"));
    if (reducedMotion.matches || !("IntersectionObserver" in window)) return;

    state.motionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle("is-motion-paused", !entry.isIntersecting);
        });
      },
      { rootMargin: "18% 0px 18% 0px", threshold: 0.01 }
    );
    scopes.forEach((scope) => state.motionObserver.observe(scope));
  }

  function setupFaq() {
    const groups = all("[data-faq-list]");
    const fallbackGroups = groups.length ? groups : [doc];
    fallbackGroups.forEach((group) => {
      const items = all("details[data-faq], details.faq-item, .faq-list details", group);
      items.forEach((item) => {
        item.addEventListener("toggle", () => {
          if (!item.open) return;
          items.forEach((other) => {
            if (other !== item) other.open = false;
          });
        });
      });
    });
  }

  function updateScrollState() {
    const max = Math.max(1, doc.documentElement.scrollHeight - window.innerHeight);
    const progress = Math.min(1, Math.max(0, window.scrollY / max));
    updateJourneyFromScroll();
    doc.documentElement.style.setProperty("--page-progress", progress.toFixed(4));
    const header = one(".site-header");
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 20);
  }

  function scheduleScrollState() {
    if (state.scrollFrame) return;
    state.scrollFrame = window.requestAnimationFrame(() => {
      state.scrollFrame = 0;
      updateScrollState();
    });
  }

  function bindEvents() {
    doc.addEventListener("click", (event) => {
      const routeLink = event.target.closest("[data-route-link]");
      if (routeLink) {
        const route = routeLink.dataset.routeLink;
        if (routeOrder.includes(route)) {
          event.preventDefault();
          navigate(route);
          return;
        }
      }

      const scrollTrigger = event.target.closest("[data-scroll-target]");
      if (scrollTrigger) {
        const target = doc.getElementById(scrollTrigger.dataset.scrollTarget);
        if (target) {
          event.preventDefault();
          target.scrollIntoView({
            block: "start",
            behavior: reducedMotion.matches ? "auto" : "smooth",
          });
          return;
        }
      }

      const menuToggle = event.target.closest(
        "[data-menu-toggle], .menu-toggle, .mobile-menu-toggle"
      );
      if (menuToggle) {
        event.preventDefault();
        setMenu(!state.menuOpen);
        return;
      }

      const audienceCta = event.target.closest("[data-audience-cta]");
      if (audienceCta) {
        event.preventDefault();
        if (audienceCta.dataset.ctaRoute) {
          if (audienceCta.dataset.businessCase) {
            setBusinessCase(audienceCta.dataset.businessCase);
          }
          navigate(audienceCta.dataset.ctaRoute);
        }
        else openDialog(audienceCta, audienceCta);
        return;
      }

      const openTrigger = event.target.closest("[data-open-waitlist]");
      if (openTrigger) {
        event.preventDefault();
        const menuWasOpen = state.menuOpen;
        const returnTarget = menuWasOpen
          ? one("[data-menu-toggle], .menu-toggle, .mobile-menu-toggle")
          : openTrigger;
        if (menuWasOpen) setMenu(false);
        openDialog(returnTarget, openTrigger);
        return;
      }

      const closeTrigger = event.target.closest("[data-close-dialog], [data-close-waitlist]");
      if (closeTrigger) {
        event.preventDefault();
        closeDialog();
        return;
      }

      const journeyButton = event.target.closest("[data-journey-step]");
      if (journeyButton) {
        const key = journeyKey(journeyButton.dataset.journeyStep);
        setJourney(key, { source: "manual" });
        if (!journeyUsesManualControl()) scrollToJourneyMarker(key);
        return;
      }

      const audienceTab = event.target.closest("[data-audience]");
      if (audienceTab) {
        setAudience(audienceTab.dataset.audience);
        return;
      }

      const businessCase = event.target.closest("[data-business-case]");
      if (businessCase) {
        setBusinessCase(businessCase.dataset.businessCase);
        return;
      }

      const protocolPolicy = event.target.closest("[data-protocol-policy]");
      if (protocolPolicy) {
        setProtocolDemo(state.activeProtocolStep, protocolPolicy.dataset.protocolPolicy);
        return;
      }

      const protocolStep = event.target.closest("[data-protocol-step]");
      if (protocolStep) {
        setProtocolDemo(protocolStep.dataset.protocolStep, state.activeProtocolPolicy);
        return;
      }

      const skipLink = event.target.closest(".skip-link");
      if (skipLink) {
        event.preventDefault();
        const main = one("#main-content");
        if (main) {
          main.focus({ preventScroll: true });
          main.scrollIntoView({ block: "start", behavior: reducedMotion.matches ? "auto" : "smooth" });
        }
      }
    });

    let routeSyncFrame = 0;
    const scheduleRouteSync = () => {
      if (routeSyncFrame) return;
      routeSyncFrame = window.requestAnimationFrame(() => {
        routeSyncFrame = 0;
        renderRouteWithTransition(normalizeRoute(), { focus: true });
      });
    };
    window.addEventListener("popstate", scheduleRouteSync);
    window.addEventListener("hashchange", scheduleRouteSync);
    window.addEventListener("scroll", scheduleScrollState, { passive: true });
    window.addEventListener("resize", () => {
      if (window.innerWidth > 1100 && state.menuOpen) {
        setMenu(false);
        one(".site-header .brand")?.focus({ preventScroll: true });
      }
      syncResponsiveJourney();
      updateScrollState();
    });

    doc.addEventListener("keydown", (event) => {
      if (!state.menuOpen) return;
      if (event.key === "Escape") {
        event.preventDefault();
        setMenu(false, { restoreFocus: true });
        return;
      }
      if (event.key !== "Tab") return;

      const header = one(".site-header");
      const focusable = header
        ? all('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])', header)
            .filter((item) => item.offsetParent !== null && !item.closest("[hidden]"))
        : [];
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && doc.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && doc.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });

    const motionChange = () => {
      state.routeTransition?.skipTransition?.();
      setupSignalPointer();
      setupMotionVisibility();
      state.journeyDesktopMode = null;
      state.journeyHorizontalLayout = null;
      if (reducedMotion.matches) {
        all("[data-reveal]").forEach((item) => item.classList.add("is-visible"));
      }
      syncResponsiveJourney();
    };
    const watchMedia = (query, handler) => {
      if (typeof query.addEventListener === "function") query.addEventListener("change", handler);
      else if (typeof query.addListener === "function") query.addListener(handler);
    };
    watchMedia(reducedMotion, motionChange);
    [compactJourney, coarsePointer, shortJourney, finePointer].forEach((query) => {
      watchMedia(query, () => {
        state.journeyDesktopMode = null;
        state.journeyHorizontalLayout = null;
        setupSignalPointer();
        syncResponsiveJourney();
      });
    });
  }

  function init() {
    bindEvents();
    setupDialog();
    setupFaq();
    setupSignalPointer();
    setupReveals();
    setupMotionVisibility();

    const journeyButtons = all("[data-journey-step]");
    setupJourneyKeyboard(journeyButtons);
    setJourney(journeyButtons.find((button) => button.classList.contains("is-active"))?.dataset.journeyStep || "detected");
    syncResponsiveJourney();

    const audienceTabs = all("[data-audience]");
    setupAudienceKeyboard(audienceTabs);
    setAudience(audienceTabs.find((tab) => tab.classList.contains("is-active"))?.dataset.audience || "people");

    const businessCaseButtons = all("[data-business-case]");
    setupHorizontalKeyboard(businessCaseButtons, (button) => setBusinessCase(button.dataset.businessCase));
    setBusinessCase(businessCaseButtons.find((button) => button.getAttribute("aria-pressed") === "true")?.dataset.businessCase || "training");

    const protocolStepButtons = all("[data-protocol-step]");
    setupHorizontalKeyboard(protocolStepButtons, (button) => setProtocolDemo(button.dataset.protocolStep, state.activeProtocolPolicy, { focus: true }));
    const protocolPolicyButtons = all("[data-protocol-policy]");
    setupHorizontalKeyboard(protocolPolicyButtons, (button) => setProtocolDemo(state.activeProtocolStep, button.dataset.protocolPolicy));
    setProtocolDemo("request", "training");

    const route = normalizeRoute();
    if (!window.location.hash.match(/^#\/(home|business|about)/)) {
      window.history.replaceState(null, "", `#/${route}`);
    }
    state.route = route;
    renderRoute(route);
    updateScrollState();
    doc.documentElement.classList.add("is-ready");
  }

  if (doc.readyState === "loading") doc.addEventListener("DOMContentLoaded", init, { once: true });
  else init();
})();
