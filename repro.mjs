import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { rspack } from "@rspack/core";

const parent = fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()), "repro-"));
const orders = new Set();

for (let index = 0; index < 12; index++) {
  const context = path.join(parent, `folder-${index}`);
  const dist = path.join(context, "dist");

  fs.cpSync("src", context, { recursive: true });

  const compiler = rspack({
    context,
    mode: "production",
    target: "web",
    entry: "./index.js",
    output: { path: dist },
    optimization: { minimize: false, chunkIds: "natural" },
  });

  await new Promise((resolve, reject) =>
    compiler.run((error, stats) =>
      compiler.close(() =>
        error || stats.hasErrors() ? reject(error ?? stats.toString()) : resolve(),
      ),
    ),
  );

  const worker = fs.readFileSync(path.join(dist, "0.js"), "utf8").includes('"one"')
    ? "one.js"
    : "two.js";

  orders.add(worker);
  console.log(`folder-${index}`.padEnd(10), "0.js holds", worker);
}

fs.rmSync(parent, { recursive: true });

console.log(orders.size === 1 ? "\nsame in every folder" : "\ndiffers by folder");
process.exitCode = orders.size === 1 ? 0 : 1;
