const fades = document.querySelectorAll(".fade");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!prefersReducedMotion) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {

      if(entry.isIntersecting){
        entry.target.classList.add("show");
      }

    });
  });

  fades.forEach(el => {
    observer.observe(el);
  });
}

const heroBg = document.querySelector(".hero-bg");

if (heroBg && !prefersReducedMotion) {
  window.addEventListener("scroll", () => {

    const scrollY = window.scrollY;

    heroBg.style.transform =
      `translateY(${scrollY * 0.4}px)`;

  }, { passive: true });
}

const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");

if (contactForm && formStatus) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    formStatus.textContent = "入力内容を確認しました。現在は送信機能がないため、内容は送信されていません。";
    formStatus.hidden = false;
  });

  contactForm.addEventListener("input", () => {
    formStatus.textContent = "";
    formStatus.hidden = true;
  });
}
