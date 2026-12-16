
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
  
  // END PAM UPGRADE 6.1 JAVASCRIPT


  // PAM PROFESSIONAL IDENTITY & FORMS SYSTEM 1.0
  (function(){
    if(document.getElementById("pam-identity-form-styles")) return;
    const style=document.createElement("style");
    style.id="pam-identity-form-styles";
    style.textContent=`
      .pam-identity-form,.pam-identity-panel{position:relative;border:1px solid rgba(76,198,255,.38)!important;border-radius:18px!important;background:linear-gradient(145deg,rgba(13,39,65,.98),rgba(8,20,42,.98))!important;box-shadow:0 16px 42px rgba(0,0,0,.22),inset 0 1px rgba(255,255,255,.04)}
      .pam-identity-form{padding:clamp(16px,3vw,28px)!important}
      .pam-identity-form label,.pam-identity-panel label{display:block;color:#dceeff;font-weight:650;line-height:1.45;margin:13px 0 7px}
      .pam-identity-form input:not([type=checkbox]):not([type=radio]):not([type=file]),.pam-identity-form select,.pam-identity-form textarea,.pam-identity-panel input:not([type=checkbox]):not([type=radio]):not([type=file]),.pam-identity-panel select,.pam-identity-panel textarea{width:100%;max-width:100%;min-height:46px;padding:12px 14px;border:1px solid #426782;border-radius:10px;background:#071426;color:#f5f9ff;font:inherit;outline:none;transition:border-color .18s,box-shadow .18s}
      .pam-identity-form textarea,.pam-identity-panel textarea{min-height:110px;resize:vertical}
      .pam-identity-form input:focus,.pam-identity-form select:focus,.pam-identity-form textarea:focus,.pam-identity-panel input:focus,.pam-identity-panel select:focus,.pam-identity-panel textarea:focus{border-color:#48caff;box-shadow:0 0 0 3px rgba(72,202,255,.16)}
      .pam-identity-form input[type=checkbox],.pam-identity-form input[type=radio],.pam-identity-panel input[type=checkbox],.pam-identity-panel input[type=radio]{accent-color:#48caff;transform:scale(1.08);margin-right:8px}
      .pam-identity-form input[type=file],.pam-identity-panel input[type=file]{width:100%;padding:12px;border:1px dashed #5283a5;border-radius:10px;background:rgba(5,18,35,.65);color:#dceeff}
      .pam-identity-form button,.pam-identity-panel button{min-height:44px;border:0;border-radius:10px;padding:12px 18px;font-weight:800;letter-spacing:.2px;cursor:pointer}
      .pam-identity-form button:focus-visible,.pam-identity-panel button:focus-visible{outline:3px solid #ffe08a;outline-offset:3px}
      .pam-identity-form [aria-invalid=true]{border-color:#ff8794!important;box-shadow:0 0 0 3px rgba(255,95,120,.12)}
      .pam-identity-form .pam-form-kicker,.pam-identity-panel .pam-form-kicker{display:inline-flex;align-items:center;gap:7px;color:#7de8ff;font-size:11px;font-weight:800;letter-spacing:1.5px;text-transform:uppercase;margin-bottom:8px}
      .pam-identity-form .pam-form-kicker:before,.pam-identity-panel .pam-form-kicker:before{content:"";width:18px;height:2px;background:linear-gradient(90deg,#48caff,#c18cff)}
      .pam-identity-form .pam-form-help,.pam-identity-panel .pam-form-help{color:#a9c1d6;font-size:12px;line-height:1.55}

      /* PAM GLOBAL FORM FIELD FINISH — replace browser-white fields everywhere */
      body :where(input:not([type=checkbox]):not([type=radio]):not([type=range]):not([type=submit]):not([type=button]):not([type=reset]),select,textarea){
        color-scheme:dark!important;
        background:linear-gradient(135deg,#102b46 0%,#0b1d33 100%)!important;
        color:#f4f9ff!important;
        border:1px solid #39708f!important;
        border-radius:11px!important;
        box-shadow:inset 0 1px 3px rgba(0,0,0,.28),0 2px 8px rgba(0,0,0,.12)!important;
        caret-color:#55dcff!important;
      }
      body :where(input:not([type=checkbox]):not([type=radio]):not([type=range]):not([type=submit]):not([type=button]):not([type=reset]),select,textarea)::placeholder{color:#91aec5!important;opacity:1}
      body :where(input,select,textarea):focus{border-color:#55dcff!important;outline:none!important;box-shadow:0 0 0 3px rgba(85,220,255,.19),0 0 18px rgba(0,190,255,.09)!important}
      body :where(select option){background:#102b46!important;color:#f4f9ff!important}
      body :where(input[type=file]){color:#d9efff!important;background:linear-gradient(135deg,#102b46,#0b1d33)!important;border:1px dashed #55bfe5!important;border-radius:11px!important;padding:12px!important}
      body :where(input[type=checkbox],input[type=radio]){accent-color:#55dcff!important}
      body :where(input:-webkit-autofill,input:-webkit-autofill:hover,input:-webkit-autofill:focus){
        -webkit-text-fill-color:#f4f9ff!important;
        -webkit-box-shadow:0 0 0 1000px #102b46 inset!important;
        transition:background-color 99999s ease-out 0s;
      }
      @media(max-width:600px){.pam-identity-form,.pam-identity-panel{border-radius:14px!important}.pam-identity-form button,.pam-identity-panel button{width:100%}}
    `;
    document.head.appendChild(style);
    const scopes=[...document.querySelectorAll("form,section[id*='registration'],section[id*='submission'],section[id*='profile'],section[id*='account'],section[id*='licens'],section[id*='creative-lab'],section[id*='declaration'],#creator-media-upload")];
    scopes.forEach((scope)=>{
      if(scope.dataset.pamIdentityReady==="1")return;
      const controls=scope.querySelectorAll("input,select,textarea");
      if(!controls.length)return;
      scope.dataset.pamIdentityReady="1";
      scope.classList.add(scope.tagName==="FORM"?"pam-identity-form":"pam-identity-panel");
      if(!scope.querySelector(".pam-form-kicker")){
        const kicker=document.createElement("div");
        kicker.className="pam-form-kicker";
        kicker.textContent="Pacific AI Music · Creator Identity";
        scope.insertBefore(kicker,scope.firstChild);
      }
      controls.forEach((field)=>{
        if(field.type==="hidden"||field.type==="submit"||field.type==="button")return;
        if(!field.getAttribute("aria-label")&&!field.labels?.length&&field.placeholder){
          field.setAttribute("aria-label",field.placeholder);
        }
        if(field.type==="email")field.autocomplete="email";
        if(field.type==="tel")field.autocomplete="tel";
        if(field.type==="password")field.autocomplete=field.autocomplete||"current-password";
      });
    });
    console.info("PAM Professional Identity & Forms System 1.0 ready. Visual and accessibility enhancement only.");
  })();

  // PAM PROFESSIONAL IDENTITY & FORMS SYSTEM 1.1 — COMPLETE FORM COVERAGE
  (function(){
    if(document.getElementById("pam-complete-form-finish")) return;
    const style=document.createElement("style");
    style.id="pam-complete-form-finish";
    style.textContent=`
      body form{position:relative;color:#edf7ff;border:1px solid rgba(72,202,255,.34);border-radius:16px;background:linear-gradient(145deg,rgba(15,43,69,.96),rgba(7,20,38,.98));box-shadow:0 12px 32px rgba(0,0,0,.18)}
      body form label{display:block;color:#dceeff;font-weight:650;line-height:1.45;margin:13px 0 7px}
      body form input:not([type=checkbox]):not([type=radio]):not([type=range]):not([type=submit]):not([type=button]):not([type=reset]),body form select,body form textarea{display:block;width:100%;max-width:100%;min-height:46px;padding:12px 14px;border:1px solid #39708f!important;border-radius:10px!important;background:linear-gradient(135deg,#102b46,#0b1d33)!important;color:#f4f9ff!important;font:inherit;color-scheme:dark}
      body form textarea{min-height:112px;resize:vertical}
      body form input[type=file]{display:block;width:100%;padding:12px;border:1px dashed #55bfe5!important;border-radius:10px;background:#0b1d33!important;color:#d9efff!important}
      body form input[type=checkbox],body form input[type=radio]{accent-color:#55dcff;transform:scale(1.08);margin-right:8px}
      body form button,body form input[type=submit]{min-height:46px;border-radius:10px;font-weight:800;cursor:pointer}
      body form :focus-visible{outline:2px solid #55dcff;outline-offset:3px}
      body form [aria-invalid=true]{border-color:#ff8794!important;box-shadow:0 0 0 3px rgba(255,95,120,.14)!important}
      body form .pam-form-kicker{display:block;margin:0 0 12px;color:#7de8ff;font-size:11px;font-weight:800;letter-spacing:1.4px;text-transform:uppercase}
      body form .pam-form-kicker:before{content:"";display:inline-block;width:18px;height:2px;margin:0 8px 3px 0;background:linear-gradient(90deg,#48caff,#c18cff)}
      @media(max-width:600px){body form{border-radius:13px}body form button,body form input[type=submit]{width:100%;margin-top:8px}}
    `;
    document.head.appendChild(style);
    document.querySelectorAll("form").forEach(function(form){
      form.classList.add("pam-identity-form");
      form.setAttribute("data-pam-form-ready","1");
      if(!form.querySelector(".pam-form-kicker")){
        const kicker=document.createElement("div");
        kicker.className="pam-form-kicker";
        kicker.textContent="Pacific AI Music · Secure Creator Experience";
        form.insertBefore(kicker,form.firstChild);
      }
      form.querySelectorAll("input,select,textarea").forEach(function(field){
        if(field.type==="hidden"||field.type==="submit"||field.type==="button")return;
        if(!field.id&&field.name)field.id="pam-field-"+field.name.replace(/[^a-zA-Z0-9_-]/g,"-");
        if(!field.getAttribute("aria-label")&&!field.labels?.length&&field.placeholder)field.setAttribute("aria-label",field.placeholder);
        if(field.required)field.setAttribute("aria-required","true");
        if(field.type==="email")field.autocomplete="email";
        if(field.type==="tel")field.autocomplete="tel";
      });
      form.addEventListener("invalid",function(event){event.target.setAttribute("aria-invalid","true")},true);
      ["input","change"].forEach(function(eventName){
        form.addEventListener(eventName,function(event){
          const field=event.target;
          if(field.matches("input,select,textarea")&&field.checkValidity())field.removeAttribute("aria-invalid");
        });
      });
    });
    console.info("PAM complete form finish 1.1 ready — all existing forms covered.");
  })();



});
