# WysiWyg Editor v0.1.0

A modern, lightweight, plugin-based WYSIWYG editor with zero dependencies. Clean design, perfect alignment, and easy integration.

## Features

- **Plugin Architecture**: Extend functionality with custom plugins (Table, Color, Fullscreen)
- **Zero Dependencies**: Pure vanilla JavaScript
- **Clean HTML Output**: Semantic markup without inline styles
- **Modern UI**: Clean, minimal design with perfect alignment
- **Keyboard Shortcuts**: Ctrl+B, Ctrl+I, Ctrl+U, Ctrl+Z, Ctrl+Shift+Z
- **Event System**: Listen to changes, focus, blur, and commands
- **Cross-Browser**: Works in all modern browsers

## Quick Start

### Using Distribution Files

Download the files from the `dist/` folder and include them in your HTML:

```html
<!-- Include the CSS -->
<link rel="stylesheet" href="dist/wysiwyg.min.css">

<!-- Create a container -->
<div id="editor"></div>

<!-- Include the core -->
<script src="dist/wysiwyg.min.js"></script>

<!-- (Optional) Include plugins -->
<script src="dist/wysiwyg-plugin.min.js"></script>
<script src="dist/plugins/table.min.js"></script>
<script src="dist/plugins/color.min.js"></script>
<script src="dist/plugins/fullscreen.min.js"></script>

<!-- Initialize -->
<script>
  const editor = new WysiWygEditor('#editor', {
    plugins: [
      (editor) => new TablePlugin().init(editor),
      (editor) => new ColorPlugin().init(editor),
      (editor) => new FullscreenPlugin().init(editor)
    ]
  });
</script>
```

### All-in-One Bundle

Use the bundle file that includes everything:

```html
<link rel="stylesheet" href="dist/wysiwyg.min.css">
<div id="editor"></div>
<script src="dist/wysiwyg.bundle.min.js"></script>
<script>
  const editor = new WysiWygEditor('#editor');
</script>
```

## Configuration Options

```javascript
const editor = new WysiWygEditor('#editor', {
  height: '400px',           // Editor height
  placeholder: 'Start typing...',  // Placeholder text
  toolbar: [                 // Toolbar items
    'bold', 'italic', '|',
    'heading', '|',
    'ul', 'ol', '|',
    'link', 'image', '|',
    'insertTable', 'textColor', 'bgColor', 'fullscreen', '|',
    'undo', 'redo'
  ],
  plugins: [                 // Custom plugins
    (editor) => new TablePlugin().init(editor),
    (editor) => new ColorPlugin().init(editor),
    (editor) => new FullscreenPlugin().init(editor)
  ]
});
```

## Toolbar Items

### Built-in Commands
- `bold` - Bold text
- `italic` - Italic text
- `underline` - Underlined text
- `strikethrough` - Strikethrough text
- `heading` - Heading (H2)
- `ul` - Unordered list
- `ol` - Ordered list
- `link` - Insert link
- `image` - Insert image
- `code` - Code block
- `quote` - Blockquote
- `alignLeft` - Align left
- `alignCenter` - Align center
- `alignRight` - Align right
- `undo` - Undo
- `redo` - Redo
- `|` - Separator

### Plugin Commands
- `insertTable` - Insert table (TablePlugin)
- `textColor` - Text color picker (ColorPlugin)
- `bgColor` - Background color picker (ColorPlugin)
- `fullscreen` - Toggle fullscreen (FullscreenPlugin)

## Built-in Plugins

### TablePlugin
Insert and edit tables with ease.

```javascript
plugins: [(editor) => new TablePlugin().init(editor)]
```

Commands:
- `insertTable` - Opens dialog to create table
- `insertRow` - Add row to current table
- `insertColumn` - Add column to current table
- `deleteRow` - Remove current row
- `deleteColumn` - Remove current column

### ColorPlugin
Text and background color picker with visual color swatches.

```javascript
plugins: [(editor) => new ColorPlugin().init(editor)]
```

Commands:
- `textColor` - Opens color picker for text color
- `bgColor` - Opens color picker for background color

Features:
- 16 preset colors
- Visual color swatches
- Click to apply
- Click outside to close

### FullscreenPlugin
Toggle fullscreen mode for distraction-free editing.

```javascript
plugins: [(editor) => new FullscreenPlugin().init(editor)]
```

Commands:
- `fullscreen` - Toggle fullscreen mode

## API Methods

```javascript
editor.getContent()          // Get HTML content
editor.setContent(html)      // Set HTML content
editor.getText()             // Get plain text
editor.focus()               // Focus editor
editor.destroy()             // Destroy editor
editor.on('change', fn)      // Listen to events
editor.off('change', fn)     // Stop listening
editor.registerCommand(name, fn)  // Register custom command
editor.registerIcon(name, svg)    // Register custom icon
```

## Events

- `change` - Content changed
- `focus` - Editor focused
- `blur` - Editor blurred
- `command` - Command executed

## Creating Custom Plugins

Extend the base plugin class to create your own plugins:

```javascript
class MyPlugin extends WysiWygPlugin {
  setup() {
    // Register custom icon (optional)
    this.registerIcon('myCommand', `<svg>...</svg>`);
    
    // Register command
    this.registerCommand('myCommand', () => {
      // Your command logic
      this.editor.focus();
      // Do something...
    });
  }
}

// Use plugin
const editor = new WysiWygEditor('#editor', {
  toolbar: ['bold', 'myCommand', '|', 'undo', 'redo'],
  plugins: [(editor) => new MyPlugin().init(editor)]
});
```

### Plugin Base Class Methods

```javascript
this.registerCommand(name, executor)  // Register a command
this.registerIcon(name, svg)          // Register an icon
this.editor                           // Reference to editor instance
```

## Building from Source

```bash
npm install
npm run build
```

This creates minified files in the `dist/` directory:
- `wysiwyg.min.js` - Core editor
- `wysiwyg-plugin.min.js` - Plugin base class
- `wysiwyg.bundle.min.js` - All-in-one bundle
- `wysiwyg.min.css` - Styles
- `plugins/*.min.js` - Individual plugins

## Running the Demo

```bash
npm run dev
# or
node server.js
```

Then open `http://localhost:3000`

## Browser Support

- Chrome 60+
- Firefox 60+
- Safari 12+
- Edge 79+

## License

MIT
