(() => {
  "use strict";

  const doc = document;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const one = (selector, scope = doc) => scope.querySelector(selector);
  const all = (selector, scope = doc) => [...scope.querySelectorAll(selector)];

  const agentStates = {
    training: {
      variant: "allowed",
      status: "Example allowed",
      codeUse: "model-training",
      decision: "Use allowed",
      reason: "Matches holder terms",
      terms: "12 months · illustrative",
      footer: "Example receipt ready",
      beam: "PASSED BY HOLDER TERMS",
      gate: "✓",
      packet: "FACE + VOICE / MODEL TRAINING / 12 MO",
    },
    advertising: {
      variant: "denied",
      status: "Example denied",
      codeUse: "ad-creative",
      decision: "Request stopped",
      reason: "Advertising not permitted",
      terms: "Illustrative holder policy",
      footer: "Holder terms attached",
      beam: "STOPPED BY HOLDER TERMS",
      gate: "×",
      packet: "FACE + VOICE / AD CREATIVE / 12 MO",
    },
  };

  function write(selector, value, scope = doc) {
    const target = one(selector, scope);
    if (target && target.textContent !== value) target.textContent = value;
  }

  function animate(element, keyframes, options) {
    if (!element || reducedMotion.matches || typeof element.animate !== "function") return null;
    element.getAnimations().forEach((animation) => animation.cancel());
    return element.animate(keyframes, options);
  }

  function animateAgentDecision(section, allowed) {
    const packet = one(".request-beam__path b", section);
    const path = packet?.parentElement;
    const gate = one(".request-beam__gate", section);
    const rows = all(".consent-receipt__fields > div", section);
    if (packet && path) {
      const distance = Math.max(0, path.clientWidth - packet.offsetWidth);
      packet.style.setProperty("--beam-distance", `${distance}px`);
    }
    const packetFrames = allowed
      ? [
          { transform: "translateX(0) scale(1)", opacity: 0 },
          { transform: "translateX(0) scale(1)", opacity: 1, offset: 0.12 },
          { transform: "translateX(var(--beam-distance, 18rem)) scale(1)", opacity: 1, offset: 0.78 },
          { transform: "translateX(var(--beam-distance, 18rem)) scale(.35)", opacity: 0 },
        ]
      : [
          { transform: "translateX(0) scale(1)", opacity: 0 },
          { transform: "translateX(0) scale(1)", opacity: 1, offset: 0.12 },
          { transform: "translateX(var(--beam-distance, 18rem)) scale(1)", opacity: 1, offset: 0.72 },
          { transform: "translateX(var(--beam-distance, 18rem)) scale(2)", opacity: 1, offset: 0.82 },
          { transform: "translateX(var(--beam-distance, 18rem)) scale(0)", opacity: 0 },
        ];

    animate(packet, packetFrames, {
      duration: 980,
      easing: "cubic-bezier(.16,1,.3,1)",
      fill: "both",
    });
    animate(
      gate,
      allowed
        ? [{ transform: "scale(.82)" }, { transform: "scale(1.12)" }, { transform: "scale(1)" }]
        : [{ transform: "scale(.88)" }, { transform: "scale(1.2) rotate(-4deg)" }, { transform: "scale(1)" }],
      { duration: 520, delay: 620, easing: "cubic-bezier(.16,1,.3,1)" }
    );
    rows.forEach((row, index) => {
      animate(
        row,
        [{ opacity: 0.38, transform: "translateX(-8px)" }, { opacity: 1, transform: "translateX(0)" }],
        { duration: 360, delay: 690 + index * 85, easing: "cubic-bezier(.16,1,.3,1)", fill: "both" }
      );
    });
  }

  function setAgentPolicy(rawPolicy, { announce = true, motion = true } = {}) {
    const policy = rawPolicy in agentStates ? rawPolicy : "advertising";
    const content = agentStates[policy];
    const section = one(".technical-scene");
    const consolePanel = one(".verification-console", section || doc);
    if (!section || !consolePanel) return;

    section.dataset.agentDecision = content.variant;
    consolePanel.dataset.receiptVariant = content.variant;
    consolePanel.setAttribute(
      "aria-label",
      `${content.status} consent verification receipt for ${policy === "training" ? "model training" : "advertising"}`
    );

    all("[data-agent-policy]", section).forEach((button) => {
      button.setAttribute("aria-pressed", button.dataset.agentPolicy === policy ? "true" : "false");
    });

    const status = one("[data-agent-status]", section);
    if (status) {
      status.textContent = content.status;
      status.classList.toggle("status-denied", content.variant === "denied");
      status.classList.toggle("status-allowed", content.variant === "allowed");
    }
    write("[data-agent-code-use]", content.codeUse, section);
    write("[data-agent-decision]", content.decision, section);
    write("[data-agent-reason]", content.reason, section);
    write("[data-agent-terms]", content.terms, section);
    write("[data-agent-footer]", content.footer, section);
    write(".request-beam__gate", content.gate, section);
    write(".request-beam strong", content.beam, section);
    write("[data-agent-packet]", content.packet, section);
    if (announce) write("[data-agent-announcement]", `${content.status}. ${content.decision}. ${content.reason}.`, section);
    if (motion) animateAgentDecision(section, content.variant === "allowed");
  }

  function animateJourney(detail = {}) {
    const morph = one(".consent-morph");
    if (!morph) return;
    const state = detail.state || "detected";
    const labels = {
      detected: {
        holder: "Face · Voice · Expertise",
        packet: "Unpermissioned signal",
        gate: "No terms attached",
        receipt: "Receipt pending",
        value: "Return rule pending",
      },
      terms: {
        holder: "Holder DID · HQP:7F3C",
        packet: "Allowed use · Model training",
        gate: "12 months · Advertising off",
        receipt: "Terms ready for check",
        value: "Holder share proposed",
      },
      checked: {
        holder: "Holder DID · HQP:7F3C",
        packet: "AI requester · Model training",
        gate: "Matches holder terms",
        receipt: "Decision · Allowed",
        value: "Return rule attached",
      },
      issued: {
        holder: "Holder · HQP:7F3C",
        packet: "Verified use · Model training",
        gate: "Permission signed",
        receipt: "Receipt · DEMO_7F3C",
        value: "Holder remains attached",
      },
      paid: {
        holder: "Holder · HQP:7F3C",
        packet: "Licensed use complete",
        gate: "Receipt verified",
        receipt: "DEMO_7F3C · Per use",
        value: "ZAR 1,520 preview · Not executed",
      },
    };
    const content = labels[state] || labels.detected;
    morph.dataset.morphState = state;
    write("[data-morph-holder]", content.holder, morph);
    write("[data-morph-packet]", content.packet, morph);
    write("[data-morph-gate]", content.gate, morph);
    write("[data-morph-receipt]", content.receipt, morph);
    write("[data-morph-value]", content.value, morph);
    animate(
      morph,
      [{ transform: "scale(.985)", filter: "saturate(.7)" }, { transform: "scale(1)", filter: "saturate(1)" }],
      { duration: 520, easing: "cubic-bezier(.16,1,.3,1)" }
    );
  }

  function animateAudience() {
    const prism = one(".identity-prism");
    animate(
      prism,
      [{ transform: "scale(.94) rotate(-1deg)", opacity: 0.72 }, { transform: "scale(1) rotate(0)", opacity: 1 }],
      { duration: 560, easing: "cubic-bezier(.16,1,.3,1)" }
    );
  }

  function animateBusinessCase(button) {
    const shell = button?.closest(".business-usecase-shell");
    const proof = one(".business-proof-column", shell || doc);
    animate(
      proof,
      [{ transform: "translateY(8px)", opacity: 0.68 }, { transform: "translateY(0)", opacity: 1 }],
      { duration: 440, easing: "cubic-bezier(.16,1,.3,1)" }
    );
  }

  function syncSettlementStops() {
    const flow = one(".settlement-flow");
    const firstConnector = one(".settlement-connector--first", flow || doc);
    const secondConnector = one(".settlement-connector--second", flow || doc);
    const destinations = one(".settlement-destinations", flow || doc);
    if (!flow || !firstConnector || !secondConnector || !destinations) return;

    const flowRect = flow.getBoundingClientRect();
    const firstRect = firstConnector.getBoundingClientRect();
    const secondRect = secondConnector.getBoundingClientRect();
    const destinationsRect = destinations.getBoundingClientRect();
    const px = (value) => `${Math.max(0, value - flowRect.left).toFixed(2)}px`;

    flow.style.setProperty("--settlement-origin", px(firstRect.left));
    flow.style.setProperty("--settlement-stop-1", px(firstRect.right));
    flow.style.setProperty("--settlement-stop-2", px(secondRect.right));
    flow.style.setProperty("--settlement-stop-3", px(destinationsRect.left));
  }

  function observeSettlementStops() {
    const flow = one(".settlement-flow");
    if (!flow) return;

    syncSettlementStops();
    if (typeof ResizeObserver === "function") {
      const observer = new ResizeObserver(syncSettlementStops);
      observer.observe(flow);
      return;
    }

    window.addEventListener("resize", syncSettlementStops, { passive: true });
  }

  function bind() {
    doc.addEventListener("click", (event) => {
      const agentPolicy = event.target.closest("[data-agent-policy]");
      if (agentPolicy) setAgentPolicy(agentPolicy.dataset.agentPolicy);

      const businessCase = event.target.closest("[data-business-case]");
      if (businessCase) animateBusinessCase(businessCase);
    });

    doc.addEventListener("hqp:journeychange", (event) => animateJourney(event.detail));
    doc.addEventListener("hqp:audiencechange", animateAudience);
    reducedMotion.addEventListener?.("change", () => {
      if (reducedMotion.matches) all(".consent-morph, .request-beam__path b").forEach((item) => item.getAnimations().forEach((animation) => animation.cancel()));
    });
  }

  function init() {
    if (doc.body.classList.contains("has-experience-v3")) return;
    doc.body.classList.add("has-experience-v3");
    bind();
    observeSettlementStops();
    setAgentPolicy("advertising", { announce: false, motion: false });
    animateJourney({ state: "detected" });
  }

  if (doc.readyState === "loading") doc.addEventListener("DOMContentLoaded", init, { once: true });
  else init();
})();
