(function () {
  "use strict";

  const STORAGE_KEY = "zunoro_social_channels";

  const platforms = [
    "YouTube",
    "Instagram",
    "Facebook"
  ];

  function getChannels() {
    try {
      return JSON.parse(
        localStorage.getItem(STORAGE_KEY)
      ) || [];
    } catch {
      return [];
    }
  }

  function saveChannels(channels) {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(channels)
    );
  }

  function createStudio() {
    const panel = document.createElement("div");

    panel.id = "socialStudio";

    panel.style.cssText = `
      display:none;
      position:fixed;
      inset:0;
      background:#080808;
      color:#fff;
      z-index:99999;
      overflow:auto;
      padding:20px;
      box-sizing:border-box;
      font-family:Arial,sans-serif;
    `;

    panel.innerHTML = `
      <button id="studioClose">← Back</button>

      <h1 style="color:#ffd447">
        ZUNORO Social Studio
      </h1>

      <p>Manage your social media channels.</p>

      <select id="studioPlatform">
        <option value="">Select platform</option>
        ${platforms.map(p =>
          `<option value="${p}">${p}</option>`
        ).join("")}
      </select>

      <input
        id="studioName"
        placeholder="Channel name"
      >

      <input
        id="studioUrl"
        placeholder="Channel URL"
        type="url"
      >

      <button id="studioAdd">
        + Add Channel
      </button>

      <h2>My Channels</h2>

      <div id="studioChannels"></div>

      <h2>Video Sharing</h2>

      <input
        type="file"
        id="studioVideo"
        accept="video/*"
      >

      <button id="studioShare">
        Share Video
      </button>

      <p id="studioStatus"></p>
    `;

    document.body.appendChild(panel);

    const style = document.createElement("style");

    style.textContent = `
      #socialStudio input,
      #socialStudio select {
        display:block;
        width:100%;
        box-sizing:border-box;
        padding:14px;
        margin:12px 0;
        background:#171717;
        color:white;
        border:1px solid #555;
        border-radius:12px;
      }

      #socialStudio button {
        background:#ffd447;
        color:#111;
        border:0;
        padding:12px 18px;
        border-radius:12px;
        font-weight:bold;
        cursor:pointer;
      }

      .studio-channel {
        padding:14px;
        margin:10px 0;
        background:#171717;
        border:1px solid #444;
        border-radius:14px;
      }
    `;

    document.head.appendChild(style);

    document.getElementById("studioClose")
      .onclick = () => {
        panel.style.display = "none";
      };

    document.getElementById("studioAdd")
      .onclick = addChannel;

    document.getElementById("studioShare")
      .onclick = shareVideo;

    renderChannels();
  }

  function addChannel() {
    const platform =
      document.getElementById("studioPlatform").value;

    const name =
      document.getElementById("studioName")
        .value.trim();

    const url =
      document.getElementById("studioUrl")
        .value.trim();

    if (!platform || !name || !url) {
      alert("Fill all channel details.");
      return;
    }

    try {
      const parsed = new URL(url);

      if (parsed.protocol !== "https:") {
        throw new Error();
      }
    } catch {
      alert("Enter a valid HTTPS channel URL.");
      return;
    }

    const channels = getChannels();

    channels.push({
      id: Date.now(),
      platform,
      name,
      url
    });

    saveChannels(channels);

    document.getElementById("studioName").value = "";
    document.getElementById("studioUrl").value = "";

    renderChannels();
  }

  function renderChannels() {
    const root =
      document.getElementById("studioChannels");

    root.replaceChildren();

    const channels = getChannels();

    if (!channels.length) {
      root.textContent = "No channels added.";
      return;
    }

    channels.forEach(channel => {
      const card = document.createElement("div");

      card.className = "studio-channel";

      const title = document.createElement("h3");
      title.textContent = channel.name;

      const platform = document.createElement("p");
      platform.textContent = channel.platform;

      const remove = document.createElement("button");
      remove.textContent = "Remove";

      remove.onclick = () => {
        const updated = getChannels().filter(
          item => item.id !== channel.id
        );

        saveChannels(updated);
        renderChannels();
      };

      card.append(title, platform, remove);
      root.appendChild(card);
    });
  }

  async function shareVideo() {
    const input =
      document.getElementById("studioVideo");

    const status =
      document.getElementById("studioStatus");

    const file = input.files[0];

    if (!file) {
      status.textContent = "Select a video first.";
      return;
    }

    if (!navigator.canShare ||
        !navigator.canShare({ files: [file] })) {
      status.textContent =
        "Video sharing is not supported on this device.";
      return;
    }

    try {
      await navigator.share({
        title: "ZUNORO Video",
        files: [file]
      });

      status.textContent =
        "Share dialog completed.";
    } catch {
      status.textContent =
        "Sharing cancelled or unavailable.";
    }
  }

  window.openSocialStudio = function () {
    if (!document.getElementById("socialStudio")) {
      createStudio();
    }

    document.getElementById("socialStudio")
      .style.display = "block";
  };

})();
