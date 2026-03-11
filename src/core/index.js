import WysiWygEditor from "./Editor.js";
import WysiWygPlugin from "./Plugin.js";
import TablePlugin from "../plugins/TablePlugin.js";
import ColorPlugin from "../plugins/ColorPlugin.js";
import FullscreenPlugin from "../plugins/FullscreenPlugin.js";

// Export all
export {
  WysiWygEditor,
  WysiWygPlugin,
  TablePlugin,
  ColorPlugin,
  FullscreenPlugin,
};

// Also attach to window for IIFE builds
if (typeof window !== "undefined") {
  window.WysiWygEditor = WysiWygEditor;
  window.WysiWygPlugin = WysiWygPlugin;
  window.TablePlugin = TablePlugin;
  window.ColorPlugin = ColorPlugin;
  window.FullscreenPlugin = FullscreenPlugin;
}
