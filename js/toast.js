// Shark Persona — Accessible Toast Notifications

const Toast = (function () {
  function ensureRegion() {
    let region = document.getElementById("toastRegion");
    if (!region) {
      region = document.createElement("div");
      region.id = "toastRegion";
      region.setAttribute("aria-live", "polite");
      region.setAttribute("aria-atomic", "true");
      document.body.appendChild(region);
    }
    return region;
  }

  function show(message, options) {
    const opts = options || {};
    const variant = opts.variant || "default";
    const duration = typeof opts.duration === "number" ? opts.duration : 3200;

    const region = ensureRegion();
    const toast = document.createElement("div");
    toast.className = "toast" + (variant !== "default" ? ` toast--${variant}` : "");
    toast.setAttribute("role", variant === "error" ? "alert" : "status");

    const text = document.createElement("span");
    text.textContent = message;
    toast.appendChild(text);

    const dismissBtn = document.createElement("button");
    dismissBtn.type = "button";
    dismissBtn.className = "toast__close";
    dismissBtn.setAttribute("aria-label", "Dismiss notification");
    dismissBtn.innerHTML = "&times;";
    toast.appendChild(dismissBtn);

    region.appendChild(toast);

    let removed = false;
    const remove = () => {
      if (removed) return;
      removed = true;
      toast.classList.add("toast--leaving");
      setTimeout(() => {
        if (toast.parentNode) toast.parentNode.removeChild(toast);
      }, 220);
    };

    const timer = setTimeout(remove, duration);
    dismissBtn.addEventListener("click", () => {
      clearTimeout(timer);
      remove();
    });

    return toast;
  }

  return { show };
})();

if (typeof module !== "undefined") {
  module.exports = { Toast };
}
