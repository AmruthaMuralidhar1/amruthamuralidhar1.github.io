const ride = document.querySelector(".ride");
const views = [...ride.querySelectorAll("[data-view]")];
let plan = "Standard";

function showView(index) {
  views.forEach((view, i) => {
    view.hidden = i !== index;
    view.querySelector(".sheet").classList.toggle("enter", i === index);
  });
  ride.querySelector(".phone-top > span").textContent = [
    "18:09",
    "18:10",
    "18:10",
    "18:17",
  ][index];
  const heading = views[index].querySelector("h2");
  heading.tabIndex = -1;
  heading.focus({ preventScroll: true });
}

ride.addEventListener("click", (event) => {
  const choice = event.target.closest("[data-ride]");
  const forward = event.target.closest("[data-go]");
  if (choice) {
    plan = choice.dataset.ride;
    ride
      .querySelectorAll("[data-ride]")
      .forEach((button) =>
        button.setAttribute("aria-pressed", button === choice),
      );
    ride.querySelector(".confirm-text").textContent = `Confirm ${plan}`;
    ride.querySelector(".confirm-price").textContent =
      `${choice.dataset.price} →`;
  }
  if (!forward) return;
  const idx = Number(forward.dataset.go);
  if (idx === 0) ride.querySelector('[data-ride="Standard"]').click();
  if (idx === 2) {
    const large = plan === "XL";
    ride.querySelector('[data-view="2"] h2').textContent = large
      ? "Meet Priya in 7 min"
      : "Meet Priya in 3 min";
    ride.querySelector('[data-view="2"] .ride-label span').textContent = large
      ? "Priya is 7 min away"
      : "Priya is 3 min away";
    ride.querySelectorAll(".driver .sub").forEach((el, i) => {
      const name = large ? "Blue Kia Sorento" : "Blue Kia Niro";
      const plate = large ? "LF24 NKR" : "LJ24 KVN";
      el.textContent = i === 0 ? `4.96 · ${name}` : `${name} · ${plate}`;
    });
    ride.querySelector(".plate").textContent = large ? "LF24 NKR" : "LJ24 KVN";
  }
  showView(idx);
});
