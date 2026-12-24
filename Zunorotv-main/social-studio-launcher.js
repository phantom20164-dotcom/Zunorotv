(function () {
  "use strict";

  function initSocialStudio() {

    if (document.getElementById("zunoroStudioBtn")) {
      return;
    }

    const button = document.createElement("button");

    button.id = "zunoroStudioBtn";

    button.type = "button";

    button.innerHTML = `
      <span style="font-size:23px">🎬</span>
      <span>Social Studio</span>
    `;

    const style = document.createElement("style");

    style.textContent = `

      #zunoroStudioBtn {
        position: fixed;
        right: 15px;
        bottom: calc(90px + env(safe-area-inset-bottom));
        z-index: 50;

        display: flex;
        align-items: center;
        gap: 9px;

        padding: 13px 18px;

        background: linear-gradient(
          135deg,
          #ffe789,
          #d4a843
        );

        color: #080808;

        border: 1px solid #ffdf73;
        border-radius: 30px;

        font-size: 14px;
        font-weight: 800;

        box-shadow: 0 4px 20px #d4a84355;

        cursor: pointer;
      }

      #zunoroStudioBtn:active {
        transform: scale(0.95);
      }

      #socialStudio {
        background: #080808;
        color: white;
      }

    `;

    document.head.appendChild(style);

    button.addEventListener("click", function () {

      if (typeof window.openSocialStudio === "function") {

        window.openSocialStudio();

      } else {

        alert("Social Studio is not loaded.");

      }

    });

    document.body.appendChild(button);

  }

  if (document.readyState === "loading") {

    document.addEventListener(
      "DOMContentLoaded",
      initSocialStudio
    );

  } else {

    initSocialStudio();

  }

})();
