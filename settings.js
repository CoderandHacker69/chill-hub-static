"use strict";

// Global settings: tab cloaking and panic key.
(() => {
  try {
    const title = localStorage.getItem("ch-tab-title");
    const icon = localStorage.getItem("ch-tab-icon");
    if (title) document.title = title;
    if (icon) {
      const link = document.querySelector('link[rel*="icon"]') || document.createElement("link");
      link.rel = "shortcut icon";
      link.href = icon;
      if (!link.parentNode) document.head.appendChild(link);
    }
  } catch {
    // Local storage can be unavailable in privacy-restricted contexts.
  }

  document.addEventListener("keydown", (event) => {
    let panicKey = "`";
    let panicUrl;

    try {
      panicKey = localStorage.getItem("ch-panic-key") || panicKey;
      panicUrl = localStorage.getItem("ch-panic-url");
    } catch {
      // Fall back to the default key and destination.
    }

    const isDefaultKey = panicKey === "`" && (event.key === "`" || event.key === "~");
    if (event.key === panicKey || isDefaultKey) {
      window.location.assign(panicUrl || "https://classroom.google.com");
    }
  });
})();
