/**
 * WysiWyg Editor Core
 * A modern, lightweight, plugin-based WYSIWYG editor
 */

class WysiWygEditor {
  constructor(element, options = {}) {
    this.container =
      typeof element === "string" ? document.querySelector(element) : element;

    if (!this.container) {
      throw new Error("WysiWyg: Container element not found");
    }

    this.options = {
      height: "400px",
      placeholder: "Start typing...",
      plugins: [],
      toolbar: [
        "bold",
        "italic",
        "underline",
        "|",
        "heading",
        "|",
        "ul",
        "ol",
        "|",
        "link",
        "image",
        "|",
        "undo",
        "redo",
      ],
      ...options,
    };

    this.plugins = new Map();
    this.commands = new Map();
    this.icons = new Map();
    this.state = {
      isFocused: false,
      selection: null,
      content: "",
    };

    this.init();
  }

  init() {
    this.setupPlugins(); // Setup plugins first so they register commands
    this.createStructure(); // Then create structure (builds toolbar)
    this.setupEventListeners();
    this.updateToolbarState();
  }

  createStructure() {
    // Main container
    this.editorContainer = document.createElement("div");
    this.editorContainer.className = "wysiwyg-editor";
    this.editorContainer.style.cssText = `
      border: 1px solid #e5e7eb;
      border-radius: 8px;
      background: #ffffff;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
      overflow: hidden;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    `;

    // Toolbar
    this.toolbar = document.createElement("div");
    this.toolbar.className = "wysiwyg-toolbar";
    this.toolbar.style.cssText = `
      display: flex;
      align-items: center;
      padding: 8px 12px;
      background: #f9fafb;
      border-bottom: 1px solid #e5e7eb;
      gap: 4px;
      flex-wrap: wrap;
    `;

    // Editor area
    this.contentEditable = document.createElement("div");
    this.contentEditable.className = "wysiwyg-content";
    this.contentEditable.contentEditable = true;
    this.contentEditable.setAttribute("placeholder", this.options.placeholder);
    this.contentEditable.style.cssText = `
      min-height: ${this.options.height};
      padding: 16px;
      outline: none;
      line-height: 1.6;
      color: #1f2937;
      font-size: 16px;
    `;

    // Status bar
    this.statusBar = document.createElement("div");
    this.statusBar.className = "wysiwyg-statusbar";
    this.statusBar.style.cssText = `
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 6px 12px;
      background: #f9fafb;
      border-top: 1px solid #e5e7eb;
      font-size: 12px;
      color: #6b7280;
    `;

    this.wordCount = document.createElement("span");
    this.statusBar.appendChild(this.wordCount);

    // Assemble
    this.editorContainer.appendChild(this.toolbar);
    this.editorContainer.appendChild(this.contentEditable);
    this.editorContainer.appendChild(this.statusBar);

    // Clear and append
    this.container.innerHTML = "";
    this.container.appendChild(this.editorContainer);

    // Build toolbar
    this.buildToolbar();
  }

  buildToolbar() {
    this.options.toolbar.forEach((item) => {
      if (item === "|") {
        const separator = document.createElement("div");
        separator.style.cssText = `
          width: 1px;
          height: 24px;
          background: #e5e7eb;
          margin: 0 4px;
        `;
        this.toolbar.appendChild(separator);
      } else {
        this.createToolbarButton(item);
      }
    });
  }

  createToolbarButton(command) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `wysiwyg-btn wysiwyg-btn-${command}`;
    button.setAttribute("data-command", command);
    button.setAttribute("aria-label", command);

    const iconData = this.getIconForCommand(command);
    button.innerHTML = iconData.svg;

    button.style.cssText = `
      display: flex;
      align-items: center;
      justify-content: center;
      width: 32px;
      height: 32px;
      border: none;
      background: transparent;
      border-radius: 4px;
      cursor: pointer;
      transition: all 0.15s ease;
      color: #4b5563;
    `;

    button.addEventListener("mouseenter", () => {
      if (!button.classList.contains("active")) {
        button.style.background = "#f3f4f6";
      }
    });

    button.addEventListener("mouseleave", () => {
      if (!button.classList.contains("active")) {
        button.style.background = "transparent";
      }
    });

    button.addEventListener("click", (e) => {
      e.preventDefault();
      this.executeCommand(command);
    });

    this.toolbar.appendChild(button);
  }

  getIconForCommand(command) {
    const icons = {
      bold: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M6 4h8a4 4 0 014 4 4 4 0 01-4 4H6V4zm0 8h9a4 4 0 014 4 4 4 0 01-4 4H6v-8z"/></svg>`,
      italic: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="19" y1="4" x2="10" y2="4"/><line x1="14" y1="20" x2="5" y2="20"/><line x1="15" y1="4" x2="9" y2="20"/></svg>`,
      underline: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M6 3v7a6 6 0 006 6 6 6 0 006-6V3"/><line x1="4" y1="21" x2="20" y2="21"/></svg>`,
      heading: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M6 12h12M6 20V4M18 20V4"/></svg>`,
      ul: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>`,
      ol: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="10" y1="6" x2="21" y2="6"/><line x1="10" y1="12" x2="21" y2="12"/><line x1="10" y1="18" x2="21" y2="18"/><path d="M4 6h1v4"/><path d="M4 10h2"/><path d="M6 18H4c0-1 2-2 2-3s-1-1.5-2-1"/></svg>`,
      link: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71"/></svg>`,
      image: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>`,
      undo: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M3 7v6h6"/><path d="M21 17a9 9 0 00-9-9 9 9 0 00-6 2.3L3 13"/></svg>`,
      redo: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M21 7v6h-6"/><path d="M3 17a9 9 0 019-9 9 9 0 016 2.3l3 3.7"/></svg>`,
      strikethrough: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M17.3 4.9c-2.3-.6-4.4-1-6.2-.9-2.7.1-5.3.6-5.3 3.6 0 2.5 2.4 3.6 5 3.6h.2c1.8-.1 3.5-.6 3.5-1.7 0-1.1-1.4-1.9-3-2.3"/><path d="M4.8 12h14.4"/><path d="M6.7 19.1c1.8.4 3.7.5 5.4.4 2.8-.1 5.5-.7 5.5-3.8 0-2.6-2.6-3.7-5.3-3.7h-.2c-1.8 0-3.5.5-3.5 1.6 0 1.1 1.4 2 3 2.4"/></svg>`,
      code: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
      quote: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z"/><path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z"/></svg>`,
      alignLeft: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="17" y1="10" x2="3" y2="10"/><line x1="21" y1="6" x2="3" y2="6"/><line x1="21" y1="14" x2="3" y2="14"/><line x1="17" y1="18" x2="3" y2="18"/></svg>`,
      alignCenter: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="18" y1="10" x2="6" y2="10"/><line x1="21" y1="6" x2="3" y2="6"/><line x1="21" y1="14" x2="3" y2="14"/><line x1="18" y1="18" x2="6" y2="18"/></svg>`,
      alignRight: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="21" y1="10" x2="7" y2="10"/><line x1="21" y1="6" x2="3" y2="6"/><line x1="21" y1="14" x2="3" y2="14"/><line x1="21" y1="18" x2="7" y2="18"/></svg>`,
    };

    // Check for plugin-registered icons first
    if (this.icons.has(command)) {
      return { svg: this.icons.get(command) };
    }

    return { svg: icons[command] || icons.bold };
  }

  setupEventListeners() {
    // Content changes
    this.contentEditable.addEventListener("input", () => {
      this.updateWordCount();
      this.emit("change", { content: this.getContent() });
    });

    // Selection changes
    this.contentEditable.addEventListener("mouseup", () => {
      this.saveSelection();
      this.updateToolbarState();
    });

    this.contentEditable.addEventListener("keyup", () => {
      this.saveSelection();
      this.updateToolbarState();
    });

    // Focus handling
    this.contentEditable.addEventListener("focus", () => {
      this.state.isFocused = true;
      // this.editorContainer.style.borderColor = '#3b82f6';
      this.emit("focus");
    });

    this.contentEditable.addEventListener("blur", () => {
      this.state.isFocused = false;
      this.editorContainer.style.borderColor = "#e5e7eb";
      this.emit("blur");
    });

    // Keyboard shortcuts
    this.contentEditable.addEventListener("keydown", (e) => {
      if (e.metaKey || e.ctrlKey) {
        switch (e.key.toLowerCase()) {
          case "b":
            e.preventDefault();
            this.executeCommand("bold");
            break;
          case "i":
            e.preventDefault();
            this.executeCommand("italic");
            break;
          case "u":
            e.preventDefault();
            this.executeCommand("underline");
            break;
          case "z":
            e.preventDefault();
            if (e.shiftKey) {
              this.executeCommand("redo");
            } else {
              this.executeCommand("undo");
            }
            break;
        }
      }
    });

    // Paste handling (strip unwanted styles)
    this.contentEditable.addEventListener("paste", (e) => {
      e.preventDefault();
      const text = e.clipboardData.getData("text/plain");
      document.execCommand("insertText", false, text);
    });
  }

  setupPlugins() {
    // Register built-in commands
    this.registerCommand("bold", () => document.execCommand("bold"));
    this.registerCommand("italic", () => document.execCommand("italic"));
    this.registerCommand("underline", () => document.execCommand("underline"));
    this.registerCommand("strikethrough", () =>
      document.execCommand("strikethrough"),
    );
    this.registerCommand("undo", () => document.execCommand("undo"));
    this.registerCommand("redo", () => document.execCommand("redo"));

    this.registerCommand("heading", () => {
      const selection = window.getSelection();
      const node = selection.anchorNode?.parentElement;

      if (node && node.tagName === "H2") {
        document.execCommand("formatBlock", false, "P");
      } else {
        document.execCommand("formatBlock", false, "H2");
      }
    });

    this.registerCommand("ul", () =>
      document.execCommand("insertUnorderedList"),
    );
    this.registerCommand("ol", () => document.execCommand("insertOrderedList"));

    this.registerCommand("link", () => {
      const url = prompt("Enter URL:", "https://");
      if (url && url !== "https://") {
        document.execCommand("createLink", false, url);
      }
    });

    this.registerCommand("image", () => {
      const url = prompt("Enter image URL:");
      if (url) {
        document.execCommand("insertImage", false, url);
      }
    });

    this.registerCommand("code", () => {
      const selection = window.getSelection().toString();
      if (selection) {
        const code = document.createElement("code");
        code.style.cssText = `
          background: #f3f4f6;
          padding: 2px 6px;
          border-radius: 3px;
          font-family: 'Monaco', 'Menlo', monospace;
          font-size: 0.9em;
        `;
        code.textContent = selection;
        this.insertNode(code);
      }
    });

    this.registerCommand("quote", () => {
      document.execCommand("formatBlock", false, "BLOCKQUOTE");
    });

    this.registerCommand("alignLeft", () =>
      document.execCommand("justifyLeft"),
    );
    this.registerCommand("alignCenter", () =>
      document.execCommand("justifyCenter"),
    );
    this.registerCommand("alignRight", () =>
      document.execCommand("justifyRight"),
    );

    // Load user plugins
    this.options.plugins.forEach((plugin) => {
      if (typeof plugin === "function") {
        plugin(this);
      }
    });
  }

  registerCommand(name, executor) {
    this.commands.set(name, executor);
  }

  registerIcon(name, svg) {
    this.icons.set(name, svg);
  }

  executeCommand(name, ...args) {
    this.focus();
    const command = this.commands.get(name);
    if (command) {
      command(...args);
      this.updateToolbarState();
      this.emit("command", { name, args });
    }
  }

  insertNode(node) {
    const selection = window.getSelection();
    const range = selection.getRangeAt(0);
    range.deleteContents();
    range.insertNode(node);
    range.collapse(false);
    selection.removeAllRanges();
    selection.addRange(range);
  }

  updateToolbarState() {
    const buttons = this.toolbar.querySelectorAll(".wysiwyg-btn");
    buttons.forEach((btn) => {
      const command = btn.getAttribute("data-command");
      const isActive = document.queryCommandState(command);

      if (isActive) {
        btn.classList.add("active");
        btn.style.background = "#dbeafe";
        btn.style.color = "#2563eb";
      } else {
        btn.classList.remove("active");
        btn.style.background = "transparent";
        btn.style.color = "#4b5563";
      }
    });
  }

  saveSelection() {
    const selection = window.getSelection();
    if (selection.rangeCount > 0) {
      this.state.selection = selection.getRangeAt(0).cloneRange();
    }
  }

  restoreSelection() {
    if (this.state.selection) {
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(this.state.selection);
    }
  }

  focus() {
    this.contentEditable.focus();
  }

  getContent() {
    return this.contentEditable.innerHTML;
  }

  setContent(html) {
    this.contentEditable.innerHTML = html;
    this.updateWordCount();
  }

  getText() {
    return this.contentEditable.innerText || this.contentEditable.textContent;
  }

  updateWordCount() {
    const text = this.getText();
    const words = text.trim() ? text.trim().split(/\s+/).length : 0;
    const chars = text.length;
    this.wordCount.textContent = `${words} words, ${chars} characters`;
  }

  // Event system
  emit(eventName, data = {}) {
    const event = new CustomEvent(`wysiwyg:${eventName}`, { detail: data });
    this.container.dispatchEvent(event);
  }

  on(eventName, callback) {
    this.container.addEventListener(`wysiwyg:${eventName}`, callback);
  }

  off(eventName, callback) {
    this.container.removeEventListener(`wysiwyg:${eventName}`, callback);
  }

  // Plugin API
  use(plugin) {
    if (typeof plugin === "function") {
      plugin(this);
    }
    return this;
  }

  // Destroy
  destroy() {
    this.container.innerHTML = "";
    this.plugins.clear();
    this.commands.clear();
  }
}

// Export for ES modules
export default WysiWygEditor;

// Export for browser
if (typeof window !== "undefined") {
  window.WysiWygEditor = WysiWygEditor;
}
