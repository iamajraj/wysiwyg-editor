# WysiWyg Editor

A modern, lightweight, plugin-based WYSIWYG editor with zero dependencies. Clean design, perfect alignment, and easy integration.

## Features

- **Plugin Architecture**: Extend functionality with custom plugins
- **Modular Design**: Use only what you need
- **Zero Dependencies**: Pure vanilla JavaScript
- **Clean HTML Output**: Semantic markup without inline styles
- **Modern UI**: Clean, minimal design with perfect alignment
- **Keyboard Shortcuts**: Ctrl+B, Ctrl+I, Ctrl+U, Ctrl+Z, Ctrl+Shift+Z
- **Event System**: Listen to changes, focus, blur, and commands
- **Cross-Browser**: Works in all modern browsers

## Quick Start

### HTML

```html
<link rel="stylesheet" href="assets/css/wysiwyg.css">
<div id="editor"></div>
<script src="src/core/Editor.js"></script>
<script>
  const editor = new WysiWygEditor('#editor');
</script>
```

### JavaScript

```javascript
const editor = new WysiWygEditor('#editor', {
  height: '400px',
  placeholder: 'Start typing...',
  toolbar: ['bold', 'italic', '|', 'heading', '|', 'ul', 'ol', '|', 'link']
});
```

## Configuration Options

```javascript
{
  height: '400px',           // Editor height
  placeholder: '...',        // Placeholder text
  toolbar: [...],            // Toolbar items
  plugins: []                // Custom plugins
}
```

## Toolbar Items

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

## API Methods

```javascript
editor.getContent()          // Get HTML content
editor.setContent(html)      // Set HTML content
editor.getText()             // Get plain text
editor.focus()               // Focus editor
editor.destroy()             // Destroy editor
editor.on('change', fn)      // Listen to events
editor.off('change', fn)     // Stop listening
```

## Events

- `change` - Content changed
- `focus` - Editor focused
- `blur` - Editor blurred
- `command` - Command executed

## Creating Plugins

```javascript
class MyPlugin extends WysiWygPlugin {
  setup() {
    this.registerCommand('myCommand', () => {
      // Your command logic
    });
  }
}

// Use plugin
const editor = new WysiWygEditor('#editor', {
  plugins: [(editor) => new MyPlugin().init(editor)]
});
```

## Running the Demo

```bash
npm run demo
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
