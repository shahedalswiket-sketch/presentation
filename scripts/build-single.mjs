// Builds ONE self-contained HTML file (dist-single/index.html) that opens without a server.
import { build } from "esbuild";
import { readFileSync, writeFileSync, mkdirSync, rmSync, cpSync, existsSync } from "fs";

await build({
  entryPoints: ["src/main.jsx"], bundle: true, minify: true, outdir: "dist-single/tmp",
  jsx: "automatic", loader: { ".jpg": "dataurl", ".png": "dataurl" },
  define: { "process.env.NODE_ENV": '"production"' },
});
const js = readFileSync("dist-single/tmp/main.js", "utf8");
const css = readFileSync("dist-single/tmp/main.css", "utf8");
const html = readFileSync("index.html", "utf8")
  .replace(/<!--file-redirect-->[\s\S]*?<!--\/file-redirect-->\n?/, "") // the root index.html sends file:// visitors here
  .replace('<script type="module" src="/src/main.jsx"></script>', () => `<script>${js.replace(/<\/script/g, "<\\/script")}</script>`)
  .replace("</head>", () => `<style>${css}</style>\n</head>`);
mkdirSync("dist-single", { recursive: true });
writeFileSync("dist-single/index.html", html);
rmSync("dist-single/tmp", { recursive: true });
// The embedded prototype must sit next to index.html.
if (existsSync("public/prototype")) cpSync("public/prototype", "dist-single/prototype", { recursive: true });
console.log("dist-single/index.html", Math.round(html.length / 1024) + " KB");
