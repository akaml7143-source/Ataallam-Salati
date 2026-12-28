import { readFileSync, existsSync, mkdirSync, copyFileSync } from "node:fs";

const required = ["index.html", "styles.css", "app.js", "capacitor.config.json"];
for (const file of required) {
  if (!existsSync(file)) throw new Error("Missing required app file: " + file);
}
const app = readFileSync("app.js", "utf8");
for (const token of ["واجبات الصلاة الأحد عشر", "كيفية الوضوء الواجب", "كيفية التيمم وشروطه", "الأغسال المستحبة الثابتة"]) {
  if (!app.includes(token)) throw new Error("Missing learning module: " + token);
}
mkdirSync("www", { recursive: true });
for (const file of ["index.html", "styles.css", "app.js"]) {
  copyFileSync(file, "www/" + file);
}
if (process.execPath) {\n  const { spawnSync } = await import("node:child_process");\n  const syntax = spawnSync(process.execPath, ["--check", "app.js"], { stdio: "inherit" });\n  if (syntax.status !== 0) process.exit(syntax.status ?? 1);\n}\nconsole.log("Content checks passed and offline web bundle prepared in www/.");
