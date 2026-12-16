// Compiles src/main.scss and splices it into dist/chesstempo-gamedb-ux.user.js.
// Usage: node build.mjs [--watch]
import { compile } from "sass";
import { fileURLToPath } from "node:url";
import { mkdirSync, readFileSync, writeFileSync, watch } from "node:fs";

const read = (p) => readFileSync(new URL(p, import.meta.url), "utf8");
// package.json holds the version; the build stamps it into the userscript header.
const header = () =>
  read("userscript/header.js").replace(/^(\/\/ @version\s+).*$/m, `$1${JSON.parse(read("package.json")).version}`);

function build() {
  try {
    const { css } = compile(fileURLToPath(new URL("src/main.scss", import.meta.url)), { style: "expanded" });
    mkdirSync(new URL("dist/", import.meta.url), { recursive: true });
    writeFileSync(new URL("dist/chesstempo-gamedb-ux.css", import.meta.url), css);
    writeFileSync(
      new URL("dist/chesstempo-gamedb-ux.user.js", import.meta.url),
      `${header()}\nconst CTUX_CSS = ${JSON.stringify(css)};\n${read("userscript/body.js")}`,
    );
    console.log(`[${new Date().toLocaleTimeString()}] built ${css.length} bytes`);
  } catch (e) {
    console.error(e.message);
    if (!process.argv.includes("--watch")) process.exit(1);
  }
}

build();
if (process.argv.includes("--watch")) {
  watch(new URL("src/", import.meta.url), { recursive: true }, build);
  watch(new URL("userscript/", import.meta.url), { recursive: true }, build);
}
