// Render ```mermaid fences (emitted as <pre class="mermaid">) once the page has loaded.
window.addEventListener("load", () => {
  if (window.mermaid) {
    window.mermaid.initialize({ startOnLoad: false, theme: "neutral" });
    window.mermaid.run({ querySelector: ".mermaid" });
  }
});
