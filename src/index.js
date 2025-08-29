const hidden = document.querySelectorAll(".hidden");
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      } else {
        entry.target.classList.remove("show");
      }
    });
  },
  {
    treshold: 0.5
    // rootMargin:"-50px"
  }
);
hidden.forEach((entry) => {
  observer.observe(entry);
});
