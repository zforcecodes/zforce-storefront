"use strict";

(() => {
  const menuToggle = document.querySelector("#menuToggle");
  const mainNav = document.querySelector("#mainNav");

  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  });

  mainNav.addEventListener("click", (event) => {
    if (!event.target.closest("a")) return;
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open menu");
  });

  document.querySelectorAll(".cricket-ball").forEach((ball) => {
    ball.addEventListener("click", () => {
      ball.classList.remove("is-bouncing");
      void ball.offsetWidth;
      ball.classList.add("is-bouncing");
    });

    ball.addEventListener("animationend", (event) => {
      if (event.animationName === "ball-bounce") {
        ball.classList.remove("is-bouncing");
      }
    });
  });

  document.querySelectorAll("[data-interest]").forEach((link) => {
    link.addEventListener("click", () => {
      const request = link.dataset.interest;
      document.querySelector("#interestMessage").textContent =
        `Ask us about ${request}. Our current range and pricing can be confirmed directly with the Zforce team.`;
    });
  });
})();
