/**
 * WysiWyg Plugin Base Class
 * All plugins should extend this class
 */

class WysiWygPlugin {
  constructor(options = {}) {
    this.options = options;
    this.name = this.constructor.name;
    this.editor = null;
  }

  init(editor) {
    this.editor = editor;
    this.setup();
  }

  setup() {
    // Override this method in your plugin
  }

  registerCommand(name, executor) {
    if (this.editor) {
      this.editor.registerCommand(name, executor);
    }
  }

  registerIcon(name, svg) {
    if (this.editor) {
      this.editor.registerIcon(name, svg);
    }
  }

  addToolbarButton(config) {
    if (this.editor) {
      // Implementation for adding custom toolbar buttons
      // This will be handled by the editor
    }
  }

  destroy() {
    // Cleanup when plugin is removed
  }
}

// Export for ES modules
export default WysiWygPlugin;

// Export for browser
if (typeof window !== "undefined") {
  window.WysiWygPlugin = WysiWygPlugin;
}
