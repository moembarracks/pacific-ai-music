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
  // PAM SECURITY INBOX — creator, affected user and authorised reviewer notices
  const securityPanel = document.createElement("section");
  securityPanel.id = "pam-security-inbox";
  securityPanel.style.cssText = "margin-top:24px;padding:18px;border:1px solid #3d7594;border-radius:14px;background:#081c30;color:#eef8ff";
  securityPanel.innerHTML = '<div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap"><div><h3 style="margin:0;color:#7de8ff">PAM Security Notifications</h3><p style="margin:6px 0;color:#bfd3e3">Private notices about content protection, access restrictions and appeals.</p></div><button type="button" id="pam-security-refresh">Refresh notifications</button></div><div id="pam-security-notice-list" aria-live="polite"><p>Sign in to view your security notifications.</p></div><div id="pam-security-restrictions" style="margin-top:14px"></div>';
  root.appendChild(securityPanel);
  const securityList = securityPanel.querySelector("#pam-security-notice-list");
  const restrictionsList = securityPanel.querySelector("#pam-security-restrictions");
  const securityMessage = document.createElement("p");
  securityMessage.setAttribute("role","status");
  securityMessage.style.cssText = "color:#8deaff;font-size:13px";
  securityPanel.appendChild(securityMessage);

  async function loadSecurityInbox() {
    try {
      const [noticeResult, restrictionResult] = await Promise.all([
        call("list_my_security_notifications"),
        call("list_my_action_restrictions")
      ]);
      securityList.replaceChildren();
      const notices = noticeResult.notifications || [];
      if (!notices.length) {
        const empty = document.createElement("p");
        empty.textContent = "No security notifications yet.";
        securityList.appendChild(empty);
      }
      notices.forEach((notice) => {
        const card = document.createElement("article");
        card.style.cssText = "margin-top:10px;padding:12px;border-radius:10px;background:#102943;border:1px solid #315b78";
        const heading = document.createElement("strong");
        heading.textContent = (notice.read_at ? "" : "NEW · ") + notice.title;
        const body = document.createElement("p");
        body.style.cssText = "margin:7px 0;color:#d4e5f2;line-height:1.5";
        body.textContent = notice.message;
        const meta = document.createElement("small");
        meta.style.color = "#9bb8cd";
        meta.textContent = new Date(notice.created_at).toLocaleString();
        card.append(heading, body, meta);
        if (!notice.read_at) {
          const read = document.createElement("button");
          read.type = "button"; read.textContent = "Mark as read";
          read.style.marginTop = "9px";
          read.addEventListener("click", async () => {
            try { await call("mark_security_notification_read", { notification_id: notice.id }); await loadSecurityInbox(); }
            catch (error) { securityMessage.textContent = error.message || "Could not update notification."; }
          });
          card.appendChild(read);
        }
        securityList.appendChild(card);
      });

      restrictionsList.replaceChildren();
      const restrictions = restrictionResult.restrictions || [];
      const active = restrictions.filter((item) => item.status === "active" && new Date(item.expires_at) > new Date());
      if (active.length) {
        const title = document.createElement("h4");
        title.textContent = "Your temporary access restrictions";
        title.style.color = "#f5c542";
        restrictionsList.appendChild(title);
        active.forEach((item) => {
          const card = document.createElement("article");
          card.style.cssText = "margin-top:10px;padding:13px;border:1px solid #806b3d;border-radius:10px;background:#2b281d";
          const details = document.createElement("p");
          details.textContent = "Action paused: " + item.restricted_action + ". Reason: " + item.reason_summary + " Review deadline: " + new Date(item.expires_at).toLocaleString();
          const field = document.createElement("textarea");
          field.rows = 3; field.maxLength = 3000; field.placeholder = "Explain why you are appealing (at least 20 characters).";
          field.style.cssText = "width:100%;box-sizing:border-box;margin:8px 0;padding:10px";
          const submit = document.createElement("button");
          submit.type = "button"; submit.textContent = "Submit appeal";
          submit.addEventListener("click", async () => {
            if (field.value.trim().length < 20) { securityMessage.textContent = "Please provide at least 20 characters for your appeal."; return; }
            submit.disabled = true;
            try {
              await call("submit_restriction_appeal", { restriction_id: item.id, appeal_message: field.value.trim() });
              securityMessage.textContent = "Your appeal has been recorded. PAM and the original creator have been notified.";
              await loadSecurityInbox();
            } catch (error) { securityMessage.textContent = error.message || "Appeal could not be submitted."; submit.disabled = false; }
          });
          card.append(details, field, submit);
          restrictionsList.appendChild(card);
        });
      }

      // Reviewer-only restriction creation form; the Edge Function independently enforces reviewer role.
      if (noticeResult.reviewer_access === true) {
        const panel = document.createElement("section");
        panel.style.cssText = "margin-top:20px;padding:15px;border:1px solid #8a6f37;border-radius:12px;background:#211f19";
        const heading = document.createElement("h3");
        heading.textContent = "Create a temporary access restriction";
        heading.style.cssText = "margin:0 0 8px;color:#f5c542";
        const explanation = document.createElement("p");
        explanation.textContent = "For a documented, credible concern only. This pauses one member's download or sharing access to one work for 1–72 hours while PAM reviews the evidence. It is not a permanent ban.";
        explanation.style.cssText = "color:#e7d7ad;line-height:1.5";
        const form = document.createElement("form");
        form.style.cssText = "display:grid;gap:9px";
        const makeField = (labelText, input) => {
          const label = document.createElement("label");
          label.textContent = labelText;
          label.style.cssText = "display:grid;gap:5px;color:#eef8ff;font-size:13px";
          input.style.cssText = "width:100%;box-sizing:border-box;padding:10px;border-radius:7px;border:1px solid #54738a;background:#07192b;color:#fff;font:inherit";
          label.appendChild(input);
          return label;
        };
        const target = document.createElement("input");
        target.type = "text"; target.required = true; target.placeholder = "Affected member's Supabase user UUID";
        const work = document.createElement("input");
        work.type = "text"; work.required = true; work.placeholder = "Creator work UUID";
        const action = document.createElement("select");
        [["download","Download"],["share","External sharing"]].forEach(([value,label]) => {
          const option = document.createElement("option"); option.value = value; option.textContent = label; action.appendChild(option);
        });
        const reason = document.createElement("select");
        [["suspicious_activity","Suspicious activity"],["credible_rights_concern","Credible rights concern"],["manual_security_review","Manual security review"]].forEach(([value,label]) => {
          const option = document.createElement("option"); option.value = value; option.textContent = label; reason.appendChild(option);
        });
        const summary = document.createElement("textarea");
        summary.required = true; summary.minLength = 10; summary.maxLength = 1000; summary.rows = 3;
        summary.placeholder = "Describe the specific concern and why a temporary pause is necessary (10–1,000 characters).";
        summary.style.cssText = "width:100%;box-sizing:border-box;padding:10px;border-radius:7px;border:1px solid #54738a;background:#07192b;color:#fff;font:inherit";
        const evidence = document.createElement("input");
        evidence.type = "text"; evidence.maxLength = 500; evidence.placeholder = "Evidence/ticket reference (optional; do not paste private documents)";
        const duration = document.createElement("select");
        [1,6,12,24,48,72].forEach((hours) => {
          const option = document.createElement("option"); option.value = String(hours); option.textContent = hours + " hour" + (hours === 1 ? "" : "s"); if (hours === 24) option.selected = true; duration.appendChild(option);
        });
        const submit = document.createElement("button");
        submit.type = "submit"; submit.textContent = "Create temporary restriction";
        const result = document.createElement("p");
        result.setAttribute("role","status"); result.style.cssText = "color:#8deaff;margin:4px 0";
        form.append(
          makeField("Affected member user UUID", target),
          makeField("Creator work UUID", work),
          makeField("Action to pause", action),
          makeField("Reason category", reason),
          makeField("Documented reason", summary),
          makeField("Evidence reference (optional)", evidence),
          makeField("Review window", duration),
          submit,
          result
        );
        form.addEventListener("submit", async (event) => {
          event.preventDefault();
          if (!target.value.trim() || !work.value.trim() || summary.value.trim().length < 10) return;
          if (!window.confirm("Create this temporary restriction? PAM and the original creator will be notified, and the affected member can appeal.")) return;
          submit.disabled = true; result.textContent = "Recording the restriction and sending PAM in-app notices…";
          try {
            await call("create_action_restriction", {
              target_user_id: target.value.trim(),
              work_id: work.value.trim(),
              restricted_action: action.value,
              reason_code: reason.value,
              reason_summary: summary.value.trim(),
              evidence_reference: evidence.value.trim(),
              expires_in_hours: Number(duration.value)
            });
            result.textContent = "Restriction recorded. PAM, the original creator and affected member have been notified in their PAM inboxes.";
            form.reset(); duration.value = "24";
            await loadSecurityInbox();
          } catch (error) {
            result.textContent = error.message || "The restriction could not be created.";
            submit.disabled = false;
          }
        });
        panel.append(heading, explanation, form);
        restrictionsList.appendChild(panel);
      }

      // Reviewer-only appeal queue; the Edge Function independently enforces reviewer role.
      if (noticeResult.reviewer_access === true) {
        const queue = await call("list_pending_restriction_appeals");
        const queueTitle = document.createElement("h3");
        queueTitle.textContent = "PAM Reviewer Appeal Queue";
        queueTitle.style.cssText = "margin:20px 0 8px;color:#7de8ff";
        restrictionsList.appendChild(queueTitle);
        const appeals = queue.appeals || [];
        if (!appeals.length) {
          const empty = document.createElement("p");
          empty.textContent = "No pending appeals.";
          restrictionsList.appendChild(empty);
        }
        appeals.forEach((appeal) => {
          const card = document.createElement("article");
          card.style.cssText = "margin-top:10px;padding:13px;border:1px solid #315b78;border-radius:10px;background:#102943";
          const summary = document.createElement("p");
          summary.textContent = "Work: " + (appeal.work?.title || "Creator work") +
            " · Action: " + (appeal.restriction?.restricted_action || "restricted action") +
            " · Reason: " + (appeal.restriction?.reason_summary || "Not supplied");
          const message = document.createElement("p");
          message.textContent = "Member appeal: " + appeal.appeal_message;
          const note = document.createElement("textarea");
          note.rows = 3; note.maxLength = 1000;
          note.placeholder = "Document your review decision (at least 10 characters).";
          note.style.cssText = "width:100%;box-sizing:border-box;margin:8px 0;padding:10px";
          const controls = document.createElement("div");
          controls.style.cssText = "display:flex;gap:8px;flex-wrap:wrap";
          ["release","uphold"].forEach((decision) => {
            const button = document.createElement("button");
            button.type = "button";
            button.textContent = decision === "release" ? "Release restriction" : "Uphold restriction";
            button.addEventListener("click", async () => {
              if (note.value.trim().length < 10) {
                securityMessage.textContent = "A documented decision note of at least 10 characters is required.";
                return;
              }
              if (!window.confirm("Record this reviewer decision?")) return;
              button.disabled = true;
              try {
                await call("resolve_action_restriction", {
                  restriction_id: appeal.restriction_id,
                  decision,
                  decision_note: note.value.trim()
                });
                securityMessage.textContent = "Decision recorded. The affected member and original creator have been notified.";
                await loadSecurityInbox();
              } catch (error) {
                securityMessage.textContent = error.message || "Could not record the review decision.";
                button.disabled = false;
              }
            });
            controls.appendChild(button);
          });
          card.append(summary, message, note, controls);
          restrictionsList.appendChild(card);
        });
      }
    } catch (error) {
      securityList.textContent = "Sign in to your PAM account to view security notices.";
      securityMessage.textContent = error.message || "Security inbox is temporarily unavailable.";
    }
  }
  securityPanel.querySelector("#pam-security-refresh").addEventListener("click", loadSecurityInbox);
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
        escapeHtml(asset.upload_status) + '</span></div>'
      ).join("");
      const ready = (work.assets || []).some((asset) => asset.upload_status === "ready");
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
        assets + actions + '</article>';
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
  supabase.auth.onAuthStateChange(() => { loadWorks(); loadSecurityInbox(); });
  supabase.auth.getSession().then(() => { loadWorks(); loadSecurityInbox(); }).catch(() => { loadWorks(); loadSecurityInbox(); });
}
