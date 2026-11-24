const fades = document.querySelectorAll(".fade");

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

const heroBg = document.querySelector(".hero-bg");

window.addEventListener("scroll", () => {

  const scrollY = window.scrollY;

  heroBg.style.transform =
      `translateY(${scrollY * 0.4}px)`;

});