// Carry the header’s identity mark to the opening of the next chapter.
(() => {
  const preference = matchMedia("(prefers-reduced-motion: reduce)");
  let current = document.body.dataset.currentRoute || "home";
  let flight;
  let frame;

  function clear() {
    cancelAnimationFrame(frame);
    flight?.remove();
    flight = null;
  }

  document.addEventListener("hqp:routechange", ({ detail }) => {
    if (current === detail.route) return;
    current = detail.route;
    clear();
    if (preference.matches || document.hidden) return;
    frame = requestAnimationFrame(() => {
      const origin = document.querySelector(".brand .brand-mark").getBoundingClientRect();
      const eyebrow = document.querySelector(".route:not([hidden]) section .eyebrow");
      if (!eyebrow || !origin.width || !Element.prototype.animate) return;
      const target = eyebrow.getBoundingClientRect();
      if (target.top < 0 || target.bottom > innerHeight) return;
      const mark = document.createElement("i");
      mark.className = "chapter-transfer";
      mark.setAttribute("aria-hidden", "true");
      document.body.append(mark);
      flight = mark;
      const from = `translate(${origin.x + origin.width/2 - 4}px,${origin.y + origin.height/2 - 4}px) rotate(45deg)`;
      const to = `translate(${target.left - 4}px,${target.y + target.height/2 - 4}px) rotate(45deg)`;
      const animation = mark.animate([{transform:from,opacity:0}, {transform:from,opacity:1,offset:.12}, {transform:to,opacity:1,offset:.83}, {transform:to,opacity:0}], {duration:580,easing:"cubic-bezier(.42,0,.24,1)"});
      animation.onfinish = () => { mark.remove(); if (flight === mark) flight = null; };
    });
  });
  window.addEventListener("scroll", () => { if (flight) clear(); }, { passive:true });
  preference.addEventListener("change", clear);
  document.addEventListener("visibilitychange", clear);
  document.documentElement.dataset.phase3Ready = "true";
})();
