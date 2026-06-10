const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.2,
    },
  );

  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

const parallaxScene = document.querySelector("[data-parallax-scene]");
const canUsePointerParallax = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (parallaxScene && canUsePointerParallax && !prefersReducedMotion) {
  let targetX = 0;
  let targetY = 0;
  let currentX = 0;
  let currentY = 0;
  let frameRequested = false;

  const renderParallax = () => {
    currentX += (targetX - currentX) * 0.08;
    currentY += (targetY - currentY) * 0.08;
    parallaxScene.style.setProperty("--parallax-x", `${currentX.toFixed(2)}px`);
    parallaxScene.style.setProperty("--parallax-y", `${currentY.toFixed(2)}px`);

    if (Math.abs(targetX - currentX) > 0.05 || Math.abs(targetY - currentY) > 0.05) {
      requestAnimationFrame(renderParallax);
    } else {
      frameRequested = false;
    }
  };

  window.addEventListener("pointermove", (event) => {
    const x = event.clientX / window.innerWidth - 0.5;
    const y = event.clientY / window.innerHeight - 0.5;
    targetX = x * 18;
    targetY = y * 13;

    if (!frameRequested) {
      frameRequested = true;
      requestAnimationFrame(renderParallax);
    }
  });
}

const processPath = document.querySelector("[data-process-path]");

if (processPath && !prefersReducedMotion) {
  const updateProcessPath = () => {
    const rect = processPath.getBoundingClientRect();
    const start = window.innerHeight * 0.82;
    const end = window.innerHeight * 0.22;
    const rawProgress = (start - rect.top) / (start - end + rect.height);
    const progress = Math.min(1, Math.max(0, rawProgress));

    processPath.style.setProperty("--process-progress", progress.toFixed(3));
    processPath.classList.toggle("is-complete", progress > 0.82);
  };

  updateProcessPath();
  window.addEventListener("scroll", updateProcessPath, { passive: true });
  window.addEventListener("resize", updateProcessPath);
}
