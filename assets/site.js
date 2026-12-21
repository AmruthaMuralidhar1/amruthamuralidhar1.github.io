const dialog = document.querySelector(".viewer");
const links = [...document.querySelectorAll("[data-preview]")];
if (dialog?.showModal && links.length) {
  let index = 0;
  let trigger;
  const image = dialog.querySelector("img");
  const title = dialog.querySelector(".viewer-title");
  const count = dialog.querySelector(".viewer-count");
  function show(i) {
    index = (i + links.length) % links.length;
    const link = links[index];
    image.alt = link.querySelector("img").alt;
    image.src = link.href;
    title.textContent = image.alt;
    count.textContent = `${String(index + 1).padStart(2, "0")} / ${String(links.length).padStart(2, "0")}`;
  }
  links.forEach((link, i) =>
    link.addEventListener("click", (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
        return;
      event.preventDefault();
      trigger = link;
      show(i);
      dialog.showModal();
    }),
  );
  dialog
    .querySelector("[data-prev]")
    .addEventListener("click", () => show(index - 1));
  dialog
    .querySelector("[data-next]")
    .addEventListener("click", () => show(index + 1));
  dialog
    .querySelector("[data-close]")
    .addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      show(index - 1);
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      show(index + 1);
    }
  });
  dialog.addEventListener("close", () =>
    trigger?.focus({ preventScroll: true }),
  );
}

// Mark the section nearest the top of the viewport in the sticky contents.
const sections = [...document.querySelectorAll(".case-section")];
const entries = [...document.querySelectorAll(".contents a")];
if (sections.length && "IntersectionObserver" in window) {
  const reading = new IntersectionObserver(
    (changes) => {
      const arriving = changes.filter((change) => change.isIntersecting);
      if (!arriving.length) return;
      const id = arriving[arriving.length - 1].target.id;
      entries.forEach((link) => {
        if (link.hash === `#${id}`)
          link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    },
    { rootMargin: "-18% 0px -62% 0px" },
  );
  sections.forEach((section) => reading.observe(section));
}
