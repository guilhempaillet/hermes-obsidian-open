(() => {
  "use strict";

  const status = document.getElementById("status");
  const button = document.getElementById("open");
  const allowedParameters = new Set(["vault", "file", "heading", "block"]);

  function reject() {
    status.textContent = "This Obsidian link is invalid or unsupported.";
    button.hidden = true;
  }

  function validatedTarget() {
    if (!location.hash || location.hash.length > 8192) return null;

    let decoded;
    try {
      decoded = decodeURIComponent(location.hash.slice(1));
    } catch {
      return null;
    }

    let target;
    try {
      target = new URL(decoded);
    } catch {
      return null;
    }

    if (target.protocol !== "obsidian:" || target.hostname !== "open") return null;
    if (target.username || target.password || target.port || target.pathname !== "") return null;
    if (!target.searchParams.has("vault") || !target.searchParams.has("file")) return null;
    if (!target.searchParams.get("vault") || !target.searchParams.get("file")) return null;

    const seen = new Set();
    for (const [key] of target.searchParams) {
      if (!allowedParameters.has(key) || seen.has(key)) return null;
      seen.add(key);
    }
    return target.href;
  }

  const target = validatedTarget();
  if (!target) {
    reject();
    return;
  }

  status.textContent = "Opening your note…";
  button.hidden = false;
  button.addEventListener("click", () => location.assign(target));

  // The button remains available if the browser blocks the automatic handoff.
  setTimeout(() => location.assign(target), 120);
})();
