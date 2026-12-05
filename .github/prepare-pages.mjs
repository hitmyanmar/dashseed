// Package the hosted preview. Downloaded HTML files keep their original forms.
import { cp, mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import { isAbsolute, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const output = resolve(process.argv[2] || resolve(root, "_site"));
if (output === resolve(root)) {
  throw new Error("Use a separate output directory for the hosted preview.");
}
const relativeOutput = relative(root, output);
const insideRepository = relativeOutput !== ".." &&
  !relativeOutput.startsWith(`..${sep}`) && !isAbsolute(relativeOutput);
if (insideRepository && relativeOutput !== "_site") {
  throw new Error("Use _site or an output directory outside the repository.");
}
try {
  if ((await readdir(output)).length) {
    throw new Error("Use an empty output directory for each packaging check.");
  }
} catch (error) {
  if (error.code !== "ENOENT") throw error;
}
await mkdir(output, { recursive: true });

const pages = (await readdir(root)).filter((name) => name.endsWith(".html"));
for (const page of pages) {
  const html = await readFile(resolve(root, page), "utf8");
  if (!html.includes("<head>") || !html.includes("</body>")) {
    throw new Error(`Missing head or closing body tag: ${page}`);
  }
  const preview = html
    .replace("<head>", `<head>\n    <meta http-equiv="Content-Security-Policy" content="form-action 'none'" />`)
    .replace("</body>", '<script src="assets/js/demo.js"></script>\n  </body>');
  await writeFile(resolve(output, page), preview);
}

await cp(resolve(root, "assets"), resolve(output, "assets"), { recursive: true });
await cp(resolve(root, ".github/pages-demo.js"), resolve(output, "assets/js/demo.js"));
for (const file of ["LICENSE", "THIRD_PARTY_NOTICES.md"]) {
  await cp(resolve(root, file), resolve(output, file));
}
await writeFile(resolve(output, ".nojekyll"), "");
console.log(`Prepared ${pages.length} preview pages in ${output}`);
