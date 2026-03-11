import { nodeResolve } from "@rollup/plugin-node-resolve";
import terser from "@rollup/plugin-terser";
import postcss from "rollup-plugin-postcss";
import cssnano from "cssnano";

const banner = `/**
 * WysiWyg Editor v0.1.0
 * https://github.com/iamajraj/wysiwyg-editor
 * @license MIT
 */`;

const createConfig = (input, output, name) => ({
  input,
  output: {
    file: output,
    format: "iife",
    name,
    banner,
  },
  plugins: [nodeResolve({ browser: true }), terser()],
});

export default [
  // JavaScript files
  createConfig("src/core/Editor.js", "dist/wysiwyg.min.js", "WysiWygEditor"),
  createConfig(
    "src/core/Plugin.js",
    "dist/wysiwyg-plugin.min.js",
    "WysiWygPlugin",
  ),
  createConfig(
    "src/plugins/TablePlugin.js",
    "dist/plugins/table.min.js",
    "TablePlugin",
  ),
  createConfig(
    "src/plugins/ColorPlugin.js",
    "dist/plugins/color.min.js",
    "ColorPlugin",
  ),
  createConfig(
    "src/plugins/FullscreenPlugin.js",
    "dist/plugins/fullscreen.min.js",
    "FullscreenPlugin",
  ),
  createConfig("src/core/index.js", "dist/wysiwyg.bundle.min.js", "WysiWyg"),

  // CSS file
  {
    input: "assets/css/wysiwyg.css",
    output: {
      dir: "dist",
      format: "es",
    },
    plugins: [
      postcss({
        extract: "wysiwyg.min.css",
        plugins: [cssnano()],
      }),
    ],
  },
];
