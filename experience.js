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

export function initMotion() {
  const { gsap, ScrollTrigger } = window;
  if (!gsap || !ScrollTrigger) return;

  gsap.registerPlugin(ScrollTrigger);
  document.querySelector(".service-list").addEventListener("toggle", () => ScrollTrigger.refresh(true), { capture: true });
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
        .from(".hero-content > p", { y: 12, opacity: .24, duration: .57 }, .09)
        .from(".hero-actions", { y: 6, opacity: .42, duration: .48 }, .15)
        .from(".hero-feature", { opacity: .32, duration: .56 }, .18)
        .from(".hero-image", { opacity: .58, duration: .82 }, 0);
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

    if (!conditions.mobile) {
      gsap.to(".hero-image", {
        scale: 1.085,
        ease: "none",
        scrollTrigger: { trigger: ".hero-stage", start: "top top", end: "bottom top", scrub: true },
      });
    }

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
