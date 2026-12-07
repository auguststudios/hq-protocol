(() => {
  "use strict";

  const doc = document;
  const one = (selector, scope = doc) => scope.querySelector(selector);
  const all = (selector, scope = doc) => [...scope.querySelectorAll(selector)];

  const agentStates = {
    training: {
      variant: "allowed",
      status: "Allowed",
      codeUse: "model-training",
      decision: "Use allowed",
      reason: "Matches your terms",
      terms: "12 months",
      footer: "Consent receipt ready",
      use: "AI training",
    },
    advertising: {
      variant: "denied",
      status: "Not allowed",
      codeUse: "ad-creative",
      decision: "Request stopped",
      reason: "Advertising not permitted",
      terms: "Your terms",
      footer: "Your terms stay attached",
      use: "Advertising",
    },
  };

  function write(selector, value, scope = doc) {
    const target = one(selector, scope);
    if (target && target.textContent !== value) target.textContent = value;
  }

  function setAgentPolicy(rawPolicy, { announce = true } = {}) {
    const policy = rawPolicy in agentStates ? rawPolicy : "advertising";
    const content = agentStates[policy];
    const section = one(".technical-scene");
    const consolePanel = one(".permission-check", section || doc);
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

    write("[data-agent-status]", content.status, section);
    write("[data-agent-use]", content.use, section);
    write("[data-agent-code-use]", content.codeUse, section);
    write("[data-agent-decision]", content.decision, section);
    write("[data-agent-reason]", content.reason, section);
    write("[data-agent-terms]", content.terms, section);
    write("[data-agent-footer]", content.footer, section);
    if (announce) write("[data-agent-announcement]", `${content.status}. ${content.decision}. ${content.reason}.`, section);
  }

  // The scenario selector also receives choices from Home. Read its native
  // selection so every view follows the same request, including keyboard input.
  const auditCases = {
    training: {
      label: "Model training",
      policy: "training",
      record: "RECEIPT_TRAIN_01",
      request: ["Requested", "An AI lab asks to train on Thandi’s voice and likeness.", "The lab requests her isiZulu voice sample and likeness for twelve months of model training.", "use: model-training\nterm: 12 months"],
      decision: ["Allowed", "The request matches Thandi’s terms.", "She approved model training for twelve months. This request fits both limits.", "approved use: model-training\napproved term: 12 months"],
      receipt: ["Receipt issued", "The signed receipt keeps her terms attached.", "The lab can check who gave permission, for which use and for how long.", "holder: 7F3C\nuse: model-training"],
      payout: ["Payment preview", "Thandi receives the majority for each licensed use.", "This sample shows her share in local currency.", "recipient: Thandi M.\ncurrency: ZAR"],
    },
    agent: {
      label: "Advertising creative",
      policy: "advertising",
      record: "RECEIPT_DENY_02",
      request: ["Requested", "An agent asks to feature Thandi in an ad.", "The agent requests her voice and likeness for a twelve-month advertising placement.", "use: advertising\nrequested term: 12 months"],
      decision: ["Denied", "Thandi excluded advertising.", "The request stops here. Permission for training does not cover an ad.", "requested: advertising\nrule: excluded"],
      receipt: ["Denial recorded", "The record shows why the request stopped.", "The agent can inspect the refusal and the use it applies to.", "record type: denial\nreason: advertising excluded"],
      payout: ["No payment", "The blocked request creates no payment.", "The agent has no licence to use her likeness in the ad.", "licence: none\npayment: none"],
    },
    brand: {
      label: "Brand verification",
      policy: null,
      record: "RECEIPT_BRAND_03",
      request: ["Requested", "A brand asks to verify a campaign.", "The request identifies the publishing domain and the creator’s campaign.", "request: check campaign origin\nevidence: domain + creator order"],
      decision: ["Origin matched", "The domain matches the creator’s signed order.", "The publishing domain and campaign scope match the order the creator signed.", "domain: matched\ncampaign scope: matched"],
      receipt: ["Order verified", "The signed order connects the brand and creator.", "The order receipt keeps the campaign and its verified origin together.", "record type: signed order\nscope: approved campaign"],
      payout: ["Verified origin", "Shoppers can check the verification seal.", "The seal links back to the signed order for this campaign.", "outcome: shopper verification seal\npayout: none"],
    },
  };

  function setupBusinessStudio() {
    const route = one("#route-business");
    const scenarios = one(".business-usecase-selector", route);
    const policyGroup = one(".protocol-policy", route);
    const policies = all("[data-protocol-policy]", policyGroup);
    const stage = one("#protocol-demo-stage", route);
    const stepLabels = { request: "01 / Ask", decision: "02 / Check", receipt: "03 / Receipt", payout: "04 / Pay" };
    const finalTab = one('[data-protocol-step="payout"]', route);
    const finalTabText = finalTab.lastChild;
    const finalStepNames = { training: "Pay", agent: "No payment", brand: "Seal" };
    let lastPolicy = one('[aria-pressed="true"]', policyGroup)?.dataset.protocolPolicy;
    let lastCase;

    function selectedCase() {
      return one('[aria-pressed="true"]', scenarios).dataset.businessCase;
    }

    function render(step) {
      const key = selectedCase();
      const sample = auditCases[key];
      const [status, title, description, fields] = sample[step];
      route.dataset.proofCase = key;
      route.dataset.proofStep = step;
      const finalName = finalStepNames[key];
      const finalIndex = "04 / " + finalName;
      finalTabText.textContent = " " + finalName;
      write(".audit-pay .audit-spine span", finalIndex, stage);
      const index = step === "payout" ? finalIndex : stepLabels[step];
      policies.forEach(button => button.setAttribute("aria-pressed", String(button.dataset.protocolPolicy === sample.policy)));
      stage.dataset.receiptVariant = step === "request" ? "checked" : { training: "allowed", agent: "denied", brand: "issued" }[key];
      // The ledger animates just the selected event. Remove the native
      // whole-panel fade so earlier evidence stays still and readable.
      stage.getAnimations?.().forEach(animation => {
        if (animation.effect?.target === stage && !animation.animationName && !animation.transitionProperty) animation.cancel();
      });
      write("[data-protocol-index]", index, stage);
      write("[data-protocol-status]", status, stage);
      write("[data-protocol-title]", title, stage);
      write("[data-protocol-copy]", description, stage);
      const record = step === "receipt" || step === "payout" ? sample.record + "\n" : "";
      write("[data-protocol-payload]", record + fields, stage);
      write("[data-protocol-announcement]", sample.label + ". " + index + ". " + title, route);
    }

    function syncCase() {
      const key = selectedCase();
      if (key === lastCase) return;
      lastCase = key;
      const policy = auditCases[key].policy;
      if (policy && policy !== lastPolicy) {
        one('[data-protocol-policy="' + policy + '"]', policyGroup).click();
      } else {
        render(one('[data-protocol-step][aria-selected="true"]', route).dataset.protocolStep);
      }
    }

    function selectPolicyCase(button) {
      if (!button?.matches("[data-protocol-policy]")) return;
      const key = button.dataset.protocolPolicy === "training" ? "training" : "agent";
      if (key !== selectedCase()) one('[data-business-case="' + key + '"]', scenarios).click();
    }

    policyGroup.addEventListener("click", event => selectPolicyCase(event.target.closest("button")));
    policyGroup.addEventListener("keydown", event => {
      if (["ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key)) selectPolicyCase(doc.activeElement);
    });
    doc.addEventListener("hqp:protocolchange", event => {
      lastPolicy = event.detail.policy;
      render(event.detail.step);
    });
    new MutationObserver(syncCase).observe(scenarios, { attributes: true, subtree: true, attributeFilter: ["aria-pressed"] });
    syncCase();
  }

  function setupReceiptExample() {
    const print = one(".licence-print");
    const select = one("#sample-use", print);
    const fields = [
      ["[data-print-heading]", "One licence. One payment to you.", "Thandi excluded this use."],
      ["[data-print-kind]", "Sample consent receipt / 9QX2", "Sample refusal / advertising"],
      ["[data-print-rule]", "Training · 12 months", "Advertising excluded"],
      ["[data-print-decision]", "Approved by Thandi", "Request denied"],
      ["[data-print-recipient]", "Paid to Thandi M.", "Thandi M. keeps control"],
      ["[data-print-value]", "The majority goes to you.", "No licence. No payment."],
      ["[data-print-currency]", "Paid in your own currency", "Her voice and likeness stay with her."],
      ["[data-print-foot]", "The rest supports HQP, so each new licence can pay you again.", "The lab would need permission for a different use."]
    ];
    function updateReceipt() {
      print.dataset.use = select.value;
      for (const [selector, approved, denied] of fields) {
        write(selector, select.value === "training" ? approved : denied, print);
      }
    }
    select.addEventListener("change", updateReceipt);
    updateReceipt();
  }

  function init() {
    if (doc.body.classList.contains("has-experience-v3")) return;
    doc.body.classList.add("has-experience-v3");
    doc.addEventListener("click", event => {
      const button = event.target.closest("[data-agent-policy]");
      if (button) setAgentPolicy(button.dataset.agentPolicy);
    });
    setupReceiptExample();
    setupBusinessStudio();
    setAgentPolicy("advertising", { announce: false });
  }

  if (doc.body) init();
  else doc.addEventListener("DOMContentLoaded", init, { once: true });
})();
