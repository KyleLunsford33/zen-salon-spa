const navToggle = document.querySelector(".nav-toggle");
const nav = document.querySelector("#site-nav");

if (navToggle && nav) {
  const setMenu = (open) => {
    nav.classList.toggle("is-open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    navToggle.textContent = open ? "Close" : "Menu";
  };

  navToggle.addEventListener("click", () => {
    setMenu(!nav.classList.contains("is-open"));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenu(false));
  });
}

const dialog = document.querySelector("#lightbox");
const lightboxImage = dialog?.querySelector("img");
const lightboxCaption = dialog?.querySelector("p");
const shots = [...document.querySelectorAll(".shot")];
let index = 0;

function showShot(nextIndex) {
  if (!dialog || !lightboxImage || !lightboxCaption || shots.length === 0) return;
  index = (nextIndex + shots.length) % shots.length;
  const source = shots[index].querySelector("img");
  if (!source) return;
  lightboxImage.src = source.currentSrc || source.src;
  lightboxImage.alt = source.alt;
  lightboxCaption.textContent = shots[index].dataset.caption || source.alt;
  if (!dialog.open) dialog.showModal();
}

shots.forEach((shot, shotIndex) => {
  shot.addEventListener("click", () => showShot(shotIndex));
});

dialog?.querySelector("[data-close]")?.addEventListener("click", () => dialog.close());
dialog?.querySelector("[data-prev]")?.addEventListener("click", () => showShot(index - 1));
dialog?.querySelector("[data-next]")?.addEventListener("click", () => showShot(index + 1));

dialog?.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

document.addEventListener("keydown", (event) => {
  if (!dialog?.open) return;
  if (event.key === "ArrowRight") showShot(index + 1);
  if (event.key === "ArrowLeft") showShot(index - 1);
});
