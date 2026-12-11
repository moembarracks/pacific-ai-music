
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

  // PAM UPGRADE 6.1: CREATOR MEDIA PREVIEW SYSTEM

  const pamMediaSection = document.getElementById("creator-media-upload");

  if (pamMediaSection) {
    const cards = pamMediaSection.querySelectorAll(".card");

    const creatorInputs = cards[0].querySelectorAll("input");
    const audioInput = cards[1].querySelector("input[type='file']");
    const videoInput = cards[2].querySelector("input[type='file']");
    const documentInput = cards[3].querySelector("input[type='file']");

    const disclosureInputs = cards[4].querySelectorAll("input");
    const creativeDescription = cards[4].querySelector("textarea");
    const rightsCheckbox = cards[4].querySelector("input[type='checkbox']");

    const artistInput = creatorInputs[0];
    const titleInput = creatorInputs[1];
    const aiToolsInput = disclosureInputs[0];

    const previewButton = pamMediaSection.querySelector("button");

    const status = document.createElement("p");
    status.id = "pam-media-status";
    status.style.marginTop = "20px";
    status.style.padding = "15px";
    status.style.borderRadius = "8px";
    previewButton.after(status);

    previewButton.disabled = false;
    previewButton.textContent = "PREPARE SUBMISSION PREVIEW";

    previewButton.addEventListener("click", function () {
      const artist = artistInput.value.trim();
      const title = titleInput.value.trim();

      const audioFiles = Array.from(audioInput.files);
      const videoFiles = Array.from(videoInput.files);
      const documentFiles = Array.from(documentInput.files);

      if (!artist || !title) {
        status.textContent = "Please enter your creator name and project title.";
        return;
      }

      if (
        audioFiles.length === 0 &&
        videoFiles.length === 0 &&
        documentFiles.length === 0
      ) {
        status.textContent = "Please select at least one media file.";
        return;
      }

      if (!rightsCheckbox.checked) {
        status.textContent = "Please confirm your ownership or authority to submit this work.";
        return;
      }

      const validAudio = /\.(mp3|wav|m4a|aac|flac|ogg)$/i;
      const validVideo = /\.(mp4|mov|webm|avi)$/i;
      const validDocument = /\.(pdf|doc|docx|txt)$/i;

      if (audioFiles.some(file => !validAudio.test(file.name))) {
        status.textContent = "Please check your audio file formats.";
        return;
      }

      if (videoFiles.some(file => !validVideo.test(file.name))) {
        status.textContent = "Please check your video file formats.";
        return;
      }

      if (documentFiles.some(file => !validDocument.test(file.name))) {
        status.textContent = "Please check your document file formats.";
        return;
      }

      status.textContent =
        "Submission preview prepared! Creator: " + artist +
        " | Project: " + title +
        " | Audio files: " + audioFiles.length +
        " | Video files: " + videoFiles.length +
        " | Documents: " + documentFiles.length +
        ". This is only a preview. Your files have NOT been uploaded or stored.";

    });
  }

  // PAM UPGRADE 6.1: CREATOR MEDIA PREVIEW SYSTEM

  const pamMediaSection = document.getElementById("creator-media-upload");

  if (pamMediaSection) {
    const cards = pamMediaSection.querySelectorAll(".card");

    const creatorInputs = cards[0].querySelectorAll("input");
    const audioInput = cards[1].querySelector("input[type='file']");
    const videoInput = cards[2].querySelector("input[type='file']");
    const documentInput = cards[3].querySelector("input[type='file']");

    const disclosureInputs = cards[4].querySelectorAll("input");
    const creativeDescription = cards[4].querySelector("textarea");
    const rightsCheckbox = cards[4].querySelector("input[type='checkbox']");

    const artistInput = creatorInputs[0];
    const titleInput = creatorInputs[1];
    const aiToolsInput = disclosureInputs[0];

    const previewButton = pamMediaSection.querySelector("button");

    const status = document.createElement("p");
    status.id = "pam-media-status";
    status.style.marginTop = "20px";
    status.style.padding = "15px";
    status.style.borderRadius = "8px";
    previewButton.after(status);

    previewButton.disabled = false;
    previewButton.textContent = "PREPARE SUBMISSION PREVIEW";

    previewButton.addEventListener("click", function () {
      const artist = artistInput.value.trim();
      const title = titleInput.value.trim();

      const audioFiles = Array.from(audioInput.files);
      const videoFiles = Array.from(videoInput.files);
      const documentFiles = Array.from(documentInput.files);

      if (!artist || !title) {
        status.textContent = "Please enter your creator name and project title.";
        return;
      }

      if (
        audioFiles.length === 0 &&
        videoFiles.length === 0 &&
        documentFiles.length === 0
      ) {
        status.textContent = "Please select at least one media file.";
        return;
      }

      if (!rightsCheckbox.checked) {
        status.textContent = "Please confirm your ownership or authority to submit this work.";
        return;
      }

      const validAudio = /\.(mp3|wav|m4a|aac|flac|ogg)$/i;
      const validVideo = /\.(mp4|mov|webm|avi)$/i;
      const validDocument = /\.(pdf|doc|docx|txt)$/i;

      if (audioFiles.some(file => !validAudio.test(file.name))) {
        status.textContent = "Please check your audio file formats.";
        return;
      }

      if (videoFiles.some(file => !validVideo.test(file.name))) {
        status.textContent = "Please check your video file formats.";
        return;
      }

      if (documentFiles.some(file => !validDocument.test(file.name))) {
        status.textContent = "Please check your document file formats.";
        return;
      }

      status.textContent =
        "Submission preview prepared! Creator: " + artist +
        " | Project: " + title +
        " | Audio files: " + audioFiles.length +
        " | Video files: " + videoFiles.length +
        " | Documents: " + documentFiles.length +
        ". This is only a preview. Your files have NOT been uploaded or stored.";

    });
  }
  
  // END PAM UPGRADE 6.1 JAVASCRIPT

});
u
