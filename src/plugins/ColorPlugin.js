/**
 * Color Plugin for WysiWyg Editor
 * Adds text color and background color support
 */

class ColorPlugin extends (window.WysiWygPlugin || WysiWygPlugin) {
  setup() {
    // Register icons
    this.registerIcon(
      "textColor",
      `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M4 20h16M6 16l6-12 6 12"/></svg>`,
    );
    this.registerIcon(
      "bgColor",
      `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><rect x="3" y="3" width="18" height="18" rx="2"/></svg>`,
    );

    // Store references
    this.picker = null;
    this.activeCommand = null;

    // Add color picker UI
    this.createColorPicker();

    // Register commands
    this.registerCommand("textColor", () => this.showPicker("foreColor"));
    this.registerCommand("bgColor", () => this.showPicker("hiliteColor"));
  }

  createColorPicker() {
    const colors = [
      "#000000",
      "#4b5563",
      "#9ca3af",
      "#ef4444",
      "#f97316",
      "#f59e0b",
      "#84cc16",
      "#10b981",
      "#06b6d4",
      "#3b82f6",
      "#8b5cf6",
      "#d946ef",
      "#f43f5e",
      "#ffffff",
      "#f3f4f6",
      "#fee2e2",
    ];

    // Create picker container
    this.picker = document.createElement("div");
    this.picker.className = "wysiwyg-colorpicker";
    this.picker.style.cssText = `
      position: fixed;
      display: none;
      background: white;
      border: 1px solid #e5e7eb;
      border-radius: 8px;
      padding: 8px;
      box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
      z-index: 9999;
      grid-template-columns: repeat(8, 1fr);
      gap: 4px;
    `;

    // Add color swatches
    colors.forEach((color) => {
      const swatch = document.createElement("button");
      swatch.type = "button";
      swatch.style.cssText = `
        width: 24px;
        height: 24px;
        border: 1px solid #e5e7eb;
        border-radius: 4px;
        background: ${color};
        cursor: pointer;
        padding: 0;
      `;
      swatch.addEventListener("click", (e) => {
        e.stopPropagation();
        this.applyColor(color);
        this.hidePicker();
      });
      this.picker.appendChild(swatch);
    });

    document.body.appendChild(this.picker);
  }

  showPicker(command) {
    this.activeCommand = command;

    // Get button position
    const btnClass =
      command === "foreColor" ? "wysiwyg-btn-textColor" : "wysiwyg-btn-bgColor";
    const button = this.editor.toolbar.querySelector("." + btnClass);

    if (!button) return;

    const rect = button.getBoundingClientRect();
    this.picker.style.display = "grid";
    this.picker.style.top = rect.bottom + 8 + "px";
    this.picker.style.left = rect.left + "px";

    // Focus editor first
    this.editor.focus();

    // Setup click outside to close
    this.closeHandler = (e) => {
      if (!this.picker.contains(e.target)) {
        this.hidePicker();
      }
    };

    setTimeout(() => {
      document.addEventListener("click", this.closeHandler);
    }, 0);
  }

  hidePicker() {
    this.picker.style.display = "none";
    if (this.closeHandler) {
      document.removeEventListener("click", this.closeHandler);
      this.closeHandler = null;
    }
  }

  applyColor(color) {
    if (this.activeCommand && color) {
      document.execCommand(this.activeCommand, false, color);
    }
  }
}

// Export for ES modules
export default ColorPlugin;

// Export for browser
if (typeof window !== "undefined") {
  window.ColorPlugin = ColorPlugin;
}
