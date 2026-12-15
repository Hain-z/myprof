const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

revealElements.forEach((element) => revealObserver.observe(element));

const profileCard = document.querySelector(".profile-card");
const heroVisual = document.querySelector(".hero-visual");

if (window.matchMedia("(pointer: fine)").matches) {
  heroVisual.addEventListener("mousemove", (event) => {
    const rect = heroVisual.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    profileCard.style.transform =
      `rotate(${1.5 - x * 3}deg) perspective(900px) rotateY(${x * 5}deg) rotateX(${y * -5}deg)`;
  });

  heroVisual.addEventListener("mouseleave", () => {
    profileCard.style.transform = "rotate(1.5deg)";
  });
}

document.querySelectorAll(".project-card").forEach((card) => {
  card.querySelector(".project-arrow").addEventListener("click", (event) => {
    event.stopPropagation();
    card.animate(
      [
        { transform: "translateX(0)" },
        { transform: "translateX(6px)" },
        { transform: "translateX(0)" },
      ],
      { duration: 260 }
    );
  });
});

document.getElementById("year").textContent = new Date().getFullYear();
