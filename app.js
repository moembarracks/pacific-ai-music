
/* ==========================================
   PACIFIC AI MUSIC (PAM)
   Founder: Simon Anton
   Built in Papua New Guinea
   Open to the Pacific. Connected to the world.
   ========================================== */

(() => {
  "use strict";

  const STORAGE_KEY = "pam_marketplace_v1";

  const initialData = {
    artists: [],
    tracks: [],
    currency: "PGK"
  };

  let data;

  try {
    data = JSON.parse(localStorage.getItem(STORAGE_KEY))
      || initialData;
  } catch {
    data = initialData;
  }

  const save = () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  };

  const escapeHTML = value =>
    String(value).replace(/[&<>"']/g, char => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[char]);

  const style = document.createElement("style");

  style.textContent = `
    #pam-app {
      font-family: Arial, sans-serif;
      color: #eaf4ff;
      background: #071525;
      padding: 20px;
      min-height: 600px;
      border-radius: 14px;
    }
    #pam-app * { box-sizing: border-box; }
    #pam-app .hero {
      background: linear-gradient(120deg,#063b61,#087c91);
      padding: 25px;
      border-radius: 15px;
      margin-bottom: 20px;
    }
    #pam-app h1 { font-size: 28px; margin: 0 0 10px; }
    #pam-app h2 { font-size: 19px; }
    #pam-app p { line-height: 1.6; }
    #pam-app .grid {
      display: grid;
      grid-template-columns: repeat(auto-fit,minmax(210px,1fr));
      gap: 13px;
    }
    #pam-app .card {
      background: #10283d;
      padding: 17px;
      border: 1px solid #25445c;
      border-radius: 12px;
      margin-bottom: 14px;
    }
    #pam-app button {
      background: #05b9d1;
      color: #061725;
      border: 0;
      border-radius: 7px;
      padding: 11px 15px;
      font-weight: bold;
      cursor: pointer;
      margin: 5px 4px 5px 0;
    }
    #pam-app button.secondary {
      background: #29465e;
      color: white;
    }
    #pam-app input, #pam-app select {
      display: block;
      width: 100%;
      padding: 12px;
      margin: 9px 0;
      border-radius: 7px;
      border: 1px solid #52718a;
      background: #071525;
      color: white;
    }
    #pam-app .muted { color: #a8bed0; font-size: 13px; }
    #pam-app .track { border-bottom: 1px solid #34516a; padding: 12px 0; }
    #pam-app .notice {
      background: #193a43;
      border-left: 4px solid #05b9d1;
      padding: 12px;
      margin: 15px 0;
      font-size: 13px;
    }
  `;

  document.head.appendChild(style);

  const root = document.createElement("main");
  root.id = "pam-app";

  document.body.appendChild(root);

  function render() {
    root.innerHTML = `
      <section class="hero">
        <h1>🌏 Pacific AI Music</h1>
        <p>Built in Papua New Guinea.
        Open to the Pacific. Connected to the world.</p>
        <p class="muted">International Music Licensing Marketplace</p>
      </section>

      <div class="grid">
        <div class="card">
          <h2>🎤 Artists</h2>
          <h1>${data.artists.length}</h1>
          <p class="muted">Registered artist profiles on this browser</p>
        </div>
        <div class="card">
          <h2>🎵 Music Catalogue</h2>
          <h1>${data.tracks.length}</h1>
          <p class="muted">Music listings saved on this browser</p>
        </div>
        <div class="card">
          <h2>💱 Currency</h2>
          <select id="pam-currency">
            <option value="PGK" ${data.currency === "PGK" ? "selected" : ""}>PGK – Kina</option>
            <option value="USD" ${data.currency === "USD" ? "selected" : ""}>USD – US Dollar</option>
          </select>
        </div>
      </div>

      <section class="card">
        <h2>🎙️ Artist Registration</h2>
        <form id="artist-form">
          <input name="name" placeholder="Artist or stage name" required>
          <input name="email" type="email" placeholder="Email address" required>
          <input name="country" placeholder="Country" required>
          <button type="submit">Register Artist</button>
        </form>
      </section>

      <section class="card">
        <h2>🎼 Submit Original Music</h2>
        <form id="track-form">
          <input name="title" placeholder="Song title" required>
          <input name="artist" placeholder="Artist name" required>
          <input name="price" type="number" min="0.01" step="0.01"
            placeholder="Your licensing price" required>
          <input name="audio" type="file" accept=".mp3,.wav,audio/*" required>
          <label>
            <input name="ownership" type="checkbox" required
              style="display:inline;width:auto">
            I confirm I own or am authorized to license this music.
          </label>
          <button type="submit">Save Music Listing</button>
        </form>
      </section>

      <section class="card">
        <h2>🌐 Music Marketplace</h2>
        <div id="pam-tracks"></div>
      </section>

      <section class="card">
        <h2>💰 PAM Revenue Model</h2>
        <div class="grid">
          <div>
            <h2>85%</h2>
            <p>Artist / Rights Owner</p>
          </div>
          <div>
            <h2>15%</h2>
            <p>PAM Platform</p>
          </div>
        </div>
        <p class="muted">
          Planned revenue-sharing model, subject to applicable
          payment-processing fees, taxes and final agreements.
        </p>
      </section>

      <section class="card">
        <h2>🔐 Founder Administration</h2>
        <p>Founder: Simon Anton</p>
        <p>Ownership objective: 100% founder ownership.</p>
        <p class="muted">
          Administrative controls and secure founder authentication
          will be implemented in a later development phase.
        </p>
      </section>

      <div class="notice">
        Development prototype: information is stored locally in this
        browser. There is no live account authentication, cloud storage,
        payment processing, music streaming or licensing transaction yet.
      </div>
    `;

    const trackList = root.querySelector("#pam-tracks");

    if (!data.tracks.length) {
      trackList.innerHTML =
        '<p class="muted">No music listings yet. Be the first artist!</p>';
    } else {
      trackList.innerHTML = data.tracks.map(track => `
        <div class="track">
          <strong>${escapeHTML(track.title)}</strong>
          <p>${escapeHTML(track.artist)}</p>
          <p>${escapeHTML(track.currency)} ${escapeHTML(track.price)}</p>
          <span class="muted">Pending platform review</span>
        </div>
      `).join("");
    }

    root.querySelector("#pam-currency").addEventListener("change", e => {
      data.currency = e.target.value;
      save();
    });

    root.querySelector("#artist-form").addEventListener("submit", e => {
      e.preventDefault();
      const form = new FormData(e.target);

      data.artists.push({
        name: form.get("name"),
        email: form.get("email"),
        country: form.get("country")
      });

      save();
      render();
      alert("Artist profile saved on this browser.");
    });

    root.querySelector("#track-form").addEventListener("submit", e => {
      e.preventDefault();
      const form = new FormData(e.target);
      const audio = form.get("audio");

      if (!audio || !audio.size) {
        alert("Please select an audio file.");
        return;
      }

      data.tracks.push({
        title: form.get("title"),
        artist: form.get("artist"),
        price: form.get("price"),
        currency: data.currency
      });

      save();
      render();
      alert("Music listing saved locally. Audio has not been uploaded.");
    });
  }

  render();

  console.log("Pacific AI Music prototype initialized.");
})();
