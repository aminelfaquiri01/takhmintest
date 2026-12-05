const printButton = document.getElementById("printButton");
const backToTopButton = document.getElementById("backToTop");

if (printButton) {
  printButton.addEventListener("click", () => window.print());
}

if (backToTopButton) {
  window.addEventListener("scroll", () => {
    backToTopButton.classList.toggle("is-visible", window.scrollY > 420);
  }, { passive: true });

  backToTopButton.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}
