
/* PACIFIC AI MUSIC - UPGRADE 1.0 */

document.addEventListener("DOMContentLoaded", function () {

  // 1. Smooth website navigation
  const navigationLinks = document.querySelectorAll(
    'nav a[href^="#"]'
  );

  navigationLinks.forEach(function (link) {
    link.addEventListener("click", function (event) {
      const target = document.querySelector(
        link.getAttribute("href")
      );

      if (target) {
        event.preventDefault();
        target.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });

        navigationLinks.forEach(function (item) {
          item.removeAttribute("aria-current");
        });

        link.setAttribute("aria-current", "location");
      }
    });
  });

  // 2. Automatic copyright year
  const copyright = document.querySelector("footer p");

  if (copyright && copyright.textContent.includes("©")) {
    copyright.textContent =
      "© " + new Date().getFullYear() +
      " Pacific AI Music. All rights reserved.";
  }

  // 3. Back to top button
  const topButton = document.createElement("button");

  topButton.textContent = "↑ Back to Top";
  topButton.setAttribute("aria-label", "Back to top");

  Object.assign(topButton.style, {
    position: "fixed",
    bottom: "20px",
    right: "20px",
    padding: "12px 18px",
    background: "#168bd0",
    color: "#ffffff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "14px",
    fontWeight: "bold",
    display: "none",
    zIndex: "1000"
  });

  document.body.appendChild(topButton);

  window.addEventListener("scroll", function () {
    topButton.style.display =
      window.scrollY > 300 ? "block" : "none";
  });

  topButton.addEventListener("click", function () {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });

  // 4. Website initialization
  console.log(
    "Pacific AI Music Upgrade 1.0 initialized successfully."
  );

});
