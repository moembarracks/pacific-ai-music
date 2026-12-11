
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

  // PAM UPGRADE 6.1: AUDIO & EVIDENCE UPLOAD SYSTEM

  const pamAudioForm = document.getElementById("pam-audio-form");

  if (pamAudioForm) {

    const pamStatus = document.createElement("div");
    pamStatus.id = "pam-upload-status";
    pamStatus.style.marginTop = "20px";
    pamStatus.style.padding = "15px";
    pamStatus.style.borderRadius = "8px";
    pamAudioForm.appendChild(pamStatus);

    pamAudioForm.addEventListener("submit", function(event) {
      event.preventDefault();

      const artist = document.getElementById("pam-artist-name").value.trim();
      const song = document.getElementById("pam-song-title").value.trim();
      const audio = document.getElementById("pam-audio-file").files[0];
      const artwork = document.getElementById("pam-artwork-file").files[0];
      const rights = document.getElementById("pam-rights-confirmation").checked;

      if (!artist || !song || !audio || !rights) {
        pamStatus.textContent = "Please complete all required fields.";
        return;
      }

      const allowedAudio = /\.(mp3|wav)$/i;

      if (!allowedAudio.test(audio.name)) {
        pamStatus.textContent = "Please select an MP3 or WAV audio file.";
        return;
      }

      if (audio.size > 25 * 1024 * 1024) {
        pamStatus.textContent = "Audio file must not exceed 25 MB.";
        return;
      }

      if (artwork) {
        if (!artwork.type.startsWith("image/")) {
          pamStatus.textContent = "Please select a valid image.";
          return;
        }

        if (artwork.size > 10 * 1024 * 1024) {
          pamStatus.textContent = "Artwork must not exceed 10 MB.";
          return;
        }
      }

      pamStatus.textContent =
        "Submission preview prepared successfully! Artist: " +
        artist + " | Song: " + song +
        ". Your files have NOT been uploaded to a server. Secure submission processing is coming soon.";

    });

  }

  // END PAM UPGRADE 6.1 JAVASCRIPT

});
