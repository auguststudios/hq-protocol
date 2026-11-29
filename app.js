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
      title: "HQ Protocol — AI learned from you. Now it pays you.",
      description:
        "Decide how AI uses your face, voice and expertise — and get paid in your own currency every time it does.",
    },
    business: {
      title: "For business — HQ Protocol",
      description:
        "Every consent is asked for, signed and receipted. Build on data people chose to share.",
    },
    about: {
      title: "About — HQ Protocol",
      description:
        "The consent layer for the AI internet.",
    },
  };

  const journeyStates = {
    detected: {
      status: "Preview · sample data",
      receiptLabel: "AI Exposure Report",
      labels: ["Face", "Voice", "Work", "Lookalikes"],
      asset: "Photos and video in public image sets",
      use: "Recordings in public audio sets",
      term: "Writing and expertise in web archives",
      value: "Fake accounts and ads using you",
      request: "See what your report will look like: where your face, voice and work already show up in the data AI is built on.",
      code: "Thandi M. · Sample report · scan takes 60 seconds",
      footer: "Run the sample scan to see the example results.",
      index: "01 / 05",
    },
    terms: {
      status: "Your receipt",
      receiptLabel: "Set terms",
      labels: ["What you share", "What it can be used for", "For how long", "Your receipt"],
      asset: "Face · Voice · Writing · Expertise",
      use: "AI training · Research · Advertising",
      term: "3 months · 12 months · 24 months",
      value: "Updates as you choose",
      request: "Nothing is used without consent. Every consent has a receipt.",
      code: "You consent to face, voice and expertise for AI training and research, for 12 months. Not for advertising. You keep the majority of every licence.",
      footer: "Nothing is used without consent. Every consent has a receipt.",
      index: "02 / 05",
    },
    checked: {
      status: "Consent checked",
      receiptLabel: "Consent check",
      labels: ["Person", "Use", "Term", "Decision"],
      asset: "Thandi M.",
      use: "AI training",
      term: "12 months",
      value: "Allowed",
      request: "Every consent on HQP is a signed receipt. Agents look it up before they train, generate, run an ad or pay — one call, a yes or no, and the terms attached.",
      code: "A signed record of exactly what you consented to, to whom, for what use and for how long.",
      footer: "Anyone — including an AI agent — can check it.",
      index: "03 / 05",
    },
    issued: {
      status: "Your receipt",
      receiptLabel: "Consent receipt",
      labels: ["Consent", "To whom", "Use", "For how long"],
      asset: "Face · Voice · Expertise",
      use: "AI lab",
      term: "AI training · Research",
      value: "12 months",
      request: "A signed record of exactly what you consented to, to whom, for what use and for how long. Anyone — including an AI agent — can check it.",
      code: "You consent to face, voice and expertise for AI training and research, for 12 months. Not for advertising. You keep the majority of every licence.",
      footer: "Every consent has a receipt.",
      index: "04 / 05",
    },
    paid: {
      status: "Illustrative amounts",
      receiptLabel: "Your wallet",
      labels: ["Your wallet", "Voice licence · isiZulu speech set", "Expert review · 2 hours", "Face licence renewal"],
      asset: "R 2,848.00",
      use: "+ R 1,520.00 · AI lab · majority to you",
      term: "+ R 1,040.00 · AI lab · paid in your currency",
      value: "+ R 288.00 · Research use · month 4 of 12",
      request: "The majority of every licence, in local currency, every time it’s used.",
      code: "Paid in your own currency, straight to you. No bank wire fees. HQP’s rails cost a fraction of a cent.",
      footer: "The majority of every licence, in local currency, every time it’s used.",
      index: "05 / 05",
    },
  };

  const scanResultState = {
    status: "Sample report · scan takes 60 seconds",
    receiptLabel: "AI Exposure Report",
    labels: ["Face", "Voice", "Lookalike accounts", "Licences you consented to"],
    asset: "Likely matches in public image sets · 4",
    use: "Clip found in a public audio set · 1",
    term: "Profiles using your photos · 2",
    value: "Consent receipts on file · 0",
    code: "Results above are sample data. Request yours and we’ll send it when scanning goes live.",
    footer: "None of these were licensed by you.",
  };

  const scanProgressLabels = [
    "Image sets…",
    "Audio sets…",
    "Text and web archives…",
    "Social lookalikes…",
  ];

  const journeyAliases = ["detected", "terms", "checked", "issued", "paid"];

  const audienceStates = {
    people: {
      kicker: "For people",
      title: "Your likeness is already working. Start getting paid for it.",
      body:
        "Scan to see where you show up. Consent to what you’re comfortable with. Keep the majority of every licence, paid to your own wallet in local currency.",
      stat: "Most",
      statLabel: "of every licence goes to you, every time it’s used.",
      points: [
        "Free 60-second AI Exposure Report",
        "You set what, for whom, and for how long",
        "Paid in your own currency",
      ],
      cta: "Join as a person",
      role: "person",
      ctaRoute: null,
      receiptVariant: "issued",
      holder: "You",
      permission: "What you approved",
      proof: "Consent receipt",
      valueReturn: "Your own currency",
    },
    experts: {
      kicker: "For experts",
      title: "AI labs pay for human judgement. Bring yours.",
      body:
        "Labs need reasoning from the people today’s training data leaves out. HQP routes paid engagements to experts and takes less than the marketplaces do.",
      stat: "$2B",
      statLabel: "Mercor’s annualised gross revenue, Jun 2026. Labs already pay for expert judgement.",
      points: [
        "Paid engagements from AI labs",
        "Your work stays credited to you",
        "Consent receipt on every engagement",
      ],
      cta: "Join as an expert",
      role: "expert",
      ctaRoute: null,
      receiptVariant: "issued",
      holder: "Expert",
      permission: "Your engagement terms",
      proof: "Consent receipt",
      valueReturn: "Paid work",
    },
    ai: {
      kicker: "For AI labs and agent teams",
      title: "Data a court won’t take back.",
      body:
        "Sourcing risk now sits with the lab. Buy consented, verifiable human data — including languages and perspectives your models barely know — with a signed receipt per consent.",
      stat: "0.05%",
      statLabel: "of the web archive today’s models learned from is in any African language.",
      points: [
        "Consented at the source, receipted per consent",
        "Long-term, per-person data, not snapshots",
        "Agent-checkable receipts via API",
      ],
      cta: "Join as an AI team",
      role: "buyer",
      ctaRoute: null,
      businessCase: null,
      receiptVariant: "allowed",
      holder: "Person",
      permission: "Use + term",
      proof: "Signed receipt",
      valueReturn: "Per licence",
    },
    brands: {
      kicker: "For brands",
      title: "Make fake stores fail the check.",
      body:
        "The rails that prove a person’s consent also prove a brand is real. Verify your domain, sign what you publish, and give shoppers a badge they can tap.",
      stat: "30.2%",
      statLabel: "of US scam victims say they’ll stop buying online from a brand that was impersonated. (BrandShield, 2026)",
      points: [
        "One DNS record to verify",
        "Signed receipts on every real order",
        "An API platforms call before an ad runs",
      ],
      cta: "Join as a brand",
      role: "brand",
      ctaRoute: null,
      businessCase: null,
      receiptVariant: "issued",
      holder: "Brand + creator",
      permission: "What you approved",
      proof: "Signed receipt",
      valueReturn: "Verified brand",
    },
  };

  const businessCaseStates = {
    training: {
      kicker: "AI labs",
      title: "Consented training data",
      body: "Human data originated with consent at the point of care and the point of work, tied to one person over time.",
      points: [
        "Signed receipt per consent",
        "Languages the open web barely holds",
        "Licences priced per use and term",
      ],
      variant: "allowed",
      status: "Consent recorded",
      holder: "One person",
      asset: "Voice + likeness",
      request: "Model training",
      term: "12 months",
      decision: "Allowed",
      record: "RECEIPT_TRAIN_01",
      origin: "Shared by the person",
      permissionEvidence: "Terms set by the person",
      provenanceRecord: "Signed consent receipt",
      provenanceStatus: "Allowed for this use",
    },
    agent: {
      kicker: "Agent teams",
      title: "Consent checks in the loop",
      body: "Let agents verify a person’s or brand’s terms before they train, generate, publish or pay.",
      points: [
        "Machine-readable receipts",
        "Allow / deny with terms attached",
        "llms.txt and structured data on every page",
      ],
      variant: "denied",
      status: "Not allowed",
      holder: "One person",
      asset: "Voice + likeness",
      request: "Advertising creative",
      term: "Not permitted",
      decision: "Denied",
      record: "RECEIPT_DENY_02",
      origin: "Agent request",
      permissionEvidence: "The person did not approve advertising",
      provenanceRecord: "Consent check",
      provenanceStatus: "Stopped before use",
    },
    brand: {
      kicker: "Brands",
      title: "Brand verification",
      body: "Prove your store, ads and creators are real. A fake store cannot produce a receipt.",
      points: [
        "Domain verified with one DNS record",
        "Shopify-style store app",
        "Badge shoppers can tap",
      ],
      variant: "issued",
      status: "Brand verified",
      holder: "Brand + creator",
      asset: "Campaign likeness",
      request: "Approved publishing",
      term: "Campaign term",
      decision: "Verified",
      record: "RECEIPT_BRAND_03",
      origin: "Verified brand domain",
      permissionEvidence: "Approved campaign scope",
      provenanceRecord: "Signed order receipt",
      provenanceStatus: "Ready for shoppers to check",
    },
  };

  const protocolPolicies = {
    training: { label: "Model training", allowed: true, slug: "model-training" },
    advertising: { label: "Advertising", allowed: false, slug: "advertising" },
  };

  const dialogVariants = {
    person: {
      title: "Join the waitlist",
    },
    expert: {
      title: "Join the waitlist",
    },
    business: {
      title: "Join the waitlist",
    },
    general: {
      title: "Join the waitlist",
    },
  };
  const networkErrorMessage = "That didn’t go through. Check your connection and try again.";

  const state = {
    route: "home",
    activeJourney: "detected",
    activeAudience: "people",
    activeBusinessCase: "training",
    activeProtocolStep: "request",
    activeProtocolPolicy: "training",
    lastDialogTrigger: null,
    lastReportTrigger: null,
    scanTimer: null,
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

  function renderJourneyReceipt(content) {
    const labels = content.labels || ["Asset", "Use", "Term", "Payment"];
    writeChangedText("#journey-receipt-label", content.receiptLabel || "Consent receipt");
    writeChangedText("#journey-status", content.status || "");
    writeChangedText("#journey-label-asset", labels[0] || "Asset");
    writeChangedText("#journey-label-use", labels[1] || "Use");
    writeChangedText("#journey-label-term", labels[2] || "Term");
    writeChangedText("#journey-label-value", labels[3] || "Payment");
    writeChangedText("#journey-asset", content.asset || "");
    writeChangedText("#journey-use", content.use || "");
    writeChangedText("#journey-term", content.term || "");
    writeChangedText("#journey-value", content.value || "");
    writeChangedText("#journey-code", content.code || "");
    writeChangedText("#journey-footer", content.footer || "");
  }

  function stopSampleScan() {
    if (state.scanTimer) window.clearInterval(state.scanTimer);
    state.scanTimer = null;
    all("[data-run-sample-scan]").forEach((trigger) => {
      if (trigger.tagName === "BUTTON") trigger.disabled = false;
    });
  }

  function runSampleScan() {
    stopSampleScan();
    setJourney("detected", { source: "manual" });
    const receipt = one(".consent-receipt--journey");
    if (receipt) receipt.dataset.receiptVariant = "detected";
    all("[data-run-sample-scan]").forEach((trigger) => {
      if (trigger.tagName === "BUTTON") trigger.disabled = true;
    });
    writeChangedText("#journey-status", "Scanning public image, audio and text sets…");
    let index = 0;
    writeChangedText("#journey-code", scanProgressLabels[index]);
    state.scanTimer = window.setInterval(() => {
      index += 1;
      if (index < scanProgressLabels.length) {
        writeChangedText("#journey-code", scanProgressLabels[index]);
        return;
      }
      stopSampleScan();
      renderJourneyReceipt(scanResultState);
      const setTermsAction = one("[data-set-terms]");
      if (setTermsAction) setTermsAction.hidden = false;
      writeText(
        "[data-journey-announcer]",
        "Sample report complete. None of these were licensed by you."
      );
    }, reducedMotion.matches ? 120 : 430);
  }

  function setJourney(rawState, { focus = false, source = "program" } = {}) {
    const key = journeyKey(rawState);
    const content = journeyStates[key];
    const buttons = all("[data-journey-step]");
    const stage = one(".journey-stage, [data-journey-stage]");
    const previousKey = state.activeJourney;
    state.activeJourney = key;
    if (key !== "detected") stopSampleScan();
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
    renderJourneyReceipt(content);
    const journeyActions = one("[data-journey-actions]");
    if (journeyActions) journeyActions.hidden = key !== "detected";
    const setTermsAction = one("[data-set-terms]");
    if (setTermsAction) setTermsAction.hidden = true;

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
    const buttons = all(".business-usecase-selector [data-business-case]");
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
        status: allowed ? "Allowed" : "Not allowed",
        kicker: "HQP checks the terms",
        title: allowed ? "The person approved this use." : "The person did not approve this use.",
        copy: allowed ? "The request matches the use and time the person chose." : "The person did not include advertising in their approved uses.",
        decision: allowed ? "Allowed" : "Denied",
        record: "CONSENT_CHECK_02",
        value: allowed ? "Majority to the person" : "No payment",
        footer: "The person’s terms stay attached",
        payload: `GET /receipts/{id}\nuse: ${policy.slug}\nresult: ${allowed ? "allowed" : "denied"}`,
      };
    }
    if (step === "receipt") {
      return {
        ...base,
        index: "03 / RECEIPT",
        variant: allowed ? "issued" : "denied",
        status: allowed ? "Receipt ready" : "Denial recorded",
        kicker: "Keep the receipt",
        title: allowed ? "Every consent has a receipt." : "The receipt shows why HQP stopped the request.",
        copy: allowed ? "It records the person, the use, the buyer, the term and the payment." : "It records the use the person did not approve.",
        decision: allowed ? "Approved" : "Denied",
        record: allowed ? "RECEIPT_03" : "DENIAL_03",
        value: allowed ? "Majority to the person" : "No payment",
        footer: "A receipt for every consent",
        payload: `GET /receipts/{id}\nstate: ${allowed ? "issued" : "denied"}\nterms: attached`,
      };
    }
    if (step === "payout") {
      return {
        ...base,
        index: "04 / PAYOUT",
        variant: allowed ? "paid" : "denied",
        status: allowed ? "Payment ready" : "Request stopped",
        kicker: "Pay the person",
        title: allowed ? "The majority goes to the person." : "No approved use means no payment.",
        copy: allowed ? "HQP pays them in their own currency every time the licence is used." : "HQP stops the request before anyone uses the data.",
        decision: allowed ? "Allowed" : "Denied",
        record: allowed ? "PAYMENT_04" : "STOPPED_04",
        value: allowed ? "Majority to the person" : "No payment",
        footer: allowed ? "Paid in the person’s own currency" : "The request stops here",
        payload: `receipt: ${allowed ? "RECEIPT_03" : "none"}\npayment: ${allowed ? "majority to person" : "none"}\ncurrency: local`,
      };
    }
    return {
      ...base,
      index: "GET /v1/receipts/rcpt_9QX2",
      variant: "issued",
      status: "Consent receipt",
      kicker: "GET /receipts/{id}",
      title: "Verify a consent and its terms",
      copy: "Every consent is asked for, signed and receipted.",
      decision: allowed ? "Allowed" : "Not allowed",
      record: "rcpt_9QX2",
      value: allowed ? "Per use, majority to holder" : "No payment",
      footer: "Signed receipt per consent",
      payload: allowed
        ? `{
  "holder": "did:hqp:7f3c…e21a",
  "consent": ["voice", "likeness"],
  "language": "isiZulu",
  "use": ["model-training"],
  "term_months": 12,
  "payout": "per use, majority to holder",
  "currency": "ZAR",
  "signature": "valid"
}`
        : `GET /receipts/{id}\nuse: ${policy.slug}\nresult: not allowed`,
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

  function syncDialogOpenState() {
    const anyOpen = [one("#waitlist-dialog"), one("#report-dialog")].some(
      (dialog) => dialog && (dialog.open || dialog.hasAttribute("open"))
    );
    doc.body.classList.toggle("dialog-open", anyOpen);
  }

  function openDialog(trigger, roleSource = trigger) {
    const dialog = one("#waitlist-dialog");
    if (!dialog) return;
    state.lastDialogTrigger = trigger || doc.activeElement;

    let requestedRole = roleSource && roleSource.dataset ? roleSource.dataset.role : "";
    if (!requestedRole && state.route === "business") requestedRole = "buyer";
    if (requestedRole === "business") requestedRole = "buyer";
    const dialogVariantKey = requestedRole === "buyer" || requestedRole === "brand" ? "business" : requestedRole;
    const dialogVariant = dialogVariants[dialogVariantKey] || dialogVariants.general;
    writeText("#waitlist-title", dialogVariant.title, dialog);
    dialog.dataset.dialogVariant = requestedRole || "general";
    const pending = one("[data-waitlist-pending]", dialog);
    const success = one("[data-waitlist-success]", dialog);
    if (pending) pending.hidden = false;
    if (success) success.hidden = true;
    const status = one("#waitlist-status", dialog);
    if (status) {
      status.textContent = "";
      status.hidden = true;
    }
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
    window.requestAnimationFrame(() => one("#waitlist-title", dialog)?.focus({ preventScroll: true }));
  }

  function closeDialog() {
    const dialog = one("#waitlist-dialog");
    if (!dialog) return;
    if (typeof dialog.close === "function" && dialog.open) dialog.close();
    else {
      dialog.removeAttribute("open");
      dialog.classList.remove("is-open");
      syncDialogOpenState();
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
      syncDialogOpenState();
      restoreDialogFocus();
    });
    dialog.addEventListener("cancel", () => window.requestAnimationFrame(syncDialogOpenState));
    dialog.addEventListener("click", (event) => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      const inside =
        event.clientX >= rect.left && event.clientX <= rect.right &&
        event.clientY >= rect.top && event.clientY <= rect.bottom;
      if (!inside) closeDialog();
    });

    const form = one("#waitlist-form", dialog);
    if (!form) return;
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const email = one("#waitlist-email", form)?.value.trim() || "";
      const role = one('[name="role"]:checked', form)?.value || "";
      const gender = one("#waitlist-gender", form)?.value || "";
      const status = one("#waitlist-status", form);
      const showError = (message, target) => {
        if (status) {
          status.textContent = message;
          status.hidden = false;
        }
        target?.focus();
      };
      if (!/^\S+@\S+\.\S+$/.test(email)) {
        showError("Enter a valid email address.", one("#waitlist-email", form));
        return;
      }
      if (!role) {
        showError("Choose what you’re joining as.", one('[name="role"]', form));
        return;
      }
      if (!gender) {
        showError("Choose your gender.", one("#waitlist-gender", form));
        return;
      }
      if (navigator.onLine === false) {
        showError(networkErrorMessage, one("[data-waitlist-submit]", form));
        return;
      }

      const submit = one("[data-waitlist-submit]", form);
      if (submit) {
        submit.disabled = true;
        submit.textContent = "Sending…";
      }
      window.setTimeout(() => {
        const roleLabels = { person: "Person", expert: "Expert", buyer: "AI lab or agent team", brand: "Brand" };
        const receipt = `HQP-${Date.now().toString(36).toUpperCase().slice(-5)}${Math.random().toString(36).slice(2, 5).toUpperCase()}`;
        writeText("[data-waitlist-receipt]", receipt, form);
        writeText("[data-waitlist-role-label]", roleLabels[role] || role, form);
        const pending = one("[data-waitlist-pending]", form);
        const success = one("[data-waitlist-success]", form);
        if (pending) pending.hidden = true;
        if (success) success.hidden = false;
        if (submit) {
          submit.disabled = false;
          submit.textContent = "Join";
        }
      }, reducedMotion.matches ? 0 : 180);
    });
  }

  function setupInlineWaitlistForms() {
    all("[data-inline-waitlist]").forEach((form) => {
      form.addEventListener("submit", (event) => {
        event.preventDefault();
        const emailField = one('input[type="email"]', form);
        const email = emailField?.value.trim() || "";
        const status = one("[data-inline-waitlist-status]", form);
        if (!/^\S+@\S+\.\S+$/.test(email)) {
          if (status) {
            status.textContent = "Enter a valid email address.";
            status.hidden = false;
          }
          emailField?.focus();
          return;
        }
        if (status) {
          status.textContent = "";
          status.hidden = true;
        }
        const waitlistEmail = one("#waitlist-email");
        if (waitlistEmail) waitlistEmail.value = email;
        openDialog(form, form);
      });
    });
  }

  function openReportDialog(trigger) {
    const dialog = one("#report-dialog");
    if (!dialog) return;
    state.lastReportTrigger = trigger || doc.activeElement;
    const pending = one("[data-report-pending]", dialog);
    const success = one("[data-report-success]", dialog);
    const status = one("#report-status", dialog);
    if (pending) pending.hidden = false;
    if (success) success.hidden = true;
    if (status) {
      status.textContent = "";
      status.hidden = true;
    }
    const reportEmail = one("#report-email", dialog);
    const knownEmail = one("#waitlist-email")?.value.trim() || one('[data-inline-waitlist] input[type="email"]')?.value.trim() || "";
    if (reportEmail && knownEmail && !reportEmail.value) reportEmail.value = knownEmail;
    doc.body.classList.add("dialog-open");
    if (typeof dialog.showModal === "function") {
      if (!dialog.open) dialog.showModal();
    } else {
      dialog.setAttribute("open", "");
      dialog.classList.add("is-open");
    }
    window.requestAnimationFrame(() => one("#report-title", dialog)?.focus({ preventScroll: true }));
  }

  function closeReportDialog() {
    const dialog = one("#report-dialog");
    if (!dialog) return;
    if (typeof dialog.close === "function" && dialog.open) dialog.close();
    else {
      dialog.removeAttribute("open");
      dialog.classList.remove("is-open");
      syncDialogOpenState();
      const trigger = state.lastReportTrigger;
      state.lastReportTrigger = null;
      trigger?.focus?.({ preventScroll: true });
    }
  }

  function setupReportDialog() {
    const dialog = one("#report-dialog");
    const form = one("#report-form", dialog || doc);
    if (!dialog || !form) return;
    dialog.addEventListener("close", () => {
      syncDialogOpenState();
      const trigger = state.lastReportTrigger;
      state.lastReportTrigger = null;
      if (trigger && doc.contains(trigger)) trigger.focus?.({ preventScroll: true });
    });
    dialog.addEventListener("cancel", () => window.requestAnimationFrame(syncDialogOpenState));
    dialog.addEventListener("click", (event) => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      const inside = event.clientX >= rect.left && event.clientX <= rect.right && event.clientY >= rect.top && event.clientY <= rect.bottom;
      if (!inside) closeReportDialog();
    });
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const name = one("#report-name", form)?.value.trim() || "";
      const email = one("#report-email", form)?.value.trim() || "";
      const consent = Boolean(one("#report-consent", form)?.checked);
      const status = one("#report-status", form);
      const showError = (message, target) => {
        if (status) {
          status.textContent = message;
          status.hidden = false;
        }
        target?.focus();
      };
      if (!name) {
        showError("Enter your full name.", one("#report-name", form));
        return;
      }
      if (!/^\S+@\S+\.\S+$/.test(email)) {
        showError("Enter a valid email address.", one("#report-email", form));
        return;
      }
      if (!consent) {
        showError("Tick the consent box so we can prepare your report.", one("#report-consent", form));
        return;
      }
      if (navigator.onLine === false) {
        showError(networkErrorMessage, one("[data-report-submit]", form));
        return;
      }
      const submit = one("[data-report-submit]", form);
      if (submit) {
        submit.disabled = true;
        submit.textContent = "Sending…";
      }
      window.setTimeout(() => {
        const receipt = `HQP-R${Date.now().toString(36).toUpperCase().slice(-5)}${Math.random().toString(36).slice(2, 4).toUpperCase()}`;
        writeText("[data-report-receipt]", receipt, form);
        const pending = one("[data-report-pending]", form);
        const success = one("[data-report-success]", form);
        if (pending) pending.hidden = true;
        if (success) success.hidden = false;
        if (submit) {
          submit.disabled = false;
          submit.textContent = "Request my report";
        }
      }, reducedMotion.matches ? 0 : 180);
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

      const scanTrigger = event.target.closest("[data-run-sample-scan]");
      if (scanTrigger) {
        event.preventDefault();
        const target = one("#human-signal");
        if (target) {
          target.scrollIntoView({
            block: "start",
            behavior: reducedMotion.matches ? "auto" : "smooth",
          });
        }
        runSampleScan();
        return;
      }

      const termsTrigger = event.target.closest("[data-set-terms]");
      if (termsTrigger) {
        event.preventDefault();
        setJourney("terms", { source: "manual" });
        if (!journeyUsesManualControl()) scrollToJourneyMarker("terms");
        return;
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

      const reportTrigger = event.target.closest("[data-open-report]");
      if (reportTrigger) {
        event.preventDefault();
        openReportDialog(reportTrigger);
        return;
      }

      const reportClose = event.target.closest("[data-close-report]");
      if (reportClose) {
        event.preventDefault();
        closeReportDialog();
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
    setupInlineWaitlistForms();
    setupReportDialog();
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

    const businessCaseButtons = all(".business-usecase-selector [data-business-case]");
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
