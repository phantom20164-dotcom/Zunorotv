(function () {
  "use strict";

  const platforms = [
    "YouTube",
    "Instagram",
    "Facebook"
  ];

  function openManager() {
    let panel = document.getElementById("uploadManager");

    if (panel) {
      panel.style.display = "block";
      return;
    }

    panel = document.createElement("section");
    panel.id = "uploadManager";

    panel.innerHTML = `
      <style>
        #uploadManager {
          position:fixed;
          inset:0;
          z-index:100000;
          overflow:auto;
          background:#080808;
          color:white;
          padding:20px;
          box-sizing:border-box;
          font-family:Arial,sans-serif;
        }

        #uploadManager h1 {
          color:#ffd447;
        }

        #uploadManager input,
        #uploadManager textarea {
          box-sizing:border-box;
          padding:12px;
          margin:8px 0;
          border:1px solid #555;
          border-radius:10px;
          background:#181818;
          color:white;
        }

        #uploadManager button {
          background:#ffd447;
          color:#111;
          border:0;
          padding:12px 18px;
          border-radius:12px;
          font-weight:bold;
          cursor:pointer;
        }

        #uploadManager label {
          display:block;
          padding:12px;
          background:#191919;
          margin:8px 0;
          border-radius:10px;
        }

        #uploadManager textarea {
          width:100%;
          min-height:90px;
        }
      </style>

      <button id="umBack">← Back</button>

      <h1>Video Upload Manager</h1>

      <input id="umVideo"
        type="file" accept="video/*">

      <video id="umPreview" controls
        style="width:100%;display:none"></video>

      <input id="umTitle"
        placeholder="Video title">

      <textarea id="umDescription"
        placeholder="Video description"></textarea>

      <h2>Select Platforms</h2>

      <div id="umPlatforms"></div>

      <button id="umShare">Share Video</button>

      <p id="umStatus"></p>
    `;

    document.body.appendChild(panel);

    const get = id => document.getElementById(id);
    const status = get("umStatus");
    const preview = get("umPreview");

    let previewURL = "";

    platforms.forEach(platform => {
      const label = document.createElement("label");
      const check = document.createElement("input");

      check.type = "checkbox";
      check.value = platform;
      check.name = "umPlatform";

      label.append(check, " " + platform);
      get("umPlatforms").appendChild(label);
    });

    get("umBack").onclick = () => {
      panel.style.display = "none";
    };

    get("umVideo").onchange = () => {
      if (previewURL) URL.revokeObjectURL(previewURL);

      const file = get("umVideo").files[0];

      if (!file) {
        preview.removeAttribute("src");
        preview.style.display = "none";
        return;
      }

      previewURL = URL.createObjectURL(file);
      preview.src = previewURL;
      preview.style.display = "block";
      status.textContent = "Video ready.";
    };

    get("umShare").onclick = async () => {
      const file = get("umVideo").files[0];

      const selected = Array.from(
        panel.querySelectorAll(
          'input[name="umPlatform"]:checked'
        )
      ).map(item => item.value);

      if (!file) {
        status.textContent = "पहले वीडियो चुनें।";
        return;
      }

      if (!selected.length) {
        status.textContent = "एक प्लेटफॉर्म चुनें।";
        return;
      }

      const title = get("umTitle").value.trim();
      const description =
        get("umDescription").value.trim();

      const data = {
        files: [file],
        title: title || "ZUNORO Video",
        text: description
      };

      if (!navigator.share ||
          !navigator.canShare ||
          !navigator.canShare(data)) {
        status.textContent =
          "इस डिवाइस पर वीडियो शेयर उपलब्ध नहीं है।";
        return;
      }

      try {
        await navigator.share(data);

        status.textContent =
          "Share प्रक्रिया पूरी हुई। " +
          "चुने हुए प्लेटफॉर्म पर पोस्ट की पुष्टि करें।";
      } catch {
        status.textContent =
          "Sharing रद्द हुई या उपलब्ध नहीं है।";
      }
    };
  }

  window.openUploadManager = openManager;
})();
