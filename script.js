(() => {
  const LINE_URL = "https://lin.ee/62e1TK0";

  // 統一 CTA 連結（之後只要改上面常數）
  document.querySelectorAll("[data-line]").forEach((el) => {
    if (el.tagName === "A") {
      el.setAttribute("href", LINE_URL);
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener noreferrer");
    }
  });

  // 捲動進場
  const revealTargets = document.querySelectorAll(
    ".pain-item, .module, .demo-card, .qualify-list li, .plan-card, .trust-panel, .faq-item, .pet-addon"
  );
  revealTargets.forEach((el) => el.classList.add("reveal"));

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealTargets.forEach((el) => io.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add("is-visible"));
  }

  // 席位倒數微動態（僅視覺緊迫感，區間 18–23）
  const seatsEl = document.querySelector("#seats-left strong");
  if (seatsEl) {
    let seats = 23;
    const tick = () => {
      if (Math.random() > 0.72 && seats > 18) {
        seats -= 1;
        seatsEl.textContent = String(seats);
      }
    };
    setInterval(tick, 28000);
  }
})();
