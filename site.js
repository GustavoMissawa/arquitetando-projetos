import { initComparison, initMotion } from "./experience.js?v=4";
import { initProjectViewer, initStageExplorer } from "./explore.js?v=4";
import { initFeaturedProjects, initProjectIndex } from "./portfolio.js";

const mobile = window.matchMedia("(max-width: 760px)");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const header = document.querySelector(".site-header");
const menu = document.querySelector(".menu-button");
const navigation = document.querySelector(".site-nav");
const menuLabel = menu.querySelector(".menu-label");

function setMenu(open, restoreFocus = false) {
  menu.setAttribute("aria-expanded", String(open));
  menuLabel.textContent = open ? "Fechar" : "Menu";
  header.classList.toggle("menu-open", open);
  if (restoreFocus) menu.focus();
}

menu.hidden = false;
header.classList.add("has-menu");

menu.addEventListener("click", () => {
  setMenu(menu.getAttribute("aria-expanded") === "false");
});

navigation.addEventListener("click", (event) => {
  const link = event.target.closest("a");
  if (!link || !mobile.matches) return;

  setMenu(false);
  const section = document.getElementById(link.hash.slice(1));
  if (section) {
    section.tabIndex = -1;
    section.focus({ preventScroll: true });
  }
});

document.addEventListener("keydown", (event) => {
  document.documentElement.dataset.input = "keyboard";
  if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    setMenu(false, true);
  }
});

document.addEventListener("pointerdown", (event) => {
  delete document.documentElement.dataset.input;
  if (!header.contains(event.target) && menu.getAttribute("aria-expanded") === "true") {
    setMenu(false, header.contains(document.activeElement) && !event.target.closest("a,button,input,select,textarea"));
  }
});

header.addEventListener("focusout", (event) => {
  if (event.relatedTarget && !header.contains(event.relatedTarget) && menu.getAttribute("aria-expanded") === "true") {
    setMenu(false);
  }
});

mobile.addEventListener("change", () => setMenu(false));

const form = document.querySelector(".briefing");
const nameField = form.elements.nome;

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const name = data.get("nome").trim();
  if (!name) {
    nameField.setCustomValidity("Informe seu nome para preparar a mensagem.");
    nameField.reportValidity();
    return;
  }

  const service = data.get("servico");
  const context = data.get("contexto").trim();
  const lines = [
    `Olá! Meu nome é ${name} e gostaria de conversar sobre um projeto.`,
    `Serviço de interesse: ${service}.`,
  ];
  if (context) lines.push(context);

  const destination = new URL("https://wa.me/5511983072563");
  destination.searchParams.set("text", lines.join("\n\n"));
  window.location.assign(destination);
});

nameField.addEventListener("input", () => nameField.setCustomValidity(""));
form.hidden = false;

initComparison(document.querySelector(".comparison"), reducedMotion);
initFeaturedProjects(document.querySelector(".hero"), reducedMotion);
initProjectIndex(document.querySelector(".portfolio"), reducedMotion);
initProjectViewer(document.querySelector(".project-dialog"), reducedMotion);
initStageExplorer(document.querySelector(".process"), form, reducedMotion);
initMotion();
