
/* PACIFIC AI MUSIC - UPGRADE 1.0 */

document.addEventListener("DOMContentLoaded", function () {

  // 1. Reliable internal navigation (including dynamically added PAM sections)
  // Use event delegation so links added after page load work on mobile and desktop.
  document.addEventListener("click", function (event) {
    const link = event.target && event.target.closest
      ? event.target.closest('a[href^="#"]')
      : null;
    if (!link) return;

    const rawHash = link.getAttribute("href");
    if (!rawHash || rawHash === "#") return;

    let targetId;
    try {
      targetId = decodeURIComponent(rawHash.slice(1));
    } catch (error) {
      targetId = rawHash.slice(1);
    }

    const target = document.getElementById(targetId);
    if (!target) return; // Keep normal browser behaviour if a target is unavailable.

    event.preventDefault();

    // Update the address bar without triggering an abrupt native jump.
    try {
      history.pushState(null, "", "#" + encodeURIComponent(targetId));
    } catch (error) {
      // Scrolling still works if the browser blocks history updates.
    }

    target.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      block: "start"
    });

    document.querySelectorAll('nav a[aria-current="location"]').forEach(function (item) {
      item.removeAttribute("aria-current");
    });
    if (link.closest("nav")) link.setAttribute("aria-current", "location");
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


/* PAM CREATIVE PROJECT LIBRARY 1.0
   Local-first project save/restore/export. No files or personal content are uploaded.
*/
document.addEventListener("DOMContentLoaded", function () {
  if (document.getElementById("pam-creative-project-library")) return;

  const anchor = document.getElementById("pam-ai-creative-studio") ||
                 document.getElementById("pam-ai-avatar-studio");
  if (!anchor) return;

  const section = document.createElement("section");
  section.id = "pam-creative-project-library";
  section.setAttribute("aria-labelledby", "pam-project-library-title");
  section.style.cssText = "padding:38px 18px;background:linear-gradient(145deg,#061326,#0c2944);color:#f4f9ff;";
  section.innerHTML = `
    <div style="max-width:1050px;margin:auto">
      <div style="text-align:center;margin-bottom:22px">
        <div style="color:#65dcff;font-size:11px;font-weight:800;letter-spacing:1.7px">PAM CREATOR WORKSPACE</div>
        <h2 id="pam-project-library-title" style="color:#fff;margin:8px 0;font-size:clamp(25px,4vw,36px)">Creative Project Library</h2>
        <p style="color:#b9d1e4;max-width:700px;margin:0 auto">Save and reopen your avatar scripts, song concepts and music-video plans on this device. Export a backup so you can move projects to another device.</p>
      </div>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:14px">
        <div style="background:#102943;border:1px solid #315b78;border-radius:15px;padding:18px">
          <label for="pam-project-title" style="display:block;color:#dceeff;font-weight:700;margin-bottom:7px">Project title</label>
          <input id="pam-project-title" maxlength="100" placeholder="e.g. Izzy Kentis — New Music Video" style="width:100%;box-sizing:border-box;padding:12px;border-radius:9px">
          <label for="pam-project-notes" style="display:block;color:#dceeff;font-weight:700;margin:13px 0 7px">Project notes</label>
          <textarea id="pam-project-notes" rows="5" maxlength="5000" placeholder="Add production notes, scene ideas, collaborators or next steps..." style="width:100%;box-sizing:border-box;padding:12px;border-radius:9px"></textarea>
          <button type="button" id="pam-project-save" style="width:100%;margin-top:12px;padding:12px;border:0;border-radius:9px;background:linear-gradient(90deg,#168bd0,#37c9e8);color:#041426;font-weight:900">Save current project</button>
          <p id="pam-project-status" role="status" aria-live="polite" style="color:#f5c542;font-size:12px;line-height:1.5"></p>
        </div>
        <div style="background:#102943;border:1px solid #315b78;border-radius:15px;padding:18px">
          <h3 style="color:#65dcff;margin:0 0 10px">Your saved projects</h3>
          <div id="pam-project-list" aria-live="polite" style="display:grid;gap:9px"></div>
          <button type="button" id="pam-project-export" style="width:100%;margin-top:12px;padding:11px;border:1px solid #55dcff;border-radius:9px;background:#123e5d;color:#fff;font-weight:800">Export project backup</button>
          <label for="pam-project-import" style="display:block;color:#dceeff;font-weight:700;margin:14px 0 7px">Restore a PAM backup (.json)</label>
          <input id="pam-project-import" type="file" accept="application/json,.json" style="width:100%;box-sizing:border-box">
          <button type="button" id="pam-project-clear" style="width:100%;margin-top:12px;padding:10px;border:1px solid #8d5360;border-radius:9px;background:#3a202b;color:#ffe4e8;font-weight:700">Clear saved projects on this device</button>
        </div>
      </div>
      <p style="color:#9db8cc;font-size:12px;line-height:1.6;margin:16px 2px 0">Privacy: projects are stored in this browser's local storage only. They are not uploaded to PAM, backed up to a server or shared with other devices. Browser data clearing may erase them. Export a backup before changing devices. Uploaded image/audio files are not included.</p>
    </div>`;
  anchor.insertAdjacentElement("afterend", section);

  const $ = id => section.querySelector("#" + id);
  const storageKey = "pamCreativeProjectLibraryV1";
  const status = $("pam-project-status");
  let projects = [];
  try {
    const parsed = JSON.parse(localStorage.getItem(storageKey) || "[]");
    if (Array.isArray(parsed)) projects = parsed.filter(p => p && typeof p.id === "string");
  } catch (error) {
    status.textContent = "Saved project data could not be read. Export or clear browser data only if you understand the consequences.";
  }

  function readCurrent() {
    const value = id => {
      const el = document.getElementById(id);
      return el ? (el.value || "").trim() : "";
    };
    const file = document.getElementById("pam-avatar-audio")?.files?.[0] ||
                 document.getElementById("pam-studio-audio")?.files?.[0];
    return {
      avatarName: value("pam-avatar-name"),
      avatarScript: value("pam-avatar-script"),
      voicePreference: value("pam-avatar-voice"),
      originalLyrics: value("pam-avatar-lyrics"),
      movieStyle: value("pam-avatar-movie-style"),
      moviePlan: value("pam-avatar-movie-plan-output"),
      studioTheme: value("pam-studio-theme"),
      studioGenre: value("pam-studio-genre"),
      studioMood: value("pam-studio-mood"),
      studioNotes: value("pam-studio-notes"),
      videoConcept: value("pam-studio-video-concept"),
      videoFormat: value("pam-studio-video-format"),
      selectedAudioFileName: file ? file.name : ""
    };
  }

  function writeCurrent(data) {
    const map = {
      "pam-avatar-name": data.avatarName,
      "pam-avatar-script": data.avatarScript,
      "pam-avatar-voice": data.voicePreference,
      "pam-avatar-lyrics": data.originalLyrics,
      "pam-avatar-movie-style": data.movieStyle,
      "pam-avatar-movie-plan-output": data.moviePlan,
      "pam-studio-theme": data.studioTheme,
      "pam-studio-genre": data.studioGenre,
      "pam-studio-mood": data.studioMood,
      "pam-studio-notes": data.studioNotes,
      "pam-studio-video-concept": data.videoConcept,
      "pam-studio-video-format": data.videoFormat
    };
    Object.entries(map).forEach(([id, value]) => {
      const el = document.getElementById(id);
      if (el && typeof value === "string") el.value = value;
    });
  }

  function persist() {
    try {
      localStorage.setItem(storageKey, JSON.stringify(projects));
      return true;
    } catch (error) {
      status.textContent = "Could not save. Your browser may be out of storage space. Export or remove an older project.";
      return false;
    }
  }

  function render() {
    const list = $("pam-project-list");
    list.replaceChildren();
    if (!projects.length) {
      const empty = document.createElement("p");
      empty.textContent = "No projects saved yet. Create a draft and tap Save current project.";
      empty.style.cssText = "color:#a9c4d8;font-size:13px;line-height:1.5";
      list.appendChild(empty);
      return;
    }
    projects.slice().reverse().forEach(project => {
      const card = document.createElement("div");
      card.style.cssText = "padding:12px;border:1px solid #315b78;border-radius:10px;background:#0a2036";
      const title = document.createElement("strong");
      title.textContent = project.title;
      title.style.cssText = "display:block;color:#fff;overflow-wrap:anywhere";
      const meta = document.createElement("small");
      meta.textContent = new Date(project.updatedAt).toLocaleString();
      meta.style.cssText = "display:block;color:#9fc2d8;margin:4px 0 9px";
      const actions = document.createElement("div");
      actions.style.cssText = "display:flex;gap:7px;flex-wrap:wrap";
      const load = document.createElement("button");
      load.type = "button";
      load.textContent = "Open";
      load.addEventListener("click", () => {
        writeCurrent(project.data || {});
        $("pam-project-title").value = project.title;
        status.textContent = "Project opened in the creator tools. Save again after editing to update this copy.";
        section.scrollIntoView({behavior:"smooth", block:"start"});
      });
      const remove = document.createElement("button");
      remove.type = "button";
      remove.textContent = "Delete";
      remove.addEventListener("click", () => {
        if (!window.confirm("Delete this saved project from this device?")) return;
        projects = projects.filter(item => item.id !== project.id);
        if (persist()) { render(); status.textContent = "Project deleted from this device."; }
      });
      [load, remove].forEach(button => {
        button.style.cssText = "padding:8px 12px;border:1px solid #4b83a2;border-radius:8px;background:#123e5d;color:#fff;font-weight:700";
        actions.appendChild(button);
      });
      card.append(title, meta, actions);
      list.appendChild(card);
    });
  }

  $("pam-project-save").addEventListener("click", () => {
    const title = $("pam-project-title").value.trim();
    if (!title) { status.textContent = "Enter a project title before saving."; $("pam-project-title").focus(); return; }
    const existing = projects.find(p => p.title.toLowerCase() === title.toLowerCase());
    const record = {
      id: existing ? existing.id : (window.crypto?.randomUUID ? crypto.randomUUID() : String(Date.now()) + Math.random().toString(16).slice(2)),
      title,
      updatedAt: new Date().toISOString(),
      data: readCurrent()
    };
    if (existing) projects = projects.map(p => p.id === existing.id ? record : p);
    else projects.push(record);
    if (persist()) { render(); status.textContent = "Project saved on this device. It has not been uploaded to PAM."; }
  });

  $("pam-project-export").addEventListener("click", () => {
    const backup = { format:"PAM-Creative-Project-Library", version:1, exportedAt:new Date().toISOString(), projects };
    const blob = new Blob([JSON.stringify(backup, null, 2)], {type:"application/json"});
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "PAM-Creative-Projects-Backup.json";
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    status.textContent = "Backup file prepared. Keep it somewhere safe.";
  });

  $("pam-project-import").addEventListener("change", async event => {
    const file = event.target.files && event.target.files[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) { status.textContent = "Backup is too large (maximum 2 MB)."; event.target.value = ""; return; }
    try {
      const backup = JSON.parse(await file.text());
      if (backup.format !== "PAM-Creative-Project-Library" || backup.version !== 1 || !Array.isArray(backup.projects)) throw new Error("Unsupported backup format.");
      const valid = backup.projects.filter(p => p && typeof p.id === "string" && typeof p.title === "string" && p.data && typeof p.data === "object");
      const merged = new Map(projects.map(p => [p.id, p]));
      valid.forEach(p => merged.set(p.id, p));
      projects = Array.from(merged.values()).slice(-100);
      if (persist()) { render(); status.textContent = valid.length + " project(s) restored or updated."; }
    } catch (error) {
      status.textContent = "Could not restore this file. Choose a valid PAM project backup.";
    } finally {
      event.target.value = "";
    }
  });

  $("pam-project-clear").addEventListener("click", () => {
    if (!window.confirm("Clear every PAM project saved in this browser? Export a backup first if you may need them.")) return;
    projects = [];
    try { localStorage.removeItem(storageKey); render(); status.textContent = "Saved PAM projects cleared from this device."; }
    catch (error) { status.textContent = "The browser did not allow the saved data to be cleared."; }
  });

  render();
  console.info("PAM Creative Project Library 1.0 ready — local-only storage.");
});

/* PERAZUM AVATAR STUDIO 2.0 — ON-DEVICE SPEECH PREVIEW
   Uses the browser's built-in speech engine only. No audio is uploaded or generated by PAM.
*/
document.addEventListener("DOMContentLoaded", function () {
  const root = document.getElementById("pam-ai-avatar-studio");
  const script = document.getElementById("pam-avatar-script");
  const voiceSelect = document.getElementById("pam-avatar-voice");
  const status = document.getElementById("pam-avatar-script-status");
  const previewButton = document.getElementById("pam-avatar-script-preview");
  if (!root || !script || !voiceSelect || !previewButton || root.dataset.speechPreviewReady === "1") return;
  root.dataset.speechPreviewReady = "1";

  const actions = document.createElement("div");
  actions.style.cssText = "display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:9px";
  const speak = document.createElement("button");
  speak.type = "button";
  speak.textContent = "▶ Play voice preview";
  speak.style.cssText = "padding:12px 10px;border:1px solid #55dcff;border-radius:9px;background:#087eaa;color:#fff;font-weight:800";
  const stop = document.createElement("button");
  stop.type = "button";
  stop.textContent = "■ Stop preview";
  stop.style.cssText = "padding:12px 10px;border:1px solid #54738b;border-radius:9px;background:#193c56;color:#fff;font-weight:800";
  previewButton.insertAdjacentElement("afterend", actions);
  actions.append(speak, stop);

  function stopSpeech() {
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  }
  speak.addEventListener("click", function () {
    const text = script.value.trim();
    if (!text) { if (status) status.textContent = "Write an avatar script before playing the voice preview."; return; }
    if (!("speechSynthesis" in window) || typeof SpeechSynthesisUtterance === "undefined") {
      if (status) status.textContent = "This browser does not support on-device speech preview. Your script can still be copied or downloaded.";
      return;
    }
    stopSpeech();
    const utterance = new SpeechSynthesisUtterance(text);
    const preference = voiceSelect.value;
    utterance.lang = "en-PG";
    utterance.rate = 0.96;
    utterance.pitch = preference === "professional-female" ? 1.12 : 0.92;
    const voices = window.speechSynthesis.getVoices();
    const preferred = voices.find(v => preference === "professional-female"
      ? /female|woman/i.test(v.name)
      : /male|man/i.test(v.name));
    if (preferred) utterance.voice = preferred;
    utterance.onstart = () => { if (status) status.textContent = "Playing an on-device browser voice preview. This is not a finished AI voice recording."; };
    utterance.onend = () => { if (status) status.textContent = "Voice preview finished. Change the script or voice preference and play again."; };
    utterance.onerror = () => { if (status) status.textContent = "The browser could not play this voice preview. Try another browser voice or device."; };
    window.speechSynthesis.speak(utterance);
  });
  stop.addEventListener("click", function () {
    stopSpeech();
    if (status) status.textContent = "Voice preview stopped.";
  });
  window.addEventListener("pagehide", stopSpeech);
  console.info("Perazum Avatar Studio 2.0 on-device speech preview ready.");
});


/* PERAZUM AVATAR STUDIO 3.0 — LOCAL AVATAR PRESENTATION PREVIEW
   Combines the selected portrait, avatar name and script in one presentation panel.
   Voice playback remains the browser's on-device speech preview; this is not lip-sync.
*/
document.addEventListener("DOMContentLoaded", function () {
  const root = document.getElementById("pam-ai-avatar-studio");
  if (!root || root.dataset.presentationPreviewReady === "1") return;

  const photoInput = root.querySelector("#pam-avatar-photo");
  const photoPreview = root.querySelector("#pam-avatar-photo-preview");
  const nameInput = root.querySelector("#pam-avatar-name");
  const scriptInput = root.querySelector("#pam-avatar-script");
  if (!photoInput || !photoPreview || !nameInput || !scriptInput) return;

  root.dataset.presentationPreviewReady = "1";

  const panel = document.createElement("section");
  panel.id = "pam-avatar-presentation-preview";
  panel.setAttribute("aria-label", "Avatar presentation preview");
  panel.style.cssText = "margin-top:18px;padding:18px;background:linear-gradient(135deg,#0b2036,#123b58);border:1px solid #55dcff;border-radius:16px;";

  const heading = document.createElement("h3");
  heading.textContent = "5 · Avatar presentation preview";
  heading.style.cssText = "margin:0 0 8px;color:#65dcff;font-size:18px;";

  const intro = document.createElement("p");
  intro.textContent = "See your selected avatar, presenter name and script together before recording or sending the project to a video service.";
  intro.style.cssText = "margin:0 0 14px;color:#c5d9e8;font-size:13px;line-height:1.6;";

  const stage = document.createElement("div");
  stage.style.cssText = "display:grid;grid-template-columns:minmax(110px,180px) minmax(0,1fr);gap:16px;align-items:center;padding:14px;background:#071426;border:1px solid #315b78;border-radius:12px;";

  const image = document.createElement("img");
  image.alt = "Avatar presentation portrait";
  image.style.cssText = "display:none;width:100%;max-height:210px;object-fit:contain;border-radius:10px;background:#102943;";

  const placeholder = document.createElement("div");
  placeholder.textContent = "Your avatar image will appear here";
  placeholder.style.cssText = "min-height:130px;display:flex;align-items:center;justify-content:center;text-align:center;padding:10px;border:1px dashed #4b83a2;border-radius:10px;color:#9fc2d8;font-size:12px;";

  const details = document.createElement("div");
  details.style.cssText = "min-width:0;";

  const presenter = document.createElement("h4");
  presenter.style.cssText = "margin:0 0 9px;color:#f5c542;font-size:18px;overflow-wrap:anywhere;";

  const scriptLabel = document.createElement("div");
  scriptLabel.textContent = "PRESENTATION SCRIPT";
  scriptLabel.style.cssText = "margin-bottom:6px;color:#65dcff;font-size:10px;font-weight:900;letter-spacing:1px;";

  const transcript = document.createElement("p");
  transcript.style.cssText = "margin:0;color:#f4f9ff;white-space:pre-wrap;overflow-wrap:anywhere;font-size:13px;line-height:1.7;";

  details.append(presenter, scriptLabel, transcript);
  stage.append(image, placeholder, details);

  const note = document.createElement("p");
  note.textContent = "Preview only: the browser can speak the script using the voice controls above. Real mouth movement, lip-sync, rendered video and MP4 export are not connected yet.";
  note.style.cssText = "margin:12px 0 0;color:#a9c4d8;font-size:12px;line-height:1.6;";

  const update = function () {
    presenter.textContent = nameInput.value.trim() || "Your avatar presenter";
    transcript.textContent = scriptInput.value.trim() || "Your presentation script will appear here as you write.";
    const selectedImage = photoPreview.getAttribute("src");
    if (photoPreview.style.display !== "none" && selectedImage) {
      image.src = selectedImage;
      image.style.display = "block";
      placeholder.style.display = "none";
    } else {
      image.removeAttribute("src");
      image.style.display = "none";
      placeholder.style.display = "flex";
    }
  };

  panel.append(heading, intro, stage, note);
  const audioSection = root.querySelector("#pam-avatar-audio");
  const audioCard = audioSection && audioSection.closest("div[style]");
  (audioCard || root).insertAdjacentElement("afterend", panel);

  [nameInput, scriptInput].forEach(el => el.addEventListener("input", update));
  photoInput.addEventListener("change", function () {
    window.requestAnimationFrame(update);
  });
  update();
  console.info("Perazum Avatar Studio 3.0 local presentation preview ready.");
});



/* PAM FIVE FEATURE SUITE 1.0 — LOCAL INTERACTIVE TEST RELEASE */
document.addEventListener("DOMContentLoaded", function () {
  if (document.getElementById("pam-community-suite")) return;

  const style = document.createElement("style");
  style.id = "pam-community-suite-styles";
  style.textContent = `
    #pam-community-suite[hidden]{display:none!important}
    #pam-community-suite{padding:58px 7%;background:radial-gradient(ellipse at 12% 0%,#123b5d,transparent 38%),linear-gradient(145deg,#061326,#0b2038 58%,#071426);color:#f4f8ff;border-top:1px solid #24516d}
    #pam-community-suite *{box-sizing:border-box}
    #pam-community-suite .pfs-wrap{max-width:1180px;margin:auto}
    #pam-community-suite .pfs-kicker{color:#f0c76c;font-size:11px;font-weight:900;letter-spacing:2px;text-align:center}
    #pam-community-suite h2{font-size:clamp(27px,4vw,39px);text-align:center;margin:8px 0;color:#fff}
    #pam-community-suite .pfs-intro{max-width:760px;margin:0 auto 22px;text-align:center;color:#bdd1e2}
    #pam-community-suite .pfs-notice{padding:12px 15px;margin:18px auto 24px;border:1px solid #9b7838;border-radius:11px;background:#302817;color:#ffe7ad;font-size:12px;line-height:1.6}
    #pam-community-suite .pfs-tabs{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:9px;margin:20px 0}
    #pam-community-suite button,#pam-community-suite input,#pam-community-suite textarea,#pam-community-suite select{font:inherit}
    #pam-community-suite button{cursor:pointer}
    #pam-community-suite .pfs-tab{min-height:48px;padding:10px 8px;border:1px solid #38627f;border-radius:10px;background:#102b45;color:#dceeff;font-weight:800;font-size:12px}
    #pam-community-suite .pfs-tab[aria-selected=true]{border:2px solid #55dcff;background:linear-gradient(110deg,#087da8,#15527b);color:#fff}
    #pam-community-suite .pfs-panel{padding:clamp(15px,3vw,24px);border:1px solid #2d5875;border-radius:17px;background:linear-gradient(145deg,#102943,#091b30);box-shadow:0 14px 38px #0004}
    #pam-community-suite .pfs-panel h3{margin:0 0 8px;color:#65dcff;font-size:21px}
    #pam-community-suite .pfs-muted{color:#a9c5d9;font-size:13px;line-height:1.6}
    #pam-community-suite .pfs-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:12px;margin-top:16px}
    #pam-community-suite .pfs-card{padding:15px;border:1px solid #315a77;border-radius:12px;background:#0a2036;min-width:0}
    #pam-community-suite .pfs-card strong{color:#fff}
    #pam-community-suite .pfs-chip{display:inline-block;padding:4px 8px;border-radius:20px;background:#183d58;color:#9ceaff;font-size:10px;font-weight:800}
    #pam-community-suite .pfs-action{min-height:42px;padding:10px 14px;border:1px solid #4d9bb8;border-radius:9px;background:#087eaa;color:#fff;font-weight:800}
    #pam-community-suite .pfs-secondary{background:#173651;border-color:#456983}
    #pam-community-suite .pfs-danger{background:#43232d;border-color:#925264;color:#ffe4e8}
    #pam-community-suite input,#pam-community-suite textarea,#pam-community-suite select{width:100%;min-height:44px;padding:11px 12px;border:1px solid #426b88;border-radius:9px;background:#071a2d;color:#f7fbff;margin:5px 0 11px}
    #pam-community-suite textarea{min-height:90px;resize:vertical}
    #pam-community-suite label{display:block;color:#dceeff;font-size:13px;font-weight:700}
    #pam-community-suite .pfs-row{display:flex;gap:9px;flex-wrap:wrap;align-items:center}
    #pam-community-suite .pfs-row input{flex:1;min-width:180px}
    #pam-community-suite .pfs-item{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:11px 0;border-bottom:1px solid #24445d}
    #pam-community-suite .pfs-item:last-child{border-bottom:0}
    #pam-community-suite .pfs-status{min-height:22px;color:#f3cf75;font-size:12px;margin-top:10px}
    #pam-community-suite .pfs-empty{padding:18px;border:1px dashed #456983;border-radius:10px;color:#a9c5d9;text-align:center;font-size:13px}
    #pam-community-suite .pfs-hidden{display:none!important}
    @media(max-width:760px){#pam-community-suite{padding:42px 15px}#pam-community-suite .pfs-tabs{grid-template-columns:repeat(2,minmax(0,1fr))}#pam-community-suite .pfs-tab:last-child{grid-column:1/-1}}
    @media(prefers-reduced-motion:reduce){#pam-community-suite *{scroll-behavior:auto!important;transition:none!important}}
  `;
  document.head.appendChild(style);

  const section=document.createElement("section");
  section.id="pam-community-suite";
  section.hidden=true;
  section.innerHTML=`
    <div class="pfs-wrap">
      <div class="pfs-kicker">PACIFIC AI MUSIC · NEW EXPERIENCE</div>
      <h2>Discover. Connect. Create.</h2>
      <p class="pfs-intro">Explore five new PAM experiences designed for artists and listeners across the Pacific.</p>
      <div class="pfs-notice"><strong>TEST RELEASE — IMPORTANT:</strong> These features are interactive website prototypes. Test entries are saved only in this browser on this device. They are not published to other members, sent to PAM servers, or proof of artist verification. Do not enter passwords, payment details or sensitive personal information.</div>
      <div class="pfs-tabs" role="tablist" aria-label="PAM feature areas">
        <button class="pfs-tab" role="tab" aria-selected="true" data-tab="alerts">🔔 Notifications</button>
        <button class="pfs-tab" role="tab" aria-selected="false" data-tab="discover">🌏 Discover Music</button>
        <button class="pfs-tab" role="tab" aria-selected="false" data-tab="community">💬 Fan Community</button>
        <button class="pfs-tab" role="tab" aria-selected="false" data-tab="playlists">🎵 Playlists</button>
        <button class="pfs-tab" role="tab" aria-selected="false" data-tab="identity">✓ Artist Identity</button>
      </div>
      <div class="pfs-panel" id="pfs-content" role="tabpanel" aria-live="polite"></div>
    </div>`;
  // Keep this feature suite off the homepage until a visitor asks to open it.
  section.hidden = true;
  const anchor=document.querySelector(".header")||document.body.firstElementChild;
  if(anchor&&anchor.parentNode)anchor.insertAdjacentElement("afterend",section);else document.body.prepend(section);
  // Keep the suite hidden until a visitor deliberately selects its directory link.
  const directoryLink=document.querySelector('.pam-service-directory a[href="#pam-community-suite"]');
  if(directoryLink) directoryLink.addEventListener("click",()=>{section.hidden=false;});

  const key="pamFiveFeatureSuiteV1";
  const read=()=>{try{return JSON.parse(localStorage.getItem(key)||"{}")}catch(e){return {}}};
  const save=data=>{try{localStorage.setItem(key,JSON.stringify(data));return true}catch(e){return false}};
  let state=read();
  const content=section.querySelector("#pfs-content");
  const status=(message)=>{const el=content.querySelector(".pfs-status");if(el)el.textContent=message};
  const esc=value=>String(value??"").replace(/[&<>"\']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;", "\'":"&#39;"}[ch]));
  const examples=[
    {name:"Pacific Island Reggae",genre:"Reggae",region:"Pacific",detail:"Explore island rhythms and original releases."},
    {name:"PNG Gospel Voices",genre:"Gospel",region:"Papua New Guinea",detail:"Discover uplifting original gospel music."},
    {name:"Afro-Pacific Fusion",genre:"Afro / Fusion",region:"Global Pacific",detail:"A meeting point for contemporary sounds."},
    {name:"Island R&B Sessions",genre:"R&B",region:"Pacific",detail:"Smooth melodies and modern island production."}
  ];
  const notifications=()=>Array.isArray(state.notifications)?state.notifications:[
    {id:"welcome",title:"Welcome to the PAM feature test",detail:"Your new notification centre is ready to explore.",read:false},
    {id:"creator",title:"Creator tools spotlight",detail:"Visit Creator Studio to explore the existing creator workspace.",read:false},
    {id:"rights",title:"Creator ownership matters",detail:"PAM continues to put original work and rights protection first.",read:true}
  ];

  function render(tab){
    section.querySelectorAll(".pfs-tab").forEach(b=>b.setAttribute("aria-selected",String(b.dataset.tab===tab)));
    if(tab==="alerts"){
      const items=notifications();
      content.innerHTML=`<h3>Notification Centre</h3><p class="pfs-muted">A single place to review PAM activity updates and announcements.</p><div class="pfs-row"><span class="pfs-chip">${items.filter(n=>!n.read).length} unread</span><button class="pfs-action pfs-secondary" id="pfs-read-all">Mark all as read</button><button class="pfs-action" id="pfs-add-alert">Add test alert</button></div><div class="pfs-card" style="margin-top:14px">${items.length?items.map(n=>`<div class="pfs-item"><div><strong>${esc(n.title)}</strong><div class="pfs-muted">${esc(n.detail)}</div><span class="pfs-chip">${n.read?"Read":"Unread"}</span></div><button class="pfs-action pfs-secondary" data-read="${esc(n.id)}">${n.read?"Seen":"Mark read"}</button></div>`).join(""):'<div class="pfs-empty">You are all caught up.</div>'}</div><div class="pfs-status" role="status"></div>`;
      content.querySelector("#pfs-read-all").onclick=()=>{state.notifications=items.map(n=>({...n,read:true}));save(state);render("alerts")};
      content.querySelector("#pfs-add-alert").onclick=()=>{state.notifications=[{id:"test-"+Date.now(),title:"Your PAM test alert",detail:"This sample alert was created on this device.",read:false},...items];save(state);render("alerts");status("Test notification added to this browser.")};
      content.querySelectorAll("[data-read]").forEach(b=>b.onclick=()=>{state.notifications=items.map(n=>n.id===b.dataset.read?{...n,read:true}:n);save(state);render("alerts")});
    }else if(tab==="discover"){
      content.innerHTML=`<h3>Music Discovery</h3><p class="pfs-muted">Explore genre and regional discovery collections. The cards below are sample collections, not live catalogue listings.</p><label for="pfs-search">Search sample collections</label><input id="pfs-search" placeholder="Try gospel, reggae, Pacific..."><div class="pfs-grid" id="pfs-discovery-grid"></div><div class="pfs-status" role="status"></div>`;
      const draw=()=>{const q=content.querySelector("#pfs-search").value.toLowerCase();const found=examples.filter(x=>(x.name+" "+x.genre+" "+x.region).toLowerCase().includes(q));content.querySelector("#pfs-discovery-grid").innerHTML=found.length?found.map((x,i)=>`<article class="pfs-card"><span class="pfs-chip">${esc(x.region)}</span><h4 style="color:#65dcff;margin:10px 0 5px">${esc(x.name)}</h4><strong>${esc(x.genre)}</strong><p class="pfs-muted">${esc(x.detail)}</p><button class="pfs-action" data-collection="${esc(x.name)}">Save collection</button></article>`).join(""):'<div class="pfs-empty">No matching sample collections. Try another search.</div>';content.querySelectorAll("[data-collection]").forEach(b=>b.onclick=()=>{const item=examples.find(x=>x.name===b.dataset.collection);if(!item)return;state.savedCollections=Array.isArray(state.savedCollections)?state.savedCollections:[];if(!state.savedCollections.includes(item.name))state.savedCollections.push(item.name);save(state);status(item.name+" saved in this browser.")})};
      content.querySelector("#pfs-search").addEventListener("input",draw);draw();
    }else if(tab==="community"){
      const posts=Array.isArray(state.posts)?state.posts:[];
      content.innerHTML=`<h3>Fan Community</h3><p class="pfs-muted">A local community-board prototype. Your test posts remain private to this browser and are not visible to other PAM visitors.</p><label for="pfs-post-name">Display name (optional)</label><input id="pfs-post-name" maxlength="50" placeholder="Your artist or fan name"><label for="pfs-post-text">Your community update</label><textarea id="pfs-post-text" maxlength="500" placeholder="Share a music update, encouragement or question..."></textarea><button class="pfs-action" id="pfs-post-submit">Publish local test post</button><div class="pfs-status" role="status"></div><h4 style="color:#fff;margin:22px 0 8px">Your test feed</h4><div>${posts.length?posts.slice().reverse().map(p=>`<article class="pfs-card" style="margin:9px 0"><strong>${esc(p.name||"PAM community member")}</strong><span class="pfs-muted"> · ${esc(new Date(p.createdAt).toLocaleString())}</span><p style="white-space:pre-wrap;overflow-wrap:anywhere">${esc(p.text)}</p><span class="pfs-chip">Local test post</span></article>`).join(""):'<div class="pfs-empty">No test posts yet. Write the first community update above.</div>'}</div><button class="pfs-action pfs-danger" id="pfs-clear-posts">Clear my local test posts</button>`;
      content.querySelector("#pfs-post-submit").onclick=()=>{const textValue=content.querySelector("#pfs-post-text").value.trim();if(!textValue){status("Write a short update before publishing.");return}state.posts=posts.concat({name:content.querySelector("#pfs-post-name").value.trim(),text:textValue,createdAt:new Date().toISOString()}).slice(-50);save(state);render("community");status("Your post is saved locally on this device only.")};
      content.querySelector("#pfs-clear-posts").onclick=()=>{state.posts=[];save(state);render("community")};
    }else if(tab==="playlists"){
      const lists=Array.isArray(state.playlists)?state.playlists:[];
      content.innerHTML=`<h3>Personal Playlists</h3><p class="pfs-muted">Create a playlist and add song titles to organise your listening ideas. This test does not stream or upload audio.</p><label for="pfs-list-name">Playlist name</label><input id="pfs-list-name" maxlength="70" placeholder="e.g. Pacific Gospel Favourites"><button class="pfs-action" id="pfs-create-list">Create playlist</button><div class="pfs-status" role="status"></div><div style="margin-top:16px">${lists.length?lists.map((l,i)=>`<article class="pfs-card" style="margin:10px 0"><div class="pfs-row" style="justify-content:space-between"><strong>${esc(l.name)}</strong><span class="pfs-chip">${l.songs.length} tracks</span></div><div class="pfs-row" style="margin-top:10px"><input data-song-input="${i}" placeholder="Song title to add" aria-label="Song title"><button class="pfs-action" data-song-add="${i}">Add song</button></div><ul style="color:#c5d9e8;padding-left:20px">${l.songs.map(s=>"<li>"+esc(s)+"</li>").join("")||"<li>No songs added yet.</li>"}</ul><button class="pfs-action pfs-danger" data-list-delete="${i}">Delete playlist</button></article>`).join(""):'<div class="pfs-empty">You have not created a playlist yet.</div>'}</div>`;
      content.querySelector("#pfs-create-list").onclick=()=>{const name=content.querySelector("#pfs-list-name").value.trim();if(!name){status("Enter a playlist name first.");return}state.playlists=lists.concat({name,songs:[]}).slice(-30);save(state);render("playlists");status("Playlist created on this device.")};
      content.querySelectorAll("[data-song-add]").forEach(b=>b.onclick=()=>{const i=Number(b.dataset.songAdd),input=content.querySelector('[data-song-input="'+i+'"]'),song=input.value.trim();if(!song){status("Enter a song title first.");return}state.playlists[i].songs.push(song);save(state);render("playlists");status("Song title added to your local playlist.")});
      content.querySelectorAll("[data-list-delete]").forEach(b=>b.onclick=()=>{state.playlists.splice(Number(b.dataset.listDelete),1);save(state);render("playlists")});
    }else if(tab==="identity"){
      const draft=state.identityDraft||{};
      content.innerHTML=`<h3>Verified Artist Identity</h3><p class="pfs-muted">Prepare an artist identity review request. This form is a local draft only: it does not verify an artist, upload identity documents or submit a request to PAM.</p><form id="pfs-identity-form"><label for="pfs-artist-name">Artist / stage name</label><input id="pfs-artist-name" maxlength="80" required value="${esc(draft.name||"")}" placeholder="Your public artist name"><label for="pfs-artist-email">Contact email</label><input id="pfs-artist-email" type="email" maxlength="120" required value="${esc(draft.email||"")}" placeholder="Your contact email"><label for="pfs-artist-links">Official music or social links (optional)</label><textarea id="pfs-artist-links" maxlength="700" placeholder="Paste public profile links only">${esc(draft.links||"")}</textarea><label><input id="pfs-artist-confirm" type="checkbox" required style="width:auto;min-height:0;margin-right:8px">I confirm that I control or am authorised to represent this artist profile.</label><button class="pfs-action" type="submit">Save identity review draft</button></form><div class="pfs-status" role="status"></div><div class="pfs-notice" style="margin-bottom:0">No verification badge is awarded by this prototype. PAM must independently check artist identity, profile control and supporting evidence through a secure review process before granting verified status. Never enter ID numbers or upload identity documents in this test form.</div>`;
      content.querySelector("#pfs-identity-form").onsubmit=e=>{e.preventDefault();state.identityDraft={name:content.querySelector("#pfs-artist-name").value.trim(),email:content.querySelector("#pfs-artist-email").value.trim(),links:content.querySelector("#pfs-artist-links").value.trim(),savedAt:new Date().toISOString()};save(state);status("Identity review draft saved locally. No verification request has been submitted.")};
    }
  }
  section.querySelectorAll(".pfs-tab").forEach(b=>b.addEventListener("click",()=>render(b.dataset.tab)));
  render("alerts");
  console.info("PAM Five Feature Suite 1.0 ready — local interactive test release.");
});



/* PAM CREATOR LAUNCHPAD 1.0 — LOCAL TEST RELEASE */
document.addEventListener("DOMContentLoaded", function () {
  if (document.getElementById("pam-creator-launchpad")) return;
  const style=document.createElement("style");
  style.textContent=`
    #pam-creator-launchpad[hidden]{display:none!important}
    #pam-creator-launchpad{padding:52px 7%;background:linear-gradient(135deg,#091a2d,#102c45 55%,#081629);color:#f5f9ff;border-top:1px solid #28516e}
    #pam-creator-launchpad *{box-sizing:border-box}
    #pam-creator-launchpad .pcl-wrap{max-width:1180px;margin:auto}
    #pam-creator-launchpad .pcl-kicker{text-align:center;color:#eac46e;font-size:11px;font-weight:900;letter-spacing:2px}
    #pam-creator-launchpad h2{text-align:center;color:white;font-size:clamp(26px,4vw,38px);margin:8px 0}
    #pam-creator-launchpad .pcl-intro{text-align:center;color:#b7ccdf;max-width:760px;margin:0 auto 22px;line-height:1.6}
    #pam-creator-launchpad .pcl-alert{padding:12px 14px;border:1px solid #92743c;border-radius:10px;background:#302817;color:#ffe7b0;font-size:12px;line-height:1.6;margin:18px 0}
    #pam-creator-launchpad .pcl-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px}
    #pam-creator-launchpad .pcl-card{padding:16px;border:1px solid #315875;border-radius:13px;background:#0a2036}
    #pam-creator-launchpad h3{color:#66dcff;margin:0 0 8px;font-size:19px}
    #pam-creator-launchpad p{line-height:1.6}
    #pam-creator-launchpad .pcl-muted{color:#afc6d9;font-size:13px}
    #pam-creator-launchpad label{display:block;color:#e1effb;font-weight:700;font-size:13px;margin-top:10px}
    #pam-creator-launchpad input,#pam-creator-launchpad textarea,#pam-creator-launchpad select{width:100%;padding:11px;margin:5px 0 8px;border:1px solid #456b87;border-radius:8px;background:#06192b;color:white;font:inherit;min-height:42px}
    #pam-creator-launchpad textarea{min-height:100px;resize:vertical}
    #pam-creator-launchpad button{padding:10px 14px;border:1px solid #4a9bb9;border-radius:9px;background:#087da8;color:white;font-weight:800;cursor:pointer;min-height:40px}
    #pam-creator-launchpad button.secondary{background:#173650;border-color:#456982}
    #pam-creator-launchpad button.danger{background:#48232c;border-color:#925263}
    #pam-creator-launchpad .pcl-tabs{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:9px;margin:20px 0}
    #pam-creator-launchpad .pcl-tabs button{background:#102d47;border-color:#385d78;font-size:12px}
    #pam-creator-launchpad .pcl-tabs button[aria-selected=true]{background:#087da8;border:2px solid #67dcff}
    #pam-creator-launchpad .pcl-panel{padding:clamp(15px,3vw,24px);border:1px solid #315875;border-radius:16px;background:#0b2035}
    #pam-creator-launchpad .pcl-status{min-height:22px;color:#f2d17c;font-size:12px;margin-top:9px}
    #pam-creator-launchpad .pcl-check{display:flex;gap:10px;align-items:flex-start;padding:10px 0;border-bottom:1px solid #25445c;color:#d9e8f5;font-size:13px}
    #pam-creator-launchpad .pcl-check input{width:auto;min-height:0;margin:3px 0}
    #pam-creator-launchpad .pcl-preview{white-space:pre-wrap;overflow-wrap:anywhere;background:#06182a;border:1px solid #345c78;border-radius:10px;padding:14px;color:#dcecf8;line-height:1.6}
    @media(max-width:700px){#pam-creator-launchpad{padding:40px 15px}#pam-creator-launchpad .pcl-tabs{grid-template-columns:repeat(2,minmax(0,1fr))}}
  `;
  document.head.appendChild(style);
  const section=document.createElement("section");
  section.id="pam-creator-launchpad";
  section.hidden=true;
  section.innerHTML=`
    <div class="pcl-wrap">
      <div class="pcl-kicker">PACIFIC AI MUSIC · CREATOR WORKSPACE</div>
      <h2>PAM Creator Launchpad</h2>
      <p class="pcl-intro">Prepare your next release, introduce your music professionally, connect with potential collaborators and check your rights-readiness before submission.</p>
      <div class="pcl-alert"><strong>LOCAL TEST RELEASE:</strong> These tools save drafts in this browser on this device only. They do not upload music, publish announcements, contact artists, submit releases or provide legal clearance. Do not enter passwords, payment details or identity-document numbers.</div>
      <div class="pcl-tabs" role="tablist" aria-label="Creator Launchpad tools">
        <button role="tab" aria-selected="true" data-panel="release">📅 Release Planner</button>
        <button role="tab" aria-selected="false" data-panel="kit">🎤 Artist Media Kit</button>
        <button role="tab" aria-selected="false" data-panel="collab">🤝 Collaboration Board</button>
        <button role="tab" aria-selected="false" data-panel="rights">🛡 Rights Checklist</button>
      </div>
      <div class="pcl-panel" id="pcl-panel" role="tabpanel" aria-live="polite"></div>
    </div>`;
  const first=document.getElementById("pam-community-suite");
  if(first&&first.parentNode)first.insertAdjacentElement("afterend",section);else document.body.appendChild(section);
  const storageKey="pamCreatorLaunchpadV1";
  const load=()=>{try{return JSON.parse(localStorage.getItem(storageKey)||"{}")}catch(e){return {}}};
  let data=load();
  const panel=section.querySelector("#pcl-panel");
  const safe=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const persist=()=>{try{localStorage.setItem(storageKey,JSON.stringify(data));return true}catch(e){return false}};
  const say=t=>{const el=panel.querySelector(".pcl-status");if(el)el.textContent=t};
  function show(which){
    section.querySelectorAll("[data-panel]").forEach(b=>b.setAttribute("aria-selected",String(b.dataset.panel===which)));
    if(which==="release"){
      const items=Array.isArray(data.releases)?data.releases:[];
      panel.innerHTML=`<h3>Release Planner</h3><p class="pcl-muted">Map out an upcoming single, EP or album. Dates and progress are planning notes, not a distribution booking.</p><label for="pcl-title">Release title</label><input id="pcl-title" maxlength="100" placeholder="Enter your song or project title"><label for="pcl-type">Release type</label><select id="pcl-type"><option>Single</option><option>EP</option><option>Album</option><option>Music video</option></select><label for="pcl-date">Target release date</label><input id="pcl-date" type="date"><label for="pcl-stage">Planning stage</label><select id="pcl-stage"><option>Writing / production</option><option>Recording complete</option><option>Mixing and mastering</option><option>Artwork and promotion</option><option>Ready for rights review</option></select><button id="pcl-save-release">Save release plan</button><div class="pcl-status" role="status"></div><div class="pcl-grid" style="margin-top:15px">${items.length?items.map((r,i)=>`<article class="pcl-card"><strong>${safe(r.title)}</strong><p class="pcl-muted">${safe(r.type)} · ${safe(r.date||"Date not set")}</p><span class="pcl-muted">Stage: ${safe(r.stage)}</span><p><button class="danger" data-remove-release="${i}">Remove plan</button></p></article>`).join(""):'<div class="pcl-card pcl-muted">No release plans saved yet.</div>'}</div>`;
      panel.querySelector("#pcl-save-release").onclick=()=>{const title=panel.querySelector("#pcl-title").value.trim();if(!title){say("Enter a release title first.");return}data.releases=(data.releases||[]).concat({title,type:panel.querySelector("#pcl-type").value,date:panel.querySelector("#pcl-date").value,stage:panel.querySelector("#pcl-stage").value}).slice(-30);persist();show("release");say("Release plan saved locally on this device.")};
      panel.querySelectorAll("[data-remove-release]").forEach(b=>b.onclick=()=>{data.releases.splice(Number(b.dataset.removeRelease),1);persist();show("release")});
    }else if(which==="kit"){
      const k=data.kit||{};
      panel.innerHTML=`<h3>Artist Media Kit Builder</h3><p class="pcl-muted">Create a simple professional artist introduction to copy into your own promotional materials.</p><label for="pcl-artist">Artist / stage name</label><input id="pcl-artist" maxlength="80" value="${safe(k.artist||"")}" placeholder="Artist name"><label for="pcl-genre">Music style / genre</label><input id="pcl-genre" maxlength="100" value="${safe(k.genre||"")}" placeholder="e.g. PNG island reggae, gospel, R&B"><label for="pcl-bio">Short artist biography</label><textarea id="pcl-bio" maxlength="900" placeholder="Introduce your music and creative journey">${safe(k.bio||"")}</textarea><label for="pcl-links">Public music / social links</label><textarea id="pcl-links" maxlength="600" placeholder="Add links to public profiles or releases">${safe(k.links||"")}</textarea><div class="pcl-grid"><button id="pcl-preview-kit">Generate preview</button><button class="secondary" id="pcl-save-kit">Save draft</button></div><div class="pcl-status" role="status"></div><h4 style="color:#fff">Media kit preview</h4><div class="pcl-preview" id="pcl-kit-preview">Your artist introduction will appear here.</div>`;
      const build=()=>{const v={artist:panel.querySelector("#pcl-artist").value.trim(),genre:panel.querySelector("#pcl-genre").value.trim(),bio:panel.querySelector("#pcl-bio").value.trim(),links:panel.querySelector("#pcl-links").value.trim()};panel.querySelector("#pcl-kit-preview").textContent=[v.artist||"Artist name",v.genre?"Genre: "+v.genre:"",v.bio,v.links?"Public links: "+v.links:""].filter(Boolean).join("\\n\\n");return v};
      panel.querySelector("#pcl-preview-kit").onclick=()=>{build();say("Preview generated. Check the wording before using it.")};
      panel.querySelector("#pcl-save-kit").onclick=()=>{data.kit=build();persist();say("Media kit draft saved locally.")};
    }else if(which==="collab"){
      const posts=Array.isArray(data.collabs)?data.collabs:[];
      panel.innerHTML=`<h3>Collaboration Board</h3><p class="pcl-muted">Draft a collaboration notice describing the creative help you are looking for. This is a private local noticeboard preview, not a public matching service.</p><label for="pcl-role">What are you looking for?</label><select id="pcl-role"><option>Vocalist / singer</option><option>Songwriter / lyricist</option><option>Producer / beat maker</option><option>Instrumentalist</option><option>Music video creator</option><option>Mixing / mastering support</option><option>Other creative collaboration</option></select><label for="pcl-description">Project description</label><textarea id="pcl-description" maxlength="500" placeholder="Describe the project, style and contribution you need"></textarea><label for="pcl-contact">Public contact method (optional)</label><input id="pcl-contact" maxlength="120" placeholder="A public email or social profile"><button id="pcl-add-collab">Save collaboration draft</button><div class="pcl-status" role="status"></div><h4 style="color:white;margin-top:20px">Your saved drafts</h4><div class="pcl-grid">${posts.length?posts.map((p,i)=>`<article class="pcl-card"><span class="pcl-muted">${safe(p.role)}</span><p>${safe(p.description)}</p><p class="pcl-muted">${safe(p.contact||"No contact added")}</p><button class="danger" data-del-collab="${i}">Delete draft</button></article>`).join(""):'<div class="pcl-card pcl-muted">No collaboration drafts yet.</div>'}</div>`;
      panel.querySelector("#pcl-add-collab").onclick=()=>{const description=panel.querySelector("#pcl-description").value.trim();if(!description){say("Describe the collaboration first.");return}data.collabs=(data.collabs||[]).concat({role:panel.querySelector("#pcl-role").value,description,contact:panel.querySelector("#pcl-contact").value.trim()}).slice(-30);persist();show("collab");say("Collaboration draft saved locally. It has not been published.")};
      panel.querySelectorAll("[data-del-collab]").forEach(b=>b.onclick=()=>{data.collabs.splice(Number(b.dataset.delCollab),1);persist();show("collab")});
    }else if(which==="rights"){
      const checks=["I created the original lyrics, composition or recording, or have written permission for the parts I did not create.","I have identified every co-writer, performer, producer and other relevant rights contributor.","Any samples, beats, loops or third-party material have a licence that covers my intended use.","I have checked that artwork, photographs and video footage are mine or properly licensed.","I can provide truthful information about AI tools used in creating this work.","I have reviewed the proposed title, credits and ownership information for accuracy."];
      const chosen=Array.isArray(data.rights)?data.rights:[];
      panel.innerHTML=`<h3>Creator Rights Readiness Checklist</h3><p class="pcl-muted">Use this checklist to prepare an original-work submission. It is an organisational aid only, not legal advice, a copyright registration or PAM approval.</p><div class="pcl-card"><div style="display:flex;justify-content:space-between;gap:10px"><strong>Preparation progress</strong><strong id="pcl-progress">${chosen.length}/${checks.length}</strong></div><div style="height:9px;background:#203d55;border-radius:10px;margin-top:10px;overflow:hidden"><div id="pcl-progress-bar" style="height:100%;width:${chosen.length/checks.length*100}%;background:#43c7e9"></div></div></div><div style="margin-top:12px">${checks.map((c,i)=>`<label class="pcl-check"><input type="checkbox" data-right-check="${i}" ${chosen.includes(i)?"checked":""}><span>${safe(c)}</span></label>`).join("")}</div><div class="pcl-status" role="status"></div><div class="pcl-alert">Only tick a statement when it is accurate and you can support it. If you are unsure about ownership or permission, pause and seek clarification before submitting the work.</div><button class="secondary" id="pcl-reset-rights">Reset checklist</button>`;
      const update=()=>{const count=panel.querySelectorAll("[data-right-check]:checked").length;panel.querySelector("#pcl-progress").textContent=count+"/"+checks.length;panel.querySelector("#pcl-progress-bar").style.width=(count/checks.length*100)+"%"};
      panel.querySelectorAll("[data-right-check]").forEach(b=>b.addEventListener("change",()=>{data.rights=Array.from(panel.querySelectorAll("[data-right-check]:checked")).map(x=>Number(x.dataset.rightCheck));persist();update()}));
      panel.querySelector("#pcl-reset-rights").onclick=()=>{data.rights=[];persist();show("rights");say("Checklist reset.")};
    }
  }
  section.querySelectorAll("[data-panel]").forEach(b=>b.addEventListener("click",()=>show(b.dataset.panel)));
  show("release");
  console.info("PAM Creator Launchpad 1.0 ready — local interactive test release.");
});


/* PAM PACIFIC CREATOR DISCOVERY HUB 1.0 — ARTIST/AUDIENCE PREVIEW */
document.addEventListener("DOMContentLoaded", function () {
  if (document.getElementById("pam-pacific-discovery-hub")) return;
  const style=document.createElement("style");
  style.textContent=`
    #pam-pacific-discovery-hub[hidden]{display:none!important}
    #pam-pacific-discovery-hub{padding:54px 6%;background:radial-gradient(ellipse at 12% 0%,#124365 0,transparent 38%),linear-gradient(145deg,#071426,#0b2038 58%,#10152e);color:#f5f9ff;border-top:1px solid #286080}
    #pam-pacific-discovery-hub *{box-sizing:border-box}
    #pam-pacific-discovery-hub .ppdh-wrap{max-width:1180px;margin:auto}
    #pam-pacific-discovery-hub .ppdh-kicker{text-align:center;color:#f1c96e;font-size:11px;font-weight:900;letter-spacing:2px}
    #pam-pacific-discovery-hub h2{text-align:center;color:#fff;font-size:clamp(28px,4vw,40px);margin:8px 0}
    #pam-pacific-discovery-hub .ppdh-intro{max-width:760px;margin:0 auto 24px;text-align:center;color:#bdd0e2;line-height:1.7}
    #pam-pacific-discovery-hub .ppdh-notice{padding:12px 15px;margin:18px 0;border:1px solid #a47e38;border-radius:11px;background:#302817;color:#ffe7b0;font-size:12px;line-height:1.6}
    #pam-pacific-discovery-hub .ppdh-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(215px,1fr));gap:14px}
    #pam-pacific-discovery-hub .ppdh-card{padding:18px;border:1px solid #315b79;border-radius:15px;background:linear-gradient(145deg,#102c47,#091b30);min-width:0}
    #pam-pacific-discovery-hub .ppdh-card h3{margin:0 0 7px;color:#67dcff;font-size:18px}
    #pam-pacific-discovery-hub .ppdh-card p{margin:0;color:#b9ccdd;font-size:13px;line-height:1.6}
    #pam-pacific-discovery-hub .ppdh-symbol{font-size:27px;margin-bottom:10px}
    #pam-pacific-discovery-hub .ppdh-actions{display:flex;flex-wrap:wrap;gap:8px;margin:18px 0}
    #pam-pacific-discovery-hub button{min-height:42px;padding:10px 14px;border:1px solid #3c9cbb;border-radius:9px;background:#087da8;color:#fff;font-weight:800;cursor:pointer}
    #pam-pacific-discovery-hub button.secondary{background:#173650;border-color:#456982}
    #pam-pacific-discovery-hub button[aria-pressed=true]{background:#d9ad4d;color:#071426;border-color:#ffe09a}
    #pam-pacific-discovery-hub label{display:block;margin:12px 0 6px;color:#e0effa;font-size:13px;font-weight:700}
    #pam-pacific-discovery-hub input,#pam-pacific-discovery-hub textarea,#pam-pacific-discovery-hub select{width:100%;min-height:44px;padding:11px 12px;border:1px solid #456b87;border-radius:9px;background:#06192b;color:#fff;font:inherit}
    #pam-pacific-discovery-hub textarea{min-height:95px;resize:vertical}
    #pam-pacific-discovery-hub .ppdh-form{max-width:760px;margin:24px auto 0;padding:clamp(16px,3vw,25px);border:1px solid #315b79;border-radius:17px;background:#0a2036}
    #pam-pacific-discovery-hub .ppdh-status{min-height:24px;margin-top:10px;color:#f2d17c;font-size:12px}
    #pam-pacific-discovery-hub .ppdh-empty{padding:18px;border:1px dashed #426782;border-radius:12px;color:#adc4d7;text-align:center}
    @media(max-width:600px){#pam-pacific-discovery-hub{padding:40px 15px}}
  `;
  document.head.appendChild(style);
  const section=document.createElement("section");
  section.id="pam-pacific-discovery-hub";
  section.hidden=true;
  section.innerHTML=`
    <div class="ppdh-wrap">
      <div class="ppdh-kicker">PACIFIC AI MUSIC · CREATOR + FAN CONNECTION</div>
      <h2>Pacific Creator Discovery Hub</h2>
      <p class="ppdh-intro">A place to discover the sounds of Papua New Guinea and the wider Pacific, introduce original music, and help audiences find new creative voices across genres and cultures.</p>
      <div class="ppdh-notice"><strong>PREVIEW RELEASE:</strong> Explore the genre pathways and prepare an artist spotlight draft. Drafts are stored only in this browser on this device. They are not public profiles, published releases, account submissions or live audience listings. PAM will publish profiles only through an authenticated, owner-approved service.</div>
      <h3 style="color:#fff;text-align:center;margin:25px 0 14px">Explore the sound of the Pacific</h3>
      <div class="ppdh-grid" id="ppdh-genres">
        <article class="ppdh-card" data-genre="Island Reggae"><div class="ppdh-symbol">🌴</div><h3>Island Reggae</h3><p>Island rhythms, uplifting melodies and contemporary Pacific reggae.</p></article>
        <article class="ppdh-card" data-genre="Gospel & Worship"><div class="ppdh-symbol">🎶</div><h3>Gospel & Worship</h3><p>Faith, harmony, worship and inspirational original music.</p></article>
        <article class="ppdh-card" data-genre="R&B & Soul"><div class="ppdh-symbol">🎙️</div><h3>R&B & Soul</h3><p>Expressive vocals, rich harmonies and modern soul influences.</p></article>
        <article class="ppdh-card" data-genre="Hip-hop & Rap"><div class="ppdh-symbol">🎧</div><h3>Hip-hop & Rap</h3><p>Stories, poetry, rhythm and voices from Pacific communities.</p></article>
        <article class="ppdh-card" data-genre="Traditional & Fusion"><div class="ppdh-symbol">🥁</div><h3>Traditional & Fusion</h3><p>Local musical heritage meeting new creative arrangements.</p></article>
        <article class="ppdh-card" data-genre="AI-assisted Original"><div class="ppdh-symbol">✨</div><h3>AI-assisted Original</h3><p>Original creator-led music with honest disclosure of AI tools used.</p></article>
      </div>
      <div class="ppdh-form">
        <h3 style="color:#fff;margin-top:0">Create an artist spotlight draft</h3>
        <p style="color:#b9ccdd;font-size:13px">Introduce yourself to future listeners. Use public contact links only; never enter passwords or payment details.</p>
        <label for="ppdh-name">Artist or group name</label><input id="ppdh-name" maxlength="80" placeholder="Your stage name or group">
        <label for="ppdh-origin">Country / community (optional)</label><input id="ppdh-origin" maxlength="100" placeholder="e.g. Papua New Guinea">
        <label for="ppdh-genre">Main music style</label><select id="ppdh-genre"><option value="">Choose a style</option><option>Island Reggae</option><option>Gospel & Worship</option><option>R&B & Soul</option><option>Hip-hop & Rap</option><option>Traditional & Fusion</option><option>AI-assisted Original</option><option>Other / mixed styles</option></select>
        <label for="ppdh-bio">Short artist introduction</label><textarea id="ppdh-bio" maxlength="700" placeholder="Tell audiences what makes your music and story unique"></textarea>
        <label for="ppdh-link">Public music or social link (optional)</label><input id="ppdh-link" maxlength="300" placeholder="https://...">
        <div class="ppdh-actions"><button id="ppdh-save">Save spotlight draft</button><button class="secondary" id="ppdh-export">Export my drafts</button></div>
        <div class="ppdh-status" id="ppdh-status" role="status" aria-live="polite"></div>
      </div>
      <div style="margin-top:28px"><h3 style="color:#fff">Spotlight drafts on this device</h3><div id="ppdh-saved" class="ppdh-grid"><div class="ppdh-empty">No artist spotlight drafts saved yet.</div></div></div>
    </div>`;
  const launchpad=document.getElementById("pam-creator-launchpad");
  if(launchpad&&launchpad.parentNode)launchpad.insertAdjacentElement("afterend",section);
  else document.body.appendChild(section);
  const key="pamPacificDiscoveryDraftsV1";
  const status=section.querySelector("#ppdh-status");
  const safe=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const load=()=>{try{const v=JSON.parse(localStorage.getItem(key)||"[]");return Array.isArray(v)?v:[]}catch(e){return[]}};
  let drafts=load();
  function render(){
    const target=section.querySelector("#ppdh-saved");
    target.innerHTML=drafts.length?drafts.map((d,i)=>'<article class="ppdh-card"><h3>'+safe(d.name)+'</h3><p>'+safe(d.genre)+(d.origin?' · '+safe(d.origin):'')+'</p><p style="margin-top:8px">'+safe(d.bio)+'</p>'+(d.link?'<p style="margin-top:8px;overflow-wrap:anywhere">'+safe(d.link)+'</p>':'')+'<p style="margin-top:12px"><button class="secondary" data-delete="'+i+'">Delete draft</button></p></article>').join(""):'<div class="ppdh-empty">No artist spotlight drafts saved yet.</div>';
    target.querySelectorAll("[data-delete]").forEach(b=>b.addEventListener("click",()=>{drafts.splice(Number(b.dataset.delete),1);persist();render();status.textContent="Draft deleted from this device.";}));
  }
  function persist(){try{localStorage.setItem(key,JSON.stringify(drafts));return true}catch(e){status.textContent="This browser could not save the draft. Check available device storage.";return false;}}
  section.querySelectorAll("#ppdh-genres [data-genre]").forEach(card=>card.addEventListener("click",()=>{section.querySelector("#ppdh-genre").value=card.dataset.genre;section.querySelector("#ppdh-name").focus();status.textContent=card.dataset.genre+" selected for your spotlight draft.";}));
  section.querySelector("#ppdh-save").addEventListener("click",()=>{
    const name=section.querySelector("#ppdh-name").value.trim(),genre=section.querySelector("#ppdh-genre").value,bio=section.querySelector("#ppdh-bio").value.trim(),link=section.querySelector("#ppdh-link").value.trim();
    if(!name||!genre||!bio){status.textContent="Please enter an artist name, music style and short introduction.";return;}
    if(link&&!/^https:\/\//i.test(link)){status.textContent="For safety, public links must begin with https://";return;}
    drafts.unshift({name,origin:section.querySelector("#ppdh-origin").value.trim(),genre,bio,link,savedAt:new Date().toISOString()});
    drafts=drafts.slice(0,30);
    if(persist()){render();status.textContent="Artist spotlight draft saved on this device. It has not been published to PAM.";section.querySelector("#ppdh-name").value="";section.querySelector("#ppdh-bio").value="";section.querySelector("#ppdh-link").value="";}
  });
  section.querySelector("#ppdh-export").addEventListener("click",()=>{
    if(!drafts.length){status.textContent="There are no drafts to export yet.";return;}
    const blob=new Blob([JSON.stringify(drafts,null,2)],{type:"application/json"});
    const url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="pam-artist-spotlight-drafts.json";a.click();URL.revokeObjectURL(url);
    status.textContent="Draft export prepared for this device.";
  });
  render();
  console.info("PAM Pacific Creator Discovery Hub 1.0 ready — local preview release.");
});
/* END PAM PACIFIC CREATOR DISCOVERY HUB 1.0 */


/* PAM PACIFIC FAN COMMUNITY + CHARTS + CREATIVE LAB — PREVIEW RELEASE */
document.addEventListener("DOMContentLoaded",()=>{
  if(document.getElementById("pam-fan-community")) return;
  const style=document.createElement("style");
  style.textContent=`
  .pam-next-wrap[hidden]{display:none!important}
  .pam-next-wrap{max-width:1120px;margin:auto;padding:34px 18px;color:#eaf5ff;font-family:inherit}
  .pam-next-section{margin:26px 0;padding:clamp(18px,3vw,30px);border:1px solid #244d6b;border-radius:18px;background:linear-gradient(145deg,#0b2138,#071629)}
  .pam-next-kicker{color:#55d7ed;font-size:11px;font-weight:900;letter-spacing:1.4px}
  .pam-next-section h2{color:#fff;font-size:clamp(23px,4vw,32px);margin:8px 0}
  .pam-next-muted{color:#b9ccdd;line-height:1.65}
  .pam-next-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:13px;margin-top:18px}
  .pam-next-card{padding:16px;border:1px solid #315b79;border-radius:13px;background:#102b45}
  .pam-next-card h3{margin:0 0 7px;color:#fff;font-size:16px}
  .pam-next-card p{margin:0;color:#b9ccdd;font-size:13px;line-height:1.55}
  .pam-next-section button{padding:10px 14px;border:1px solid #4ba8c8;border-radius:9px;background:#087da8;color:white;font-weight:800;cursor:pointer;min-height:40px}
  .pam-next-section button.secondary{background:#173650;border-color:#456982}
  .pam-next-section input,.pam-next-section textarea,.pam-next-section select{width:100%;box-sizing:border-box;min-height:42px;margin:6px 0 12px;padding:10px 12px;border:1px solid #456b87;border-radius:9px;background:#06192b;color:#fff;font:inherit}
  .pam-next-section textarea{min-height:90px}
  .pam-next-label{display:block;color:#dcecf8;font-size:13px;font-weight:700}
  .pam-next-note{padding:12px;border:1px solid #725e2f;border-radius:10px;background:#302813;color:#f5d98c;font-size:12px;line-height:1.55;margin:14px 0}
  .pam-next-status{min-height:22px;color:#f5d98c;font-size:12px;margin-top:8px}
  .pam-chart-row{display:grid;grid-template-columns:minmax(100px,1fr) 3fr 42px;gap:10px;align-items:center;margin:12px 0;font-size:13px}
  .pam-chart-track{height:12px;border-radius:20px;background:#203b53;overflow:hidden}.pam-chart-fill{height:100%;background:linear-gradient(90deg,#08a4c8,#e0b64f);border-radius:20px}
  `;
  document.head.appendChild(style);
  const root=document.createElement("div");root.className="pam-next-wrap";root.id="pam-fan-community-suite";
  // Keep the fan/community preview out of the homepage until a deliberate entry point is added.
  root.hidden=true;
  root.innerHTML=`
  <section class="pam-next-section" id="pam-fan-community">
    <div class="pam-next-kicker">PAM · CONNECT · DISCOVER · SUPPORT</div>
    <h2>Pacific Fan Community</h2>
    <p class="pam-next-muted">A community concept connecting listeners with Pacific artists, new releases and positive creative conversations.</p>
    <div class="pam-next-note"><strong>PREVIEW:</strong> Follows and post drafts are stored only in this browser. No public posting, messaging, account sync or shared fan activity is active yet. PAM will enable community publishing only through authenticated accounts, moderation and rights checks.</div>
    <div class="pam-next-grid">
      <article class="pam-next-card"><h3>🌊 Discover artists</h3><p>Find emerging voices across Papua New Guinea and the Pacific.</p></article>
      <article class="pam-next-card"><h3>❤️ Follow & support</h3><p>Keep a local list of artists you want to follow when the live service launches.</p></article>
      <article class="pam-next-card"><h3>📣 Release updates</h3><p>Prepare announcements for owner-approved music releases.</p></article>
      <article class="pam-next-card"><h3>🛡️ Safe community</h3><p>Future comments and posts require moderation, reporting tools and account safeguards.</p></article>
    </div>
    <div style="max-width:720px;margin:22px auto 0">
      <label class="pam-next-label" for="pam-fan-artist">Artist name to follow</label><input id="pam-fan-artist" maxlength="80" placeholder="Enter an artist or group name">
      <button id="pam-fan-follow">Add to my followed artists</button>
      <div id="pam-fan-list" class="pam-next-grid"></div>
      <label class="pam-next-label" for="pam-fan-post" style="margin-top:20px">Prepare a fan message draft</label><textarea id="pam-fan-post" maxlength="500" placeholder="Write a respectful message of support"></textarea>
      <button class="secondary" id="pam-fan-savepost">Save message draft</button>
      <div id="pam-fan-status" class="pam-next-status" role="status" aria-live="polite"></div>
      <div id="pam-fan-posts"></div>
    </div>
  </section>
  <section class="pam-next-section" id="pam-pacific-charts">
    <div class="pam-next-kicker">PAM · PACIFIC MUSIC DISCOVERY</div><h2>Pacific Music Charts</h2>
    <p class="pam-next-muted">A chart experience designed to celebrate original music from PNG and the wider Pacific.</p>
    <div class="pam-next-note"><strong>DEMO DATA ONLY:</strong> These sample scores demonstrate the chart layout. They are not real streams, votes, sales, rankings or verified artist performance. Official charts must use audited platform activity and anti-manipulation checks.</div>
    <div id="pam-chart-demo"></div>
    <div class="pam-next-grid">
      <article class="pam-next-card"><h3>🏆 Top Pacific Track</h3><p>Future verified ranking based on transparent, validated listening activity.</p></article>
      <article class="pam-next-card"><h3>🎤 Breakthrough Artist</h3><p>Highlight emerging creators without paid or artificial ranking boosts.</p></article>
      <article class="pam-next-card"><h3>🌺 Genre & country charts</h3><p>Explore music across styles, islands, provinces and countries.</p></article>
    </div>
  </section>
  <section class="pam-next-section" id="pam-community-creative-lab-preview">
    <div class="pam-next-kicker">PAM · CREATE SOMETHING ORIGINAL</div><h2>PAM Creative Lab</h2>
    <p class="pam-next-muted">Plan original music, artwork, thumbnails, videos and creator campaigns in one organised creative workspace.</p>
    <div class="pam-next-note"><strong>PLANNING PREVIEW:</strong> This tool prepares a creative brief you can copy or save. It does not generate music, images or videos in this release. Connected generation tools will require their own integration, account permissions, rights checks and clear AI disclosure.</div>
    <div class="pam-next-grid">
      <article class="pam-next-card"><h3>🎼 Music concept</h3><p>Build a brief for an original song, genre, mood and arrangement.</p></article>
      <article class="pam-next-card"><h3>🖼️ Thumbnail & artwork</h3><p>Plan promotional artwork using owned or properly licensed images.</p></article>
      <article class="pam-next-card"><h3>🎬 Video & avatar</h3><p>Prepare a concept for music videos, lyric visuals and creator avatars.</p></article>
      <article class="pam-next-card"><h3>🎤 Karaoke production</h3><p>Plan lyrics, vocal presentation and either original or AI-created backgrounds.</p></article>
    </div>
    <div style="max-width:760px;margin:22px auto 0">
      <label class="pam-next-label" for="pam-lab-type">What are you creating?</label><select id="pam-lab-type"><option>Original song</option><option>Music thumbnail / poster</option><option>Music video / lyric video</option><option>AI avatar / illustration</option><option>Karaoke performance</option><option>Artist promotion campaign</option></select>
      <label class="pam-next-label" for="pam-lab-title">Project or song title</label><input id="pam-lab-title" maxlength="100" placeholder="Enter a working title">
      <label class="pam-next-label" for="pam-lab-style">Genre, mood and visual direction</label><textarea id="pam-lab-style" maxlength="700" placeholder="Describe the sound, mood, colours, setting or story"></textarea>
      <label class="pam-next-label" for="pam-lab-rights">Rights and AI disclosure</label><select id="pam-lab-rights"><option value="Original work; I control or have permission for all included material.">Original work / permissions confirmed</option><option value="AI-assisted original work; tools will be disclosed and all inputs checked for rights.">AI-assisted original work — disclose tools</option><option value="Rights are not yet confirmed; do not publish or distribute until verified.">Rights not yet confirmed — do not publish</option></select>
      <button id="pam-lab-build">Prepare my creative brief</button> <button class="secondary" id="pam-lab-copy">Copy brief</button>
      <textarea id="pam-lab-output" readonly placeholder="Your creative brief will appear here." style="margin-top:14px"></textarea>
      <div id="pam-lab-status" class="pam-next-status" role="status" aria-live="polite"></div>
    </div>
  </section>`;
  const anchor=document.getElementById("pam-pacific-discovery-hub")||document.getElementById("pam-creator-launchpad");
  if(anchor&&anchor.parentNode)anchor.insertAdjacentElement("afterend",root);else document.body.appendChild(root);
  const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const read=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k)||"null");return v??d}catch(e){return d}};
  const write=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}};
  let follows=read("pamFanFollowsPreviewV1",[]),posts=read("pamFanPostDraftsPreviewV1",[]);
  const list=root.querySelector("#pam-fan-list"),postArea=root.querySelector("#pam-fan-posts"),fanStatus=root.querySelector("#pam-fan-status");
  function renderFans(){
    list.innerHTML=follows.length?follows.map((n,i)=>'<article class="pam-next-card"><h3>'+esc(n)+'</h3><button class="secondary" data-unfollow="'+i+'">Remove</button></article>').join(""):'<div class="pam-next-card"><p>No followed artists saved on this device yet.</p></div>';
    list.querySelectorAll("[data-unfollow]").forEach(b=>b.addEventListener("click",()=>{follows.splice(Number(b.dataset.unfollow),1);write("pamFanFollowsPreviewV1",follows);renderFans()}));
    postArea.innerHTML=posts.map(p=>'<article class="pam-next-card" style="margin-top:10px"><p>'+esc(p)+'</p></article>').join("");
  }
  root.querySelector("#pam-fan-follow").addEventListener("click",()=>{const n=root.querySelector("#pam-fan-artist").value.trim();if(!n){fanStatus.textContent="Enter an artist name first.";return}if(!follows.some(x=>x.toLowerCase()===n.toLowerCase()))follows.push(n);if(write("pamFanFollowsPreviewV1",follows)){root.querySelector("#pam-fan-artist").value="";fanStatus.textContent="Saved locally on this device; this does not notify or follow a public PAM account.";renderFans()}else fanStatus.textContent="Could not save. Check device storage."});
  root.querySelector("#pam-fan-savepost").addEventListener("click",()=>{const p=root.querySelector("#pam-fan-post").value.trim();if(!p){fanStatus.textContent="Write a message first.";return}posts.unshift(p);posts=posts.slice(0,20);if(write("pamFanPostDraftsPreviewV1",posts)){root.querySelector("#pam-fan-post").value="";fanStatus.textContent="Message draft saved privately on this device. It has not been published.";renderFans()}else fanStatus.textContent="Could not save. Check device storage."});
  renderFans();
  const samples=[["Island Waves — Demo Track",92],["Pacific Praise — Demo Track",78],["Home of the Islands — Demo Track",64],["New Dawn — Demo Track",51],["Our Stories — Demo Track",39]];
  root.querySelector("#pam-chart-demo").innerHTML=samples.map((x,i)=>'<div class="pam-chart-row"><strong>#'+(i+1)+' '+esc(x[0])+'</strong><div class="pam-chart-track"><div class="pam-chart-fill" style="width:'+x[1]+'%"></div></div><span>'+x[1]+'</span></div>').join("");
  let brief="";
  root.querySelector("#pam-lab-build").addEventListener("click",()=>{const type=root.querySelector("#pam-lab-type").value,title=root.querySelector("#pam-lab-title").value.trim(),styleText=root.querySelector("#pam-lab-style").value.trim(),rights=root.querySelector("#pam-lab-rights").value;if(!title||!styleText){root.querySelector("#pam-lab-status").textContent="Please add a project title and creative direction.";return}brief="PACIFIC AI MUSIC — CREATIVE BRIEF\nProject: "+title+"\nFormat: "+type+"\nCreative direction: "+styleText+"\nRights & disclosure: "+rights+"\nPublishing rule: Do not release, share or distribute until the creator/rights-owner has approved the final work and all permissions are verified.";root.querySelector("#pam-lab-output").value=brief;root.querySelector("#pam-lab-status").textContent="Creative brief prepared. Review rights and owner approval before any release."});
  root.querySelector("#pam-lab-copy").addEventListener("click",async()=>{const out=root.querySelector("#pam-lab-output");if(!out.value){root.querySelector("#pam-lab-status").textContent="Prepare a brief first.";return}try{await navigator.clipboard.writeText(out.value);root.querySelector("#pam-lab-status").textContent="Brief copied."}catch(e){out.select();root.querySelector("#pam-lab-status").textContent="Select and copy the brief manually."}});
  console.info("PAM Fan Community, Pacific Music Charts and Creative Lab preview modules loaded.");
});
/* END PAM PACIFIC FAN COMMUNITY + CHARTS + CREATIVE LAB */


/* PAM CREATIVE LAB — PROJECT SAVE / EXPORT / PRINT FINISHING PASS */
document.addEventListener("DOMContentLoaded",()=>{
  const lab=document.getElementById("pam-creative-lab");
  if(!lab||lab.dataset.projectToolsReady==="yes")return;
  lab.dataset.projectToolsReady="yes";
  const output=lab.querySelector("#pam-lab-output");
  const status=lab.querySelector("#pam-lab-status");
  const actions=lab.querySelector("#pam-lab-copy");
  if(!output||!status||!actions)return;
  const tools=document.createElement("div");
  tools.style.cssText="display:flex;flex-wrap:wrap;gap:8px;margin:8px 0 14px";
  tools.innerHTML='<button type="button" id="pam-lab-save">Save project on this device</button><button type="button" class="secondary" id="pam-lab-export">Export brief (.txt)</button><button type="button" class="secondary" id="pam-lab-print">Print brief</button>';
  actions.insertAdjacentElement("afterend",tools);
  const saved=document.createElement("div");
  saved.innerHTML='<h3 style="color:#fff;margin:18px 0 8px">My saved creative projects</h3><div id="pam-lab-saved-list" class="pam-next-grid"></div>';
  tools.insertAdjacentElement("afterend",saved);
  const key="pamCreativeLabProjectsV1";
  const read=()=>{try{const x=JSON.parse(localStorage.getItem(key)||"[]");return Array.isArray(x)?x:[]}catch(e){return[]}};
  let projects=read();
  const list=saved.querySelector("#pam-lab-saved-list");
  const escape=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const persist=()=>{try{localStorage.setItem(key,JSON.stringify(projects));return true}catch(e){status.textContent="Could not save: device storage may be full.";return false}};
  function render(){
    list.innerHTML=projects.length?projects.map((p,i)=>'<article class="pam-next-card"><h3>'+escape(p.title)+'</h3><p>'+escape(p.type)+' · '+escape(new Date(p.savedAt).toLocaleDateString())+'</p><div style="display:flex;gap:7px;flex-wrap:wrap;margin-top:12px"><button type="button" data-load="'+i+'">Open brief</button><button type="button" class="secondary" data-remove="'+i+'">Delete</button></div></article>').join(""):'<div class="pam-next-card"><p>No saved creative projects yet. Prepare a brief and save it here.</p></div>';
    list.querySelectorAll("[data-load]").forEach(b=>b.addEventListener("click",()=>{const p=projects[Number(b.dataset.load)];output.value=p.brief;lab.querySelector("#pam-lab-title").value=p.title;lab.querySelector("#pam-lab-type").value=p.type;status.textContent="Saved project opened on this device.";}));
    list.querySelectorAll("[data-remove]").forEach(b=>b.addEventListener("click",()=>{projects.splice(Number(b.dataset.remove),1);if(persist()){render();status.textContent="Project deleted from this device."}}));
  }
  tools.querySelector("#pam-lab-save").addEventListener("click",()=>{const brief=output.value.trim();if(!brief){status.textContent="Prepare a creative brief before saving.";return}const title=lab.querySelector("#pam-lab-title").value.trim()||"Untitled project";const type=lab.querySelector("#pam-lab-type").value;projects.unshift({title,type,brief,savedAt:new Date().toISOString()});projects=projects.slice(0,40);if(persist()){render();status.textContent="Creative project saved privately on this device. It is not uploaded to PAM."}});
  tools.querySelector("#pam-lab-export").addEventListener("click",()=>{if(!output.value.trim()){status.textContent="Prepare a brief before exporting.";return}const blob=new Blob([output.value],{type:"text/plain;charset=utf-8"});const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download=(lab.querySelector("#pam-lab-title").value.trim().replace(/[^a-z0-9-_]+/gi,"-")||"pam-creative-brief")+".txt";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);status.textContent="Text brief export prepared."});
  tools.querySelector("#pam-lab-print").addEventListener("click",()=>{if(!output.value.trim()){status.textContent="Prepare a brief before printing.";return}const w=window.open("","_blank");if(!w){status.textContent="Your browser blocked the print window. Allow pop-ups or use Export brief.";return}w.document.write("<!doctype html><html><head><title>PAM Creative Brief</title><style>body{font:16px Arial,sans-serif;max-width:800px;margin:40px auto;padding:0 20px;color:#172536}pre{white-space:pre-wrap;overflow-wrap:anywhere;font:15px/1.6 Arial,sans-serif}</style></head><body><h1>Pacific AI Music — Creative Brief</h1><pre>"+escape(output.value)+"</pre><p>Creator/rights-owner approval and permissions must be confirmed before release.</p></body></html>");w.document.close();w.focus();w.print();status.textContent="Print dialogue opened."});
  render();
});
/* END PAM CREATIVE LAB PROJECT TOOLS */


/* PAM CHARTS — EXPLICIT OPEN/CLOSE; NEVER AUTO-OPEN ON PAGE LOAD */
document.addEventListener("DOMContentLoaded", function () {
  const chart = document.getElementById("pam28");
  if (!chart || chart.dataset.pamExplicitControls === "1") return;
  chart.dataset.pamExplicitControls = "1";

  // Keep the chart closed on every fresh page load.
  chart.hidden = true;

  const panel = chart.firstElementChild || chart;
  const closeButton = document.createElement("button");
  closeButton.type = "button";
  closeButton.id = "pam28Close";
  closeButton.textContent = "Close Pacific Music Charts";
  closeButton.setAttribute("aria-label", "Close Pacific Music Charts");
  closeButton.style.cssText = "display:block;margin:0 0 18px auto;padding:10px 15px;border:1px solid #52e0f2;border-radius:9px;background:#102d46;color:#fff;font-weight:700;cursor:pointer;min-height:42px";
  panel.insertBefore(closeButton, panel.firstChild);
});

document.addEventListener("click", function (event) {
  const closeButton = event.target && event.target.closest
    ? event.target.closest("#pam28Close")
    : null;

  if (closeButton) {
    const chart = document.getElementById("pam28");
    if (chart) chart.hidden = true;
    document.querySelectorAll('a[href="#pam28"]').forEach(function (link) {
      link.setAttribute("aria-expanded", "false");
    });
    if (window.location.hash === "#pam28") {
      history.replaceState(null, "", window.location.pathname + window.location.search);
    }
    return;
  }

  const link = event.target && event.target.closest
    ? event.target.closest('a[href="#pam28"]')
    : null;
  if (!link) return;

  const chart = document.getElementById("pam28");
  if (chart) {
    chart.hidden = false;
    link.setAttribute("aria-expanded", "true");
  }
});
