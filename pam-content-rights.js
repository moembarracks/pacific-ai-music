import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";

const SUPABASE_URL = "https://sycgvjajtpbolhtvuinl.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_fvXXQhKfY9RF5fj9FpM8DQ_RRGh1cSh";
const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
  auth: { autoRefreshToken: true, persistSession: true, detectSessionInUrl: true }
});

const root = document.getElementById("pam-rights-workspace");
if (root) {
  const status = document.getElementById("pam-rights-status");
  const list = document.getElementById("pam-rights-work-list");
  const form = document.getElementById("pam-rights-create-form");
  const setStatus = (message, bad = false) => {
    status.textContent = message;
    status.style.color = bad ? "#ffb5a8" : "#8deaff";
  };
  const moneyMinor = (value) => {
    const amount = Number(value);
    return Number.isFinite(amount) && amount >= 0 ? Math.round(amount * 100) : NaN;
  };
  const call = async (action, extra = {}) => {
    const { data: sessionData } = await supabase.auth.getSession();
    if (!sessionData.session) throw new Error("Please sign in to your PAM member account first.");
    const { data, error } = await supabase.functions.invoke("pam-content-rights", {
      body: { action, ...extra }
    });
    if (error) throw error;
    if (!data?.ok) throw new Error(data?.error || "The secure rights service could not complete this action.");
    return data;
  };
  const labelStatus = (value) => ({
    draft: "Private draft — not released",
    submitted: "Submitted for rights review",
    rights_review: "Rights review in progress",
    awaiting_owner_approval: "Waiting for your final approval",
    scheduled: "Scheduled",
    published: "Published under approved permissions",
    suspended: "Suspended",
    disputed: "Under ownership dispute",
    withdrawn: "Withdrawn",
    archived: "Archived"
  }[value] || value);

  const renderWorks = (works, reviewer) => {
    if (!works.length) {
      list.innerHTML = '<p class="pam-rights-empty">No protected works yet. Create your first private draft above.</p>';
      return;
    }
    list.innerHTML = works.map((work) => {
      const assets = (work.assets || []).map((asset) =>
        '<div class="pam-rights-asset"><span>' + escapeHtml(asset.original_filename) + ' · ' +
        escapeHtml(asset.upload_status) + ' · v' + escapeHtml(asset.version_number) + '</span>' +
        (asset.upload_status === "ready"
          ? '<button type="button" data-preview-asset="' + escapeHtml(asset.id) +
            '" data-preview-work="' + escapeHtml(work.id) +
            '" data-preview-mime="' + escapeHtml(asset.mime_type) + '">Secure preview</button>'
          : '') + '</div>'
      ).join("");
      const ready = (work.assets || []).some((asset) =>
        asset.upload_status === "ready" && Number(asset.version_number) === Number(work.current_version)
      );
      let actions = "";
      if (work.status === "draft") {
        actions += '<label class="pam-rights-file-label">Upload original file<input type="file" data-upload-for="' + work.id + '" accept="audio/*,video/mp4,video/quicktime,video/webm,image/jpeg,image/png,image/webp,application/pdf"></label>';
        if (ready) actions += '<button type="button" data-submit="' + work.id + '">Submit for rights review</button>';
      }
      if (reviewer && work.status === "submitted") actions += '<button type="button" data-review-start="' + work.id + '">Start rights review</button>';
      if (reviewer && work.status === "rights_review") actions += '<button type="button" data-review-pass="' + work.id + '">Pass review to owner approval</button>';
      if (work.status === "awaiting_owner_approval") actions += '<button type="button" class="pam-rights-approve" data-approve="' + work.id + '">I approve this exact release</button>';
      return '<article class="pam-rights-work"><div class="pam-rights-work-head"><div><strong>' +
        escapeHtml(work.title) + '</strong><span>' + escapeHtml(work.work_type) + '</span></div><span class="pam-rights-state">' +
        escapeHtml(labelStatus(work.status)) + '</span></div><p>Access: ' + escapeHtml(work.access_mode) +
        (work.price_minor !== null ? ' · ' + escapeHtml(work.currency || "") + ' ' + (Number(work.price_minor) / 100).toFixed(2) : '') +
        '</p><p class="pam-rights-permissions">Stream: ' + (work.allow_stream ? "Yes" : "No") +
        ' · Download: ' + (work.allow_download ? "Yes" : "No") +
        ' · External sharing: ' + (work.allow_external_share ? "Yes" : "No") + '</p>' +
        assets + '<div class="pam-rights-player" aria-live="polite"></div>' + actions + '</article>';
    }).join("");

    list.querySelectorAll("[data-upload-for]").forEach((input) => input.addEventListener("change", async (event) => {
      const file = event.target.files?.[0];
      const workId = event.target.getAttribute("data-upload-for");
      if (!file) return;
      try {
        setStatus("Preparing a private upload…");
        const prepared = await call("create_upload", {
          work_id: workId, filename: file.name, mime_type: file.type,
          file_size_bytes: file.size
        });
        const { error } = await supabase.storage.from("pam-protected-media")
          .uploadToSignedUrl(prepared.path, prepared.token, file, { contentType: file.type, upsert: false });
        if (error) throw error;
        await call("finalize_upload", { work_id: workId, asset_id: prepared.asset_id });
        setStatus("Original file uploaded and verified. It is still private.");
        await loadWorks();
      } catch (error) {
        setStatus(error.message || "Upload failed. The file remains unreleased.", true);
      }
    }));

    list.querySelectorAll("[data-preview-asset]").forEach((button) => button.addEventListener("click", async () => {
      const card = button.closest(".pam-rights-work");
      const player = card?.querySelector(".pam-rights-player");
      if (!player) return;
      button.disabled = true;
      player.textContent = "Requesting a short-lived protected preview link…";
      try {
        const getLink = () => call("get_asset_url", {
          work_id: button.dataset.previewWork,
          asset_id: button.dataset.previewAsset,
          access_action: "stream"
        });
        const result = await getLink();
        const mime = button.dataset.previewMime || "";
        let media;
        if (mime.startsWith("audio/")) {
          media = document.createElement("audio");
          media.controls = true;
          media.preload = "metadata";
        } else if (mime.startsWith("video/")) {
          media = document.createElement("video");
          media.controls = true;
          media.playsInline = true;
          media.preload = "metadata";
          media.style.maxWidth = "100%";
        } else if (mime.startsWith("image/")) {
          media = document.createElement("img");
          media.alt = "Protected creator asset preview";
          media.style.maxWidth = "100%";
          media.style.height = "auto";
        } else if (mime === "application/pdf") {
          media = document.createElement("iframe");
          media.title = "Protected PDF preview";
          media.style.width = "100%";
          media.style.minHeight = "420px";
          media.setAttribute("sandbox", "allow-same-origin");
        } else {
          throw new Error("This file type cannot be previewed here.");
        }
        media.src = result.signed_url;
        player.replaceChildren(media);
        if (media instanceof HTMLMediaElement) {
          let refreshed = false;
          media.addEventListener("error", async () => {
            if (refreshed) return;
            refreshed = true;
            const resumeAt = Number.isFinite(media.currentTime) ? media.currentTime : 0;
            try {
              const renewed = await getLink();
              media.src = renewed.signed_url;
              media.addEventListener("loadedmetadata", () => {
                if (resumeAt > 0 && Number.isFinite(media.duration)) {
                  try { media.currentTime = Math.min(resumeAt, media.duration); } catch (_) {}
                }
              }, { once: true });
            } catch (_) {
              player.textContent = "The protected preview expired or could not be renewed. Select Secure preview to request a new link.";
            }
          });
        }
        setStatus("Protected preview opened. Its access link is temporary and is not a public media URL.");
      } catch (error) {
        player.textContent = error.message || "Protected preview could not be opened.";
        setStatus(error.message || "Protected preview failed.", true);
      } finally {
        button.disabled = false;
      }
    }));

    list.querySelectorAll("[data-submit]").forEach((button) => button.addEventListener("click", async () => {
      try {
        setStatus("Submitting the draft for rights review…");
        await call("submit_for_review", { work_id: button.dataset.submit });
        setStatus("Submitted. It remains unavailable to the public.");
        await loadWorks();
      } catch (error) { setStatus(error.message, true); }
    }));
    list.querySelectorAll("[data-review-start]").forEach((button) => button.addEventListener("click", async () => {
      try {
        setStatus("Starting authorised rights review…");
        await call("start_review", { work_id: button.dataset.reviewStart });
        setStatus("Rights review started.");
        await loadWorks();
      } catch (error) { setStatus(error.message, true); }
    }));
    list.querySelectorAll("[data-review-pass]").forEach((button) => button.addEventListener("click", async () => {
      try {
        setStatus("Passing the reviewed work to its owner for final approval…");
        await call("complete_review", { work_id: button.dataset.reviewPass });
        setStatus("Rights review passed. The owner must approve the release.");
        await loadWorks();
      } catch (error) { setStatus(error.message, true); }
    }));
    list.querySelectorAll("[data-approve]").forEach((button) => button.addEventListener("click", async () => {
      const confirmed = window.confirm("Approve this exact file version and the access permissions shown? This will publish the work under those permissions.");
      if (!confirmed) return;
      try {
        setStatus("Recording your authenticated owner approval…");
        await call("approve_release", { work_id: button.dataset.approve });
        setStatus("Owner approval recorded. The work is published under the approved permissions.");
        await loadWorks();
      } catch (error) { setStatus(error.message, true); }
    }));
  };

  const escapeHtml = (value) => String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[char]));

  async function loadWorks() {
    try {
      const result = await call("list_my_works");
      renderWorks(result.works || [], result.reviewer_access === true);
    } catch (error) {
      list.innerHTML = '<p class="pam-rights-empty">Sign in to your PAM account to manage protected works.</p>';
      setStatus(error.message || "Sign-in required.", true);
    }
  }

  form?.addEventListener("submit", async (event) => {
    event.preventDefault();
    const title = document.getElementById("pam-rights-title").value.trim();
    const workType = document.getElementById("pam-rights-type").value;
    const accessMode = document.getElementById("pam-rights-access").value;
    const currency = document.getElementById("pam-rights-currency").value;
    const price = document.getElementById("pam-rights-price").value;
    const priceMinor = price === "" ? null : moneyMinor(price);
    const allowStream = document.getElementById("pam-rights-stream").checked;
    const allowDownload = document.getElementById("pam-rights-download").checked;
    const allowShare = document.getElementById("pam-rights-share").checked;
    const allowEmbed = document.getElementById("pam-rights-embed").checked;
    const allowFree = document.getElementById("pam-rights-free").checked;
    if (["pay_per_view","subscription","business_licence"].includes(accessMode) && (priceMinor === null || !Number.isSafeInteger(priceMinor) || priceMinor <= 0)) {
      setStatus("Enter a valid price for this paid access type.", true); return;
    }
    if (!document.getElementById("pam-rights-owner-declaration").checked) {
      setStatus("Confirm that you own this work or have authority to submit it.", true); return;
    }
    if (document.getElementById("pam-rights-ai").checked && !document.getElementById("pam-rights-ai-tools").value.trim()) {
      setStatus("Name the AI tool used, or untick the AI-assisted declaration.", true); return;
    }
    if (accessMode === "free" && !allowFree) {
      setStatus("To offer free access, explicitly tick the owner-authorised free access option.", true); return;
    }
    if (allowDownload && !["pay_per_view","subscription","business_licence","free"].includes(accessMode)) {
      setStatus("Downloads require a paid access type or explicitly approved free access.", true); return;
    }
    if (accessMode !== "free" && allowFree) {
      setStatus("Free access can only be enabled when the access mode is Free.", true); return;
    }
    try {
      setStatus("Creating a private draft…");
      const created = await call("create_work", {
        title, work_type: workType,
        description: document.getElementById("pam-rights-description").value
      });
      const draftSettings = {
        work_id: created.work.id, access_mode: accessMode, currency,
        allow_stream: allowStream,
        allow_download: allowDownload, allow_external_share: allowShare,
        allow_embed: allowEmbed, allow_free_access: allowFree,
        rights_declaration: { owner_affirms_authority: document.getElementById("pam-rights-owner-declaration").checked },
        ai_disclosure: { uses_ai_tools: document.getElementById("pam-rights-ai").checked,
          tools: document.getElementById("pam-rights-ai-tools").value.trim() }
      };
      if (priceMinor !== null) draftSettings.price_minor = priceMinor;
      await call("update_draft", draftSettings);
      form.reset();
      document.getElementById("pam-rights-currency").value = "PGK";
      setStatus("Private draft created. Upload the original file when ready; nothing has been released.");
      await loadWorks();
    } catch (error) { setStatus(error.message || "Could not create this private draft.", true); }
  });

  document.getElementById("pam-rights-refresh")?.addEventListener("click", loadWorks);
  supabase.auth.onAuthStateChange(() => { loadWorks(); });
  supabase.auth.getSession().then(() => loadWorks()).catch(() => loadWorks());
}
