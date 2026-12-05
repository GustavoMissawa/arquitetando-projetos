const projectDetails = {
  "projeto-tatuape": {
    description: "A marcenaria clara e a iluminação embutida conectam a sala, o jantar e a cozinha. As outras vistas mostram como esses elementos aparecem em cada ambiente.",
    photos: [
      ["tatuape-jantar.webp", "Sala de jantar com pendentes lineares e painel de madeira clara"],
      ["tatuape-cozinha.webp", "Vista da mesa de jantar para a cozinha integrada"],
    ],
  },
  "projeto-mooca": {
    description: "Madeira, couro caramelo e poltronas verdes definem os ambientes sociais. Veja o painel da sala e a integração com o jantar por outros ângulos.",
    photos: [
      ["mooca-painel.webp", "Painel de madeira e duas poltronas verdes na sala de estar"],
      ["mooca-estar.webp", "Sala integrada com poltronas verdes e mesa de jantar ao fundo"],
    ],
  },
  "projeto-cor": {
    description: "A madeira aparece na marcenaria dos ambientes integrados. O verde conecta o revestimento da cozinha aos detalhes da sala.",
    photos: [
      ["apartamento-com-cor-marcenaria.webp", "Bancada com nichos e armários de madeira"],
      ["apartamento-com-cor-cozinha.webp", "Cozinha com revestimento verde e armários de madeira"],
    ],
  },
};

const easeOut = "cubic-bezier(.23, 1, .32, 1)";

export function initProjectViewer(dialog, reducedMotion) {
  if (typeof dialog.showModal !== "function") return;

  const title = dialog.querySelector("#project-sheet-title");
  const meta = dialog.querySelector(".project-sheet-meta");
  const description = dialog.querySelector("#project-sheet-description");
  const imageFrame = dialog.querySelector(".project-sheet-image");
  const photoChoices = dialog.querySelector(".project-photo-choices");
  const status = dialog.querySelector(".project-photo-status");
  const source = dialog.querySelector(".project-sheet-source");
  const close = dialog.querySelector(".project-sheet-close");
  const picker = dialog.querySelector(".project-sheet-picker");
  const projects = [...document.querySelectorAll(".project-card")].filter((card) => projectDetails[card.id]);
  const heroLink = document.querySelector(".hero-projects");
  let photos = [];
  let selected = 0;
  let request = 0;
  let opener;
  let touch;

  function selectPhoto(index, animate) {
    selected = (index + photos.length) % photos.length;
    const currentRequest = ++request;
    const image = new Image();
    const [src, alt] = photos[selected];
    image.alt = alt;
    image.src = src;

    if (!imageFrame.firstElementChild) imageFrame.append(image);
    imageFrame.setAttribute("aria-busy", "true");
    for (const [idx, choice] of [...photoChoices.children].entries()) {
      choice.setAttribute("aria-pressed", String(selected === idx));
    }

    image.decode().then(() => {
      if (currentRequest !== request || !dialog.open) return;

      imageFrame.replaceChildren(image);
      imageFrame.removeAttribute("aria-busy");
      status.textContent = `${selected + 1} de ${photos.length}`;
      if (animate && !reducedMotion.matches) {
        image.animate([{ opacity: .45 }, { opacity: 1 }], { duration: 210, easing: easeOut });
      }
    }).catch(() => {
      if (currentRequest !== request || !dialog.open) return;

      imageFrame.removeAttribute("aria-busy");
      status.textContent = "Imagem indisponível";
    });
  }

  function showProject(card) {
    const details = projectDetails[card.id];
    const poster = card.querySelector(".project-picture img");
    photos = [[poster.getAttribute("src"), poster.alt], ...details.photos.map(([name, alt]) => [
      `./assets/imagens/projetos/${name}`, alt,
    ])];
    title.textContent = card.querySelector("h3").textContent;
    meta.textContent = [...card.querySelectorAll(".project-meta span")].map((item) => item.textContent).join(" · ");
    description.textContent = details.description;
    source.href = card.querySelector(".project-open").href;

    const choices = photos.map(([src, alt], index) => {
      const choice = document.createElement("button");
      const thumbnail = new Image();
      choice.type = "button";
      choice.setAttribute("aria-label", `Imagem ${index + 1}. ${alt}`);
      thumbnail.src = src;
      thumbnail.alt = "";
      choice.append(thumbnail);
      choice.addEventListener("click", (change) => selectPhoto(index, change.detail > 0));
      return choice;
    });
    photoChoices.replaceChildren(...choices);
    imageFrame.replaceChildren();
    status.textContent = "";
    picker.value = card.id;
    if (!dialog.open) dialog.showModal();
    selectPhoto(0, false);
  }

  function openProject(card, control) {
    opener = control;
    showProject(card);
  }

  projects.forEach((card) => {
    picker.add(new Option(card.querySelector("h3").textContent, card.id));
    const button = card.querySelector(".project-open");
    button.setAttribute("aria-haspopup", "dialog");
    button.setAttribute("aria-controls", dialog.id);
    button.addEventListener("click", (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      event.preventDefault();
      openProject(card, button);
    });
  });

  heroLink.setAttribute("aria-haspopup", "dialog");
  heroLink.setAttribute("aria-controls", dialog.id);
  heroLink.addEventListener("click", (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    event.preventDefault();
    const active = projects.find((card) => card.id === heroLink.dataset.project) ?? projects[0];
    openProject(active, heroLink);
  });

  picker.addEventListener("change", () => {
    const active = projects.find((card) => card.id === picker.value);
    if (active) showProject(active);
  });

  close.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener("close", () => {
    request += 1;
    touch = null;
    opener?.focus({ preventScroll: true });
  });
  dialog.querySelector(".project-photo-prev").addEventListener("click", (event) => {
    selectPhoto(selected - 1, event.detail > 0);
  });
  dialog.querySelector(".project-photo-next").addEventListener("click", (event) => {
    selectPhoto(selected + 1, event.detail > 0);
  });

  dialog.addEventListener("keydown", (event) => {
    if (event.target === picker || (event.key !== "ArrowLeft" && event.key !== "ArrowRight")) return;

    event.preventDefault();
    selectPhoto(selected + (event.key === "ArrowLeft" ? -1 : 1), false);
  });

  imageFrame.addEventListener("pointerdown", (event) => {
    if (event.pointerType !== "touch") return;

    touch = { x: event.clientX, y: event.clientY };
    imageFrame.setPointerCapture(event.pointerId);
  });
  imageFrame.addEventListener("pointerup", (event) => {
    if (!touch) return;

    const dx = event.clientX - touch.x;
    const dy = event.clientY - touch.y;
    touch = null;
    if (Math.abs(dx) >= 45 && Math.abs(dx) > Math.abs(dy) * 1.35) {
      selectPhoto(selected + (dx < 0 ? 1 : -1), true);
    }
  });
  imageFrame.addEventListener("pointercancel", () => { touch = null; });
}

export function initStageExplorer(section, form, reducedMotion) {
  const steps = [...section.querySelectorAll(".stage-choice")];
  const sequence = section.querySelector(".process-sequence");
  const board = section.querySelector(".stage-board");
  const response = board.querySelector(".stage-response");
  const heading = response.querySelector(".stage-heading");
  const description = response.querySelector(".stage-description");
  const rooms = [...board.querySelectorAll(".plan-room")];
  const action = board.querySelector(".stage-continue");
  let selected = steps[0];

  function selectStep(button, animate) {
    const source = button.closest("li");
    selected = button;
    for (const [index, step] of steps.entries()) {
      const active = step === button;
      step.setAttribute("aria-pressed", String(active));
      rooms[index].classList.toggle("is-current", active);
    }
    heading.textContent = source.querySelector("h3").textContent;
    description.textContent = source.querySelector("p").textContent;
    for (const presentation of response.getAnimations()) presentation.cancel();
    if (animate && !reducedMotion.matches) {
      response.animate(
        [{ opacity: .42, transform: "translateY(4px)" }, { opacity: 1, transform: "none" }],
        { duration: 220, easing: easeOut },
      );
    }
  }

  for (const button of steps) {
    button.addEventListener("click", (event) => {
      if (selected !== button) selectStep(button, event.detail > 0);
    });
    button.hidden = false;
  }

  action.addEventListener("click", (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    form.elements.servico.value = selected.dataset.service;
    form.focus({ preventScroll: true });
  });

  selectStep(selected, false);
  sequence.classList.add("is-explorer");
  board.hidden = false;
}
