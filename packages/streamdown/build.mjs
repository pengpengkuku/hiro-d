// Generate only the isolated, local reading sample. Pass the installed module root explicitly.
import { createRequire } from "node:module";
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { resolve, dirname, join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, "../..");
const modules = resolve(process.argv[2] || "node_modules");
const require = createRequire(import.meta.url);
const { buildSync } = require(
  process.argv[3] ? resolve(process.argv[3]) : join(modules, "esbuild"),
);
const chapters = [
  ["preface", "", "前言", "README.md"],
  ["design", "", "设计语言简介", "packages/streamdown/intro.md"],
  ["motion", "01", "从盒高到每盒费用", "standards/01.md"],
  ["blue", "02", "内润的蓝", "standards/02.md"],
  ["light", "03", "光照与按压", "standards/03.md"],
  ["color", "04", "商品色样", "standards/04.md"],
  ["continuity", "05", "视觉连续性", "standards/05.md"],
  ["awake", "06", "唤醒按键", "standards/06.md"],
  ["use", "06.1", "按键接入", "packages/awake/README.md"],
  ["check", "06.2", "装箱单与交接", "verification/awake.md"],
  ["porcelain", "07", "白瓷展", "standards/07.md"],
  ["alignment", "08", "空间平衡与光学对齐", "standards/08.md"],
  ["spacing", "09", "分组与垂直节奏", "standards/09.md"],
  ["marker-tabs", "10", "竖标按钮与多行列表", "standards/10.md"],
  ["saved", "11", "收藏与对话状态", "standards/11.md"],
  ["data", "12", "数据美学", "standards/12.md"],
  ["decisions", "13", "决策视图", "standards/13.md"],
  ["rail", "14", "窄栏导航", "standards/14.md"],
  ["detail", "15", "全屏明细", "standards/15.md"],
  ["charts", "16", "图表与逐日读数", "standards/16.md"],
  ["navigation", "17", "两级导览", "standards/17.md"],
  ["workbench", "18", "桌面研究工作台", "standards/18.md"],
  ["precision", "19", "精密排版", "standards/19.md"],
  ["progress", "20", "对话进展", "standards/20.md"],
  ["expression", "21", "如何选择回答的形式", "standards/21.md"],
  ["crystal", "A", "水晶按钮", "packages/sapphire/README.md"],
  ["proof", "A.1", "首件验收", "verification/sapphire.md"],
  ["reading", "B", "设计审美选读", "research/reading.md"],
  ["apple", "B.1", "Apple 设计研读", "research/apple.md"],
  ["rain", "B.2", "《雨后》创作记录", "research/rain.md"],
  ["type", "B.3", "字体、层级与间距初探", "research/typography.md"],
  ["work", "C", "从研究到复用", "PRODUCTION.md"],
  ["catalog", "C.1", "产物目录", "CATALOG.md"],
  ["agents", "C.2", "Agent 工作指南", "AGENTS.md"],
];
const gallery = join(root, "gallery");
const data = chapters.map(([id, no, title, file]) => {
  const full = join(root, file);
  const body = readFileSync(full, "utf8").replace(/\]\(([^\s)]+)\)/g, (all, url) => {
    if (/^(?:[a-z]+:|#)/i.test(url)) return all;
    const [name, args = ""] = url.split(/(?=[?#])/u, 2);
    const fragment = args.startsWith("#") ? args.slice(1) : "";
    const dest = resolve(dirname(full), name);
    if (!existsSync(dest)) throw Error("Missing link " + dest);
    const chapter = chapters.find((c) => join(root, c[3]) === dest);
    if (chapter) return "](#" + chapter[0] + (fragment ? "/" + fragment : "") + ")";
    // Streamdown normalizes ../ links to absolute paths. Preserve the repository path.
    return "](/" + relative(root, dest).split(sep).join("/") + args + ")";
  });
  return { id, no, title, body };
});
const result = buildSync({
  entryPoints: [join(here, "reader.jsx")],
  nodePaths: [modules],
  bundle: true,
  minify: true,
  platform: "browser",
  format: "iife",
  target: "es2022",
  define: { "process.env.NODE_ENV": '"production"', BOOK_DATA: JSON.stringify(data) },
  legalComments: "eof",
  metafile: true,
  write: false,
});
const output = join(gallery, "streamdown.js");
const packages = new Map();
for (const file of Object.keys(result.metafile.inputs)) {
  let dir = dirname(resolve(file));
  while (dir !== dirname(dir) && !existsSync(join(dir, "package.json"))) dir = dirname(dir);
  if (!existsSync(join(dir, "package.json"))) continue;
  const pkg = JSON.parse(readFileSync(join(dir, "package.json"), "utf8"));
  if (!pkg.name || !pkg.version) continue;
  const name = pkg.name + "@" + pkg.version;
  const license = [
    "LICENSE",
    "LICENSE.md",
    "license",
    "license.md",
    "LICENSE.txt",
    "LICENSE-MIT",
    "License.md",
    "LICENSE-MIT.txt",
  ]
    .map((f) => join(dir, f))
    .find((f) => existsSync(f));
  if (!packages.has(name))
    packages.set(name, license ? readFileSync(license, "utf8").trim() : pkg.license);
}
const notices = new Map();
for (const [name, license] of packages) {
  if (!notices.has(license)) notices.set(license, []);
  notices.get(license).push(name);
}
writeFileSync(
  join(here, "THIRD-PARTY.txt"),
  [...notices]
    .map(([body, names]) => names.sort().join(", ") + "\n\n" + body)
    .join("\n\n---------\n\n") + "\n",
);
writeFileSync(
  output,
  "/*! Local Streamdown demo. See ../packages/streamdown/THIRD-PARTY.txt */\n" +
    result.outputFiles[0].text,
);
console.log(
  data.length,
  "documents",
  packages.size,
  "packages",
  result.outputFiles[0].contents.length,
  "bytes",
);
console.log(
  "Short notices:",
  [...notices].filter(([body]) => !body || body.length < 50),
);
