const easing = "cubic-bezier(.23, 1, .32, 1)";

export function initFeaturedProjects(hero, reducedMotion) {
  const rail = hero.querySelector(".feature-rail");
  const stage = hero.querySelector(".hero-stage");
  const imageFrame = hero.querySelector(".hero-image");
  const title = hero.querySelector(".featured-title");
  const kind = hero.querySelector(".featured-kind");
  const link = hero.querySelector(".hero-projects");
  const count = hero.querySelector(".feature-count");
  const controls = [...rail.querySelectorAll("[data-feature]")];
  const cards = controls.map((button) => document.getElementById(button.dataset.feature));
  let active = 0;
  let requested = 0;
  let loadId = 0;
  let entrance;
  let touch;

  function show(index, animated) {
    const next = (index + cards.length) % cards.length;
    if (next === requested) return;

    requested = next;
    const revision = ++loadId;
    const image = new Image();
    image.alt = "";
    image.src = cards[next].dataset.featureImage;

    image.decode().then(() => {
      if (revision !== loadId) return;

      const current = imageFrame.lastElementChild;
      entrance?.cancel();
      active = next;
      const project = cards[active];
      title.textContent = project.querySelector("h3").textContent;
      kind.textContent = project.querySelector(".project-kind").textContent;
      link.dataset.project = project.id;
      link.href = project.querySelector(".project-open").href;
      count.textContent = `${String(active + 1).padStart(2, "0")} / ${String(cards.length).padStart(2, "0")}`;
      count.setAttribute("aria-label", `Destaque ${active + 1} de ${cards.length}`);
      for (const [position, button] of controls.entries()) {
        button.setAttribute("aria-pressed", String(position === active));
      }

      if (animated && !reducedMotion.matches) {
        imageFrame.replaceChildren(current, image);
        entrance = image.animate(
          [{ opacity: 0, transform: "scale(1.045)" }, { opacity: 1, transform: "none" }],
          { duration: 480, easing },
        );
        entrance.onfinish = () => imageFrame.replaceChildren(image);
      } else {
        imageFrame.replaceChildren(image);
      }
    }).catch(() => {
      if (revision === loadId) requested = active;
    });
  }

  for (const [index, button] of controls.entries()) {
    button.addEventListener("click", (event) => show(index, event.detail > 0));
  }

  rail.querySelector(".feature-prev").addEventListener("click", (event) => {
    show(requested - 1, event.detail > 0);
  });
  rail.querySelector(".feature-next").addEventListener("click", (event) => {
    show(requested + 1, event.detail > 0);
  });

  rail.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      show(requested + (event.key === "ArrowLeft" ? -1 : 1), false);
    }
  });

  stage.addEventListener("pointerdown", (event) => {
    if (event.pointerType !== "touch" || event.target.closest("a, button")) return;

    touch = { x: event.clientX, y: event.clientY };
    stage.setPointerCapture(event.pointerId);
  });
  stage.addEventListener("pointerup", (event) => {
    if (!touch) return;

    const dx = event.clientX - touch.x;
    const dy = event.clientY - touch.y;
    touch = null;
    if (Math.abs(dx) >= 54 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      show(requested + (dx < 0 ? 1 : -1), true);
    }
  });
  stage.addEventListener("pointercancel", () => { touch = null; });
  reducedMotion.addEventListener("change", () => {
    if (!reducedMotion.matches || !entrance) return;

    entrance.cancel();
    imageFrame.replaceChildren(imageFrame.lastElementChild);
  });

  rail.hidden = false;
}

export function initProjectIndex(section, reducedMotion) {
  const catalog = section.querySelector(".project-catalog");
  const switcher = section.querySelector(".catalog-views");
  const options = [...switcher.querySelectorAll("button")];
  const cards = [...catalog.querySelectorAll(".project-card")];

  for (const button of options) {
    button.addEventListener("click", (event) => {
      const next = button.dataset.view;
      if (catalog.dataset.layout === next) return;

      const animated = event.detail > 0 && !reducedMotion.matches;
      const previous = animated ? cards.map((card) => card.getBoundingClientRect()) : [];
      catalog.dataset.layout = next;
      window.ScrollTrigger?.refresh(true);
      for (const option of options) option.setAttribute("aria-pressed", String(option === button));

      if (animated) {
        const current = cards.map((card) => card.getBoundingClientRect());
        cards.forEach((card, index) => {
          for (const animation of card.getAnimations()) animation.cancel();
          const dx = Math.max(-24, Math.min(24, previous[index].left - current[index].left));
          const dy = Math.max(-20, Math.min(20, previous[index].top - current[index].top));
          card.animate(
            [{ opacity: .65, transform: `translate(${dx}px, ${dy}px)` }, { opacity: 1, transform: "none" }],
            { duration: 245, easing },
          );
        });
      }
    });
  }
  switcher.hidden = false;
}
