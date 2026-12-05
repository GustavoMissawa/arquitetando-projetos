import { drawFacade } from "./facade.js";

export function initComparison(figure, reducedMotion) {
  const canvas = figure.querySelector("canvas");
  if (!drawFacade(canvas)) return;

  const input = figure.querySelector("input");
  const guide = figure.querySelector(".comparison-guide");
  const showSplit = (value) => figure.style.setProperty("--split", `${value}%`);
  const syncSplit = () => {
    const value = input.valueAsNumber;
    showSplit(value);
    input.setAttribute("aria-valuetext", `${value}% desenho, ${100 - value}% perspectiva`);
  };

  figure.dataset.ready = "";
  input.hidden = false;
  guide.hidden = false;
  syncSplit();

  const entry = { value: 12 };
  const animateEntry = !reducedMotion.matches && window.gsap;
  if (animateEntry) showSplit(entry.value);
  const tween = animateEntry ? window.gsap.to(entry, {
    value: input.valueAsNumber,
    duration: .83,
    delay: .12,
    ease: "power3.out",
    onUpdate: () => showSplit(entry.value),
  }) : null;

  function finishEntry() {
    tween?.kill();
    syncSplit();
  }

  input.addEventListener("input", finishEntry);
  input.addEventListener("focus", finishEntry);
  input.addEventListener("pointerdown", finishEntry);
  reducedMotion.addEventListener("change", finishEntry);
}

export function initGallery(gallery, reducedMotion) {
  if (!window.EmblaCarousel) return;

  const viewport = gallery.querySelector(".gallery-viewport");
  const controls = gallery.querySelector(".gallery-controls");
  const previous = controls.querySelector(".gallery-prev");
  const next = controls.querySelector(".gallery-next");
  const status = controls.querySelector(".gallery-status");
  const projectButtons = [...controls.querySelectorAll(".gallery-projects button")];
  gallery.classList.add("is-ready");

  const carousel = window.EmblaCarousel(viewport, {
    align: "start",
    loop: false,
    duration: 23,
    breakpoints: { "(prefers-reduced-motion: reduce)": { duration: 0 } },
  });
  const slides = carousel.slideNodes();

  function syncGallery() {
    const active = carousel.selectedScrollSnap();
    const oldFocused = slides.findIndex((slide) => slide.contains(document.activeElement));
    if (oldFocused !== -1 && oldFocused !== active) {
      viewport.focus({ preventScroll: true });
    }

    for (const [index, slide] of slides.entries()) {
      const selected = index === active;
      slide.inert = !selected;
      slide.setAttribute("aria-hidden", String(!selected));
      projectButtons[index].setAttribute("aria-pressed", String(selected));
    }

    previous.setAttribute("aria-disabled", String(!carousel.canScrollPrev()));
    next.setAttribute("aria-disabled", String(!carousel.canScrollNext()));
    status.textContent = `${active + 1} de ${slides.length}`;
  }

  function select(index, event) {
    carousel.scrollTo(index, reducedMotion.matches || event.detail === 0);
  }

  projectButtons.forEach((button, index) => {
    button.addEventListener("click", (event) => select(index, event));
  });
  previous.addEventListener("click", (event) => {
    if (carousel.canScrollPrev()) select(carousel.selectedScrollSnap() - 1, event);
  });
  next.addEventListener("click", (event) => {
    if (carousel.canScrollNext()) select(carousel.selectedScrollSnap() + 1, event);
  });

  viewport.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;

    event.preventDefault();
    const offset = event.key === "ArrowLeft" ? -1 : 1;
    carousel.scrollTo(carousel.selectedScrollSnap() + offset, true);
  });

  viewport.setAttribute("role", "region");
  viewport.setAttribute("aria-roledescription", "carrossel");
  viewport.tabIndex = 0;
  controls.hidden = false;
  carousel.on("select", syncGallery).on("reInit", syncGallery);
  syncGallery();
}

export function initMotion() {
  const { gsap, ScrollTrigger } = window;
  if (!gsap || !ScrollTrigger) return;

  gsap.registerPlugin(ScrollTrigger);
  const media = gsap.matchMedia();
  const completed = new WeakSet();
  let heroEntered = false;

  media.add("(prefers-reduced-motion: no-preference)", () => {
    const settings = { ease: "power2.out", clearProps: "transform,opacity" };
    let entrance;
    if (!heroEntered && window.scrollY < window.innerHeight * .4) {
      entrance = gsap.timeline({ defaults: settings });
      entrance
        .from(".hero-line", { y: 21, opacity: .14, duration: .68, stagger: .075 }, 0)
        .from(".comparison-screen", { y: 14, scale: .987, opacity: .23, duration: .82 }, .06)
        .from(".hero-content > p", { y: 12, opacity: .2, duration: .59 }, .1)
        .from(".hero-actions", { y: 8, opacity: .32, duration: .51 }, .16)
        .from(".comparison-caption", { y: 5, opacity: .27, duration: .51 }, .2);
    }
    heroEntered = true;

    const reveals = new Map();
    const revealPresets = {
      media: { y: 16, opacity: .12, duration: .79 },
      copy: { y: 7, opacity: .90, duration: .55 },
      interactive: { opacity: .90, duration: .56 },
    };
    const headingPreset = { y: 13, opacity: .55, duration: .62 };
    for (const element of document.querySelectorAll("[data-reveal]")) {
      if (element.hidden || completed.has(element) || element.getBoundingClientRect().bottom <= 0) continue;

      const tween = gsap.from(element, {
        ...settings,
        ...(revealPresets[element.dataset.reveal] ?? headingPreset),
        scrollTrigger: { trigger: element, start: "top 96%", once: true },
        onComplete: () => completed.add(element),
      });
      reveals.set(element, tween);
    }

    function finishOnFocus(event) {
      if (!event.target.matches(":focus-visible")) return;

      const element = event.target.closest("[data-reveal]");
      if (element) reveals.get(element)?.progress(1);
      if (event.target.closest(".hero")) entrance?.progress(1);
    }

    document.addEventListener("focusin", finishOnFocus);
    return () => document.removeEventListener("focusin", finishOnFocus);
  });

  media.add({
    motion: "(prefers-reduced-motion: no-preference)",
    mobile: "(max-width: 760px)",
  }, ({ conditions }) => {
    if (!conditions.motion) return;

    const sequence = document.querySelector(".process-sequence");
    const axis = conditions.mobile && !sequence.classList.contains("is-explorer") ? "scaleY" : "scaleX";
    gsap.from(".process-progress", {
      [axis]: 0,
      ease: "none",
      scrollTrigger: {
        trigger: sequence,
        start: "top 91%",
        end: "top 53%",
        scrub: true,
      },
    });
  });
}
