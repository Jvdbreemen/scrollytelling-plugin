/* ──────────────────────────────────────────────────────────────────
   Scrolly — IntersectionObserver-based step tracking
   For Hugo themes. Append to themes/<your-theme>/assets/js/main.js or include
   as a separate module only on pages with [data-scrolly].
   ────────────────────────────────────────────────────────────────── */

(function initScrolly() {
  const sections = document.querySelectorAll("[data-scrolly]");
  if (!sections.length) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  sections.forEach((section) => {
    const visuals = section.querySelectorAll(".scrolly__visual");
    const beats = section.querySelectorAll(".scrolly__beat");
    const stepper = section.querySelector(".scrolly__stepper");
    const prevBtn = section.querySelector(".scrolly__stepper-prev");
    const nextBtn = section.querySelector(".scrolly__stepper-next");
    const progressEl = section.querySelector(".scrolly__stepper-progress");

    let activeIndex = 0;

    function setActive(index) {
      if (index < 0 || index >= beats.length) return;
      activeIndex = index;

      visuals.forEach((v, i) => {
        v.dataset.active = i === index ? "true" : "false";
      });

      beats.forEach((b, i) => {
        b.dataset.active = i === index ? "true" : "false";
      });

      if (progressEl) {
        progressEl.textContent = `Stap ${index + 1} van ${beats.length}`;
      }
      if (prevBtn) prevBtn.disabled = index === 0;
      if (nextBtn) nextBtn.disabled = index === beats.length - 1;
    }

    // Reduced-motion branch — show stepper, skip scroll observer
    if (prefersReducedMotion) {
      section.dataset.reducedMotion = "true";
      if (stepper) stepper.hidden = false;
      setActive(0);
      if (prevBtn) prevBtn.addEventListener("click", () => setActive(activeIndex - 1));
      if (nextBtn) nextBtn.addEventListener("click", () => setActive(activeIndex + 1));
      section.addEventListener("keydown", (e) => {
        if (e.key === "ArrowLeft") setActive(activeIndex - 1);
        if (e.key === "ArrowRight") setActive(activeIndex + 1);
      });
      return;
    }

    // Normal branch — IntersectionObserver
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = parseInt(entry.target.dataset.index, 10);
            if (!isNaN(idx)) setActive(idx);
          }
        });
      },
      { rootMargin: "-40% 0px -40% 0px", threshold: 0 }
    );

    beats.forEach((b) => observer.observe(b));

    // Initial state
    setActive(0);

    // Optional: enhance with GSAP ScrollTrigger if available
    if (window.gsap && window.ScrollTrigger) {
      visuals.forEach((v) => {
        window.gsap.fromTo(
          v,
          { scale: 1.05 },
          {
            scale: 1,
            scrollTrigger: {
              trigger: v,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      });
    }
  });
})();
