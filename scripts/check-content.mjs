import { readFileSync, existsSync, mkdirSync, copyFileSync } from "node:fs";
import { spawnSync } from "node:child_process";

const required = ["index.html", "styles.css", "app.js", "capacitor.config.json"];
for (const file of required) {
  if (!existsSync(file)) throw new Error("Missing required app file: " + file);
}
const app = readFileSync("app.js", "utf8");
for (const token of [
  "واجبات الصلاة الأحد عشر",
  "كيفية الوضوء الواجب",
  "كيفية التيمم وشروطه",
  "الأغسال المستحبة الثابتة"
]) {
  if (!app.includes(token)) throw new Error("Missing learning module: " + token);
}
const syntax = spawnSync(process.execPath, ["--check", "app.js"], { stdio: "inherit" });
if (syntax.status !== 0) process.exit(syntax.status ?? 1);

mkdirSync("www", { recursive: true });
for (const file of ["index.html", "styles.css", "app.js"]) {
  copyFileSync(file, "www/" + file);
}
console.log("Content checks passed and offline web bundle prepared in www/.");
