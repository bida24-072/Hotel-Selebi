const WHATSAPP_NUMBER = "26772706831";
const LANDLINE_DISPLAY = "+267 262 2009";
const LANDLINE_TEL = "tel:+2672622009";
const HOTEL_EMAIL = "hotelselebi2015@gmail.com";

document.addEventListener("DOMContentLoaded", () => {
  initMenu();
  initHeroSlider();
  initInquiryForms();
});

function initMenu() {
  const btn = document.getElementById("menuBtn");
  const nav = document.getElementById("navLinks");
  if (!btn || !nav) return;
  btn.addEventListener("click", () => nav.classList.toggle("open"));
}

function initHeroSlider() {
  const hero = document.querySelector(".hero");
  if (!hero) return;

  const slides = hero.querySelectorAll(".slide");
  const dotsWrap = hero.querySelector(".slide-dots");
  let index = 0;

  if (dotsWrap) {
    slides.forEach((_, i) => {
      const dot = document.createElement("button");
      dot.className = "slide-dot" + (i === 0 ? " active" : "");
      dot.setAttribute("aria-label", `Slide ${i + 1}`);
      dot.addEventListener("click", () => show(i));
      dotsWrap.appendChild(dot);
    });
  }

  const dots = hero.querySelectorAll(".slide-dot");

  function show(next) {
    slides[index].classList.remove("active");
    if (dots[index]) dots[index].classList.remove("active");
    index = (next + slides.length) % slides.length;
    slides[index].classList.add("active");
    if (dots[index]) dots[index].classList.add("active");
  }

  let timer = setInterval(() => show(index + 1), 3600);
  hero.addEventListener("mouseenter", () => clearInterval(timer));
  hero.addEventListener("mouseleave", () => {
    timer = setInterval(() => show(index + 1), 3600);
  });
}

function initInquiryForms() {
  document.querySelectorAll(".js-booking-form").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const data = new FormData(form);
      const name = data.get("name") || "Guest";
      const org = data.get("organization") || "";
      const service = data.get("service") || "Accommodation";
      const dates = data.get("dates") || "TBD";
      const guests = data.get("guests") || "";
      const notes = data.get("notes") || "";
      const channel = data.get("channel") || "whatsapp";

      const summary =
        `Hotel Selebi Inquiry\n` +
        `Name: ${name}\n` +
        (org ? `Organization: ${org}\n` : "") +
        `Service: ${service}\n` +
        `Dates: ${dates}\n` +
        (guests ? `Guests / Delegates: ${guests}\n` : "") +
        (notes ? `Notes: ${notes}\n` : "") +
        `Landline ref: ${LANDLINE_DISPLAY}`;

      if (channel === "email") {
        window.location.href =
          `mailto:${HOTEL_EMAIL}?subject=${encodeURIComponent("Hotel Selebi Inquiry - " + name)}` +
          `&body=${encodeURIComponent(summary)}`;
      } else {
        window.open(
          `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(summary)}`,
          "_blank"
        );
      }
      form.reset();
    });
  });
}
