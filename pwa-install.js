"use strict";
(function () {
  const button = document.getElementById("tanmuhelyInstall");
  const help = document.getElementById("tanmuhelyInstallHelp");
  let promptEvent = null;
  let installed = false;
  const display = window.matchMedia("(display-mode: standalone)");
  const standalone = () => installed || display.matches || navigator.standalone === true;

  if (button && help) {
    const showHelp = visible => {
      help.hidden = !visible;
      button.setAttribute("aria-expanded", String(visible));
    };
    const refresh = () => {
      button.hidden = standalone();
      if (button.hidden) showHelp(false);
    };
    if (display.addEventListener) display.addEventListener("change", refresh);
    else if (display.addListener) display.addListener(refresh);
    window.addEventListener("beforeinstallprompt", event => {
      event.preventDefault();
      promptEvent = event;
      refresh();
    });
    window.addEventListener("appinstalled", () => {
      installed = true;
      promptEvent = null;
      refresh();
    });
    button.addEventListener("click", async () => {
      if (standalone() || button.disabled) return;
      if (!promptEvent) return showHelp(help.hidden);
      const event = promptEvent;
      promptEvent = null;
      showHelp(false);
      button.disabled = true;
      try {
        await event.prompt();
        const choice = await event.userChoice;
        if (choice?.outcome === "accepted") installed = true;
      } catch {
        if (!standalone()) showHelp(true);
      } finally {
        button.disabled = false;
        refresh();
      }
    });
    showHelp(false);
    refresh();
  }

  if ("serviceWorker" in navigator && window.isSecureContext) {
    // Resolve against the script, not a redirected landing URL.
    const from = document.currentScript?.src || location.href;
    const script = new URL("./pwa-sw.js", from);
    const scope = new URL("./", script);
    const register = () => navigator.serviceWorker.register(script.href, {
      scope: scope.href, updateViaCache: "none"
    }).catch(error => console.warn("Tanműhely PWA:", error));
    if (document.readyState === "complete") register();
    else window.addEventListener("load", register, { once: true });
  }
})();
