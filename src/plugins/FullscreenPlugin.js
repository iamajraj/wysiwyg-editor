/**
 * Fullscreen Plugin for WysiWyg Editor
 */

class FullscreenPlugin extends (window.WysiWygPlugin || WysiWygPlugin) {
  setup() {
    this.registerIcon(
      "fullscreen",
      `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M8 3H5a2 2 0 00-2 2v3m18 0V5a2 2 0 00-2-2h-3m0 18h3a2 2 0 002-2v-3M3 16v3a2 2 0 002 2h3"/></svg>`,
    );
    this.registerCommand("fullscreen", () => this.toggleFullscreen());
    this.isFullscreen = false;
  }

  toggleFullscreen() {
    const container = this.editor.editorContainer;

    if (!this.isFullscreen) {
      container.style.position = "fixed";
      container.style.top = "0";
      container.style.left = "0";
      container.style.width = "100vw";
      container.style.height = "100vh";
      container.style.zIndex = "9999";
      container.style.borderRadius = "0";

      this.editor.contentEditable.style.minHeight = "calc(100vh - 100px)";

      // Add exit button
      this.addExitButton();
    } else {
      container.style.position = "";
      container.style.top = "";
      container.style.left = "";
      container.style.width = "";
      container.style.height = "";
      container.style.zIndex = "";
      container.style.borderRadius = "";

      this.editor.contentEditable.style.minHeight = this.editor.options.height;

      this.removeExitButton();
    }

    this.isFullscreen = !this.isFullscreen;
  }

  addExitButton() {
    const exitBtn = document.createElement("button");
    exitBtn.className = "wysiwyg-exit-fullscreen";
    exitBtn.innerHTML = "Exit Fullscreen";
    exitBtn.style.cssText = `
      position: fixed;
      bottom: 20px;
      right: 20px;
      padding: 10px 20px;
      background: #3b82f6;
      color: white;
      border: none;
      border-radius: 6px;
      cursor: pointer;
      z-index: 10000;
      font-size: 14px;
      font-weight: 500;
    `;
    exitBtn.addEventListener("click", () => this.toggleFullscreen());
    document.body.appendChild(exitBtn);
    this.exitButton = exitBtn;
  }

  removeExitButton() {
    if (this.exitButton) {
      this.exitButton.remove();
      this.exitButton = null;
    }
  }
}

// Export for ES modules
export default FullscreenPlugin;

// Export for browser
if (typeof window !== "undefined") {
  window.FullscreenPlugin = FullscreenPlugin;
}
